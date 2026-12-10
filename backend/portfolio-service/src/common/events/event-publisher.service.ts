import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Queue } from 'bullmq';

export const PORTFOLIO_EVENTS_QUEUE = 'portfolio-events';

@Injectable()
export class EventPublisherService implements OnModuleDestroy {
  private readonly logger = new Logger(EventPublisherService.name);
  private readonly queue: Queue;

  constructor(private readonly configService: ConfigService) {
    const host = this.configService.get<string>('REDIS_HOST', 'localhost');
    const port = this.configService.get<number>('REDIS_PORT', 6379);

    this.queue = new Queue(PORTFOLIO_EVENTS_QUEUE, {
      connection: { host, port },
    });
  }

  async publish(eventName: string, payload: Record<string, unknown>): Promise<void> {
    try {
      await this.queue.add(
        eventName,
        {
          eventName,
          source: 'portfolio-service',
          timestamp: new Date().toISOString(),
          payload,
        },
        {
          removeOnComplete: 100,
          removeOnFail: 200,
        },
      );
      this.logger.log(`Published event "${eventName}" to queue "${PORTFOLIO_EVENTS_QUEUE}"`);
    } catch (err) {
      this.logger.error(
        `Failed to publish event "${eventName}": ${(err as Error).message}`,
      );
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.queue.close();
  }
}
