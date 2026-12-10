import { Inject, NotFoundException } from '@nestjs/common';
import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { PrismaService } from '../../../common/prisma/prisma.service';
import {
  STORAGE_PROVIDER,
  StorageProvider,
} from '../../../common/storage/storage.interface';
import { CvDownloadedEvent } from '../events/cv-downloaded.event';
import { RegisterDownloadCommand } from './register-download.command';

export interface CvDownloadResponse {
  downloadId: string;
  cvId: string;
  fileName: string;
  version: string;
  downloadUrl: string;
  downloadedAt: Date;
}

@CommandHandler(RegisterDownloadCommand)
export class RegisterDownloadHandler
  implements ICommandHandler<RegisterDownloadCommand>
{
  constructor(
    private readonly prisma: PrismaService,
    private readonly eventBus: EventBus,
    @Inject(STORAGE_PROVIDER) private readonly storage: StorageProvider,
  ) {}

  async execute(command: RegisterDownloadCommand): Promise<CvDownloadResponse> {
    const activeCv = await this.prisma.cv.findFirst({
      where: { isActive: true },
      orderBy: { updatedAt: 'desc' },
    });

    if (!activeCv) {
      throw new NotFoundException('No existe un CV activo para descargar.');
    }

    const downloadRecord = await this.prisma.cvDownload.create({
      data: {
        cvId: activeCv.id,
        source: command.source,
        status: 'COMPLETED',
      },
    });

    const downloadUrl = await this.storage.getDownloadUrl(
      activeCv.fileKey,
      activeCv.fileName,
    );

    this.eventBus.publish(
      new CvDownloadedEvent(
        downloadRecord.id,
        activeCv.id,
        activeCv.version,
        command.source,
        downloadRecord.downloadDate,
      ),
    );

    return {
      downloadId: downloadRecord.id,
      cvId: activeCv.id,
      fileName: activeCv.fileName,
      version: activeCv.version,
      downloadUrl,
      downloadedAt: downloadRecord.downloadDate,
    };
  }
}
