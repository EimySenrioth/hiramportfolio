import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { EventPublisherService } from '../../../../common/events/event-publisher.service';
import { RedisService } from '../../../../common/redis/redis.service';
import { TESTING_CACHE_KEY } from '../queries/get-testing-cases.handler';
import { TestingChangedEvent } from './testing-changed.event';

@EventsHandler(TestingChangedEvent)
export class TestingChangedHandler
  implements IEventHandler<TestingChangedEvent>
{
  constructor(
    private readonly redis: RedisService,
    private readonly eventPublisher: EventPublisherService,
  ) {}

  async handle(event: TestingChangedEvent): Promise<void> {
    await this.redis.del(TESTING_CACHE_KEY);

    await this.eventPublisher.publish(`portfolio.testing.${event.action}`, {
      testingId: event.testingId,
      action: event.action,
      timestamp: new Date().toISOString(),
    });
  }
}
