import { createHash } from 'crypto';
import {
  ConflictException,
  Injectable,
  Logger,
  OnModuleDestroy,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Queue } from 'bullmq';
import Redis from 'ioredis';
import { SendContactEmailDto } from './dto/send-contact-email.dto';

export const CONTACT_EMAIL_QUEUE = 'contact-email-queue';
const DEDUPE_TTL_SECONDS = 600;
const GLOBAL_KEY_TTL_SECONDS = 90_000;

@Injectable()
export class ContactService implements OnModuleDestroy {
  private readonly logger = new Logger(ContactService.name);
  private readonly queue: Queue;
  private readonly redis: Redis;
  private readonly globalMaxPerDay: number;

  constructor(private readonly configService: ConfigService) {
    const host = this.configService.get<string>('REDIS_HOST', 'localhost');
    const port = this.configService.get<number>('REDIS_PORT', 6379);

    const parsedMax = Number(
      this.configService.get<string>('CONTACT_GLOBAL_MAX_PER_DAY', '20'),
    );
    this.globalMaxPerDay =
      Number.isFinite(parsedMax) && parsedMax > 0 ? Math.floor(parsedMax) : 20;

    this.queue = new Queue(CONTACT_EMAIL_QUEUE, {
      connection: { host, port },
    });

    this.redis = new Redis({
      host,
      port,
      lazyConnect: true,
      maxRetriesPerRequest: 1,
      enableOfflineQueue: false,
    });
    this.redis.on('error', () => {
      // Manejado con fail-open en cada operación
    });
  }

  async enqueueContactEmail(
    dto: SendContactEmailDto,
    userAgent?: string,
  ): Promise<{ ok: true; message: string }> {
    // 1. Honeypot: evaluar antes de dedupe y tope global
    if (dto.hp_contact && dto.hp_contact.trim().length > 0) {
      const ua = userAgent ? ` (ua: ${userAgent.slice(0, 120)})` : '';
      this.logger.log(`Honeypot activado en formulario de contacto${ua}`);
      return {
        ok: true,
        message: 'Mensaje recibido',
      };
    }

    // 2. Dedupe por hash SHA-256 (fail-open si Redis no está disponible)
    const normalized = JSON.stringify([
      dto.email.toLowerCase(),
      dto.subject,
      dto.message.toLowerCase().replace(/\s+/g, ' ').trim(),
    ]);
    const dupKey = `contact:dup:${createHash('sha256').update(normalized).digest('hex')}`;

    let acquiredDedupe = false;
    try {
      const res = await this.redis.set(
        dupKey,
        '1',
        'EX',
        DEDUPE_TTL_SECONDS,
        'NX',
      );
      if (res !== 'OK') {
        throw new ConflictException('Ya recibimos este mensaje recientemente.');
      }
      acquiredDedupe = true;
    } catch (error) {
      if (error instanceof ConflictException) throw error;
      this.logger.error('Redis no disponible para dedupe (fail-open)');
    }

    // 3. Tope global diario en Redis (fail-open si Redis no está disponible)
    const todayUtc = new Date().toISOString().slice(0, 10);
    const globalKey = `contact:global:${todayUtc}`;
    let incrementedGlobal = false;

    try {
      const count = await this.redis.incr(globalKey);
      if (count === 1) {
        await this.redis.expire(globalKey, GLOBAL_KEY_TTL_SECONDS);
      }
      incrementedGlobal = true;

      const warnThreshold = Math.floor(this.globalMaxPerDay / 2);
      if (warnThreshold > 0 && count === warnThreshold) {
        this.logger.warn(
          `Formulario de contacto alcanzó ${count}/${this.globalMaxPerDay} mensajes hoy (${todayUtc})`,
        );
      }

      if (count > this.globalMaxPerDay) {
        if (acquiredDedupe) {
          await this.redis.del(dupKey).catch(() => undefined);
        }
        if (count === this.globalMaxPerDay + 1) {
          this.logger.error(
            `Tope global diario de contacto superado (${this.globalMaxPerDay}/día, ${todayUtc})`,
          );
        }
        throw new ServiceUnavailableException(
          'El formulario no está disponible por hoy.',
        );
      }
    } catch (error) {
      if (error instanceof ServiceUnavailableException) throw error;
      this.logger.error('Redis no disponible para tope global (fail-open)');
    }

    // 4. Encolar solo los 4 campos explícitos (nunca hp_contact ni dto completo)
    try {
      await this.queue.add(
        'send-contact-email',
        {
          eventName: 'contact.email.requested',
          source: 'api-gateway',
          timestamp: new Date().toISOString(),
          payload: {
            name: dto.name.trim(),
            email: dto.email.trim(),
            subject: dto.subject.trim(),
            message: dto.message.trim(),
          },
        },
        {
          attempts: 3,
          backoff: {
            type: 'exponential',
            delay: 5000,
          },
          removeOnComplete: 100,
          removeOnFail: 200,
        },
      );
      this.logger.log(
        `Evento "contact.email.requested" encolado en "${CONTACT_EMAIL_QUEUE}"`,
      );
    } catch (error) {
      if (acquiredDedupe) {
        await this.redis.del(dupKey).catch(() => undefined);
      }
      if (incrementedGlobal) {
        await this.redis.decr(globalKey).catch(() => undefined);
      }
      this.logger.error(
        'Error al encolar mensaje de contacto en Redis/BullMQ',
        error instanceof Error ? error.stack : String(error),
      );
      throw new ServiceUnavailableException(
        'No se pudo procesar el mensaje en este momento. Inténtalo de nuevo.',
      );
    }

    return {
      ok: true,
      message: 'Mensaje recibido',
    };
  }

  async onModuleDestroy(): Promise<void> {
    await Promise.allSettled([this.queue.close(), this.redis.quit()]);
  }
}
