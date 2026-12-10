import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { EventPublisherService } from '../../../common/events/event-publisher.service';
import { RedisService } from '../../../common/redis/redis.service';
import { INICIO_CACHE_KEY } from '../queries/get-inicio.handler';
import { InicioUpdatedEvent } from './inicio-updated.event';

@EventsHandler(InicioUpdatedEvent)
export class InicioUpdatedHandler implements IEventHandler<InicioUpdatedEvent> {
  constructor(
    private readonly redis: RedisService,
    private readonly eventPublisher: EventPublisherService,
  ) {}

  async handle(event: InicioUpdatedEvent): Promise<void> {
    await this.redis.del(INICIO_CACHE_KEY);

    await this.eventPublisher.publish('portfolio.inicio.updated', {
      id: event.profile.id,
      fullName: event.profile.fullName,
      professionalProfile: event.profile.professionalProfile,
      updatedAt: event.profile.updatedAt,
    });
  }
}
