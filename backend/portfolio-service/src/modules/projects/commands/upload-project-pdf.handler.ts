import { NotFoundException } from '@nestjs/common';
import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { PrismaService } from '../../../common/prisma/prisma.service';
import {
  R2StorageService,
  UploadedPdfResult,
} from '../../../common/storage/r2-storage.service';
import { ProjectsChangedEvent } from '../events/projects-changed.event';
import { UploadProjectPdfCommand } from './upload-project-pdf.command';

@CommandHandler(UploadProjectPdfCommand)
export class UploadProjectPdfHandler
  implements ICommandHandler<UploadProjectPdfCommand>
{
  constructor(
    private readonly prisma: PrismaService,
    private readonly r2StorageService: R2StorageService,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: UploadProjectPdfCommand): Promise<UploadedPdfResult> {
    const { idOrSlug, file } = command;

    const project = await this.prisma.project.findFirst({
      where: { OR: [{ id: idOrSlug }, { slug: idOrSlug }] },
      select: { id: true },
    });

    if (!project) {
      throw new NotFoundException(`No se encontró el proyecto: ${idOrSlug}`);
    }

    const uploaded = await this.r2StorageService.uploadPdf(file, 'projects');

    await this.prisma.project.update({
      where: { id: project.id },
      data: {
        pdfMasterUrl: uploaded.url,
        pdfMasterFileKey: uploaded.key,
        pdfMasterFileName: uploaded.fileName,
        pdfMasterFileSize: uploaded.fileSize,
      },
    });

    this.eventBus.publish(new ProjectsChangedEvent('updated', project.id));

    return uploaded;
  }
}
