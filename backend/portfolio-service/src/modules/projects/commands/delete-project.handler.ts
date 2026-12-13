import { NotFoundException } from '@nestjs/common';
import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import * as fs from 'fs';
import * as path from 'path';
import { PrismaService } from '../../../common/prisma/prisma.service';
import { ProjectsChangedEvent } from '../events/projects-changed.event';
import { DeleteProjectCommand } from './delete-project.command';

@CommandHandler(DeleteProjectCommand)
export class DeleteProjectHandler
  implements ICommandHandler<DeleteProjectCommand>
{
  constructor(
    private readonly prisma: PrismaService,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: DeleteProjectCommand): Promise<{ deleted: true; id: string }> {
    const existing = await this.prisma.project.findUnique({
      where: { id: command.id },
      select: { id: true, pdfMasterFileKey: true },
    });

    if (!existing) {
      throw new NotFoundException(`No se encontró el proyecto: ${command.id}`);
    }

    await this.prisma.project.delete({ where: { id: command.id } });

    if (existing.pdfMasterFileKey) {
      const safeName = path.basename(existing.pdfMasterFileKey);
      const filePath = path.join(process.cwd(), 'uploads', 'projects', safeName);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    this.eventBus.publish(new ProjectsChangedEvent('deleted', command.id));
    return { deleted: true, id: command.id };
  }
}
