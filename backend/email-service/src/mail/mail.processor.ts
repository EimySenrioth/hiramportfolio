import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Job, UnrecoverableError, Worker } from 'bullmq';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { SendContactEmailDto } from './dto/send-contact-email.dto';
import { MailService } from './mail.service';

export const CONTACT_EMAIL_QUEUE = 'contact-email-queue';

@Injectable()
export class ContactMailProcessor implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(ContactMailProcessor.name);
  private worker: Worker | null = null;

  constructor(
    private readonly configService: ConfigService,
    private readonly mailService: MailService,
  ) {}

  onModuleInit(): void {
    const host = this.configService.get<string>('REDIS_HOST', 'localhost');
    const port = this.configService.get<number>('REDIS_PORT', 6379);

    this.worker = new Worker(
      CONTACT_EMAIL_QUEUE,
      async (job: Job) => this.handleJob(job),
      {
        connection: { host, port },
        concurrency: 5,
      },
    );

    this.worker.on('completed', (job) => {
      this.logger.log(`Job ${job.id} (${job.name}) procesado correctamente`);
    });

    this.worker.on('failed', (job, err) => {
      this.logger.error(
        `Job ${job?.id ?? 'unknown'} falló: ${err.message}`,
        err.stack,
      );
    });

    this.logger.log(
      `Worker de BullMQ escuchando cola "${CONTACT_EMAIL_QUEUE}" en ${host}:${port}`,
    );
  }

  private async handleJob(job: Job): Promise<void> {
    const payload = job.data?.payload ?? job.data;
    const dto = plainToInstance(SendContactEmailDto, payload);
    const errors = await validate(dto, {
      whitelist: true,
      forbidNonWhitelisted: true,
      stopAtFirstError: true,
    });

    if (errors.length > 0) {
      const invalidFields = errors.map((e) => e.property);
      this.logger.warn(
        `Job ${job.id} descartado por validación inválida: ${JSON.stringify(
          invalidFields,
        )}`,
      );
      throw new UnrecoverableError(
        `Validación inválida en campos: ${invalidFields.join(', ')}`,
      );
    }

    await this.mailService.sendContactEmail(dto);
  }

  async onModuleDestroy(): Promise<void> {
    if (this.worker) {
      await this.worker.close();
    }
  }
}
