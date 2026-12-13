import { NotFoundException } from '@nestjs/common';
import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../../common/prisma/prisma.service';
import { ProjectsChangedEvent } from '../events/projects-changed.event';
import { mapProjectToView, ProjectView } from '../utils/project.mapper';
import { slugify } from '../utils/slugify.util';
import { UpdateProjectCommand } from './update-project.command';

@CommandHandler(UpdateProjectCommand)
export class UpdateProjectHandler
  implements ICommandHandler<UpdateProjectCommand>
{
  constructor(
    private readonly prisma: PrismaService,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: UpdateProjectCommand): Promise<ProjectView> {
    const { id, dto } = command;

    const existing = await this.prisma.project.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`No se encontró el proyecto: ${id}`);
    }

    const updated = await this.prisma.$transaction(async (tx) => {
      if (dto.technologies) {
        await tx.projectTechnology.deleteMany({ where: { projectId: id } });
        const techRecords = await Promise.all(
          dto.technologies.map(async (tech, idx) => {
            const techSlug = tech.slug ? slugify(tech.slug) : slugify(tech.name);
            const record = await tx.technology.upsert({
              where: { slug: techSlug },
              update: { name: tech.name },
              create: { name: tech.name, slug: techSlug },
            });
            return {
              projectId: id,
              technologyId: record.id,
              sortOrder: tech.sortOrder ?? idx,
              responsibility: tech.responsibility,
              purpose: tech.purpose,
              detailPayload: tech.detailPayload
                ? (tech.detailPayload as Prisma.InputJsonValue)
                : Prisma.JsonNull,
            };
          }),
        );
        await tx.projectTechnology.createMany({ data: techRecords });
      }

      if (dto.importantFiles) {
        await tx.projectImportantFile.deleteMany({ where: { projectId: id } });
        if (dto.importantFiles.length > 0) {
          await tx.projectImportantFile.createMany({
            data: dto.importantFiles.map((f, idx) => ({
              projectId: id,
              name: f.name,
              fileUrl: f.fileUrl ?? null,
              sortOrder: f.sortOrder ?? idx,
            })),
          });
        }
      }

      return tx.project.update({
        where: { id },
        data: {
          ...(dto.slug !== undefined ? { slug: slugify(dto.slug) } : {}),
          ...(dto.title !== undefined ? { title: dto.title } : {}),
          ...(dto.date !== undefined ? { date: dto.date } : {}),
          ...(dto.category !== undefined ? { category: dto.category } : {}),
          ...(dto.architecture !== undefined
            ? { architecture: dto.architecture }
            : {}),
          ...(dto.isPrivate !== undefined ? { isPrivate: dto.isPrivate } : {}),
          ...(dto.pdfMasterUrl !== undefined
            ? { pdfMasterUrl: dto.pdfMasterUrl }
            : {}),
          ...(dto.repositoryUrl !== undefined
            ? { repositoryUrl: dto.repositoryUrl }
            : {}),
        },
        include: {
          technologies: {
            orderBy: { sortOrder: 'asc' },
            select: {
              sortOrder: true,
              technology: { select: { id: true, name: true, slug: true } },
            },
          },
          importantFiles: { orderBy: { sortOrder: 'asc' } },
        },
      });
    });

    this.eventBus.publish(new ProjectsChangedEvent('updated', updated.id));
    return mapProjectToView(updated);
  }
}
