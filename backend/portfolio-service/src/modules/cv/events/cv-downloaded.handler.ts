import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { EventPublisherService } from '../../../common/events/event-publisher.service';
import { CvDownloadedEvent } from './cv-downloaded.event';

@EventsHandler(CvDownloadedEvent)
export class CvDownloadedHandler implements IEventHandler<CvDownloadedEvent> {
  constructor(private readonly eventPublisher: EventPublisherService) {}

  async handle(event: CvDownloadedEvent): Promise<void> {
    await this.eventPublisher.publish('portfolio.cv.downloaded', {
      downloadId: event.downloadId,
      cvId: event.cvId,
      version: event.version,
      source: event.source,
      downloadedAt: event.downloadedAt,
    });
  }
}
