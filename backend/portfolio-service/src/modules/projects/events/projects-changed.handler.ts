import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { EventPublisherService } from '../../../common/events/event-publisher.service';
import { RedisService } from '../../../common/redis/redis.service';
import { ProjectsChangedEvent } from './projects-changed.event';

@EventsHandler(ProjectsChangedEvent)
export class ProjectsChangedHandler
  implements IEventHandler<ProjectsChangedEvent>
{
  constructor(
    private readonly redis: RedisService,
    private readonly eventPublisher: EventPublisherService,
  ) {}

  async handle(event: ProjectsChangedEvent): Promise<void> {
    await Promise.all([
      this.redis.delByPattern('portfolio:projects:*'),
      this.redis.delByPattern(`portfolio:project:${event.projectId}:*`),
      this.redis.del(`portfolio:project:${event.projectId}`),
    ]);

    await this.eventPublisher.publish(`portfolio.projects.${event.action}`, {
      projectId: event.projectId,
      action: event.action,
      timestamp: new Date().toISOString(),
    });
  }
}
