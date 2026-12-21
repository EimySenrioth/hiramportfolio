import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import {
  R2StorageService,
  UploadedPdfResult,
} from '../../../common/storage/r2-storage.service';
import { UploadCvPdfCommand } from './upload-cv-pdf.command';

@CommandHandler(UploadCvPdfCommand)
export class UploadCvPdfHandler implements ICommandHandler<UploadCvPdfCommand> {
  constructor(private readonly r2StorageService: R2StorageService) {}

  async execute(command: UploadCvPdfCommand): Promise<UploadedPdfResult> {
    return this.r2StorageService.uploadPdf(command.file, 'cv');
  }
}
