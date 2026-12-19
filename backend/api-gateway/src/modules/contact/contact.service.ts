import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Queue } from 'bullmq';
import { SendContactEmailDto } from './dto/send-contact-email.dto';

export const CONTACT_EMAIL_QUEUE = 'contact-email-queue';

@Injectable()
export class ContactService implements OnModuleDestroy {
  private readonly logger = new Logger(ContactService.name);
  private readonly queue: Queue;

  constructor(private readonly configService: ConfigService) {
    const host = this.configService.get<string>('REDIS_HOST', 'localhost');
    const port = this.configService.get<number>('REDIS_PORT', 6379);

    this.queue = new Queue(CONTACT_EMAIL_QUEUE, {
      connection: { host, port },
    });
  }

  async enqueueContactEmail(
    dto: SendContactEmailDto,
  ): Promise<{ ok: true; message: string }> {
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
            ...(dto.subject ? { subject: dto.subject.trim() } : {}),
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
      this.logger.error(
        'Error al encolar mensaje de contacto en Redis/BullMQ',
        error instanceof Error ? error.stack : String(error),
      );
    }

    return {
      ok: true,
      message: 'Mensaje recibido',
    };
  }

  async onModuleDestroy(): Promise<void> {
    await this.queue.close();
  }
}
