import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { RegisterDownloadHandler } from './commands/register-download.handler';
import { UploadCvPdfHandler } from './commands/upload-cv-pdf.handler';
import { CvController } from './cv.controller';
import { CvDownloadedHandler } from './events/cv-downloaded.handler';
import { GetActiveCvHandler } from './queries/get-active-cv.handler';

const QueryHandlers = [GetActiveCvHandler];
const CommandHandlers = [RegisterDownloadHandler, UploadCvPdfHandler];
const EventHandlers = [CvDownloadedHandler];

@Module({
  imports: [CqrsModule],
  controllers: [CvController],
  providers: [...QueryHandlers, ...CommandHandlers, ...EventHandlers],
})
export class CvModule {}
