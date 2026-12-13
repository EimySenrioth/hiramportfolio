import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../../common/prisma/prisma.service';
import { ProjectsChangedEvent } from '../events/projects-changed.event';
import { mapProjectToView, ProjectView } from '../utils/project.mapper';
import { slugify } from '../utils/slugify.util';
import { CreateProjectCommand } from './create-project.command';

@CommandHandler(CreateProjectCommand)
export class CreateProjectHandler
  implements ICommandHandler<CreateProjectCommand>
{
  constructor(
    private readonly prisma: PrismaService,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreateProjectCommand): Promise<ProjectView> {
    const { dto } = command;
    const projectSlug = dto.slug ? slugify(dto.slug) : slugify(dto.title);

    const created = await this.prisma.$transaction(async (tx) => {
      const techRecords = await Promise.all(
        dto.technologies.map(async (tech, idx) => {
          const techSlug = tech.slug ? slugify(tech.slug) : slugify(tech.name);
          const record = await tx.technology.upsert({
            where: { slug: techSlug },
            update: { name: tech.name },
            create: { name: tech.name, slug: techSlug },
          });
          return {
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

      return tx.project.create({
        data: {
          slug: projectSlug,
          title: dto.title,
          date: dto.date,
          category: dto.category,
          architecture: dto.architecture,
          isPrivate: dto.isPrivate ?? false,
          pdfMasterUrl: dto.pdfMasterUrl ?? null,
          repositoryUrl: dto.repositoryUrl ?? null,
          technologies: {
            create: techRecords,
          },
          importantFiles: {
            create: (dto.importantFiles ?? []).map((f, idx) => ({
              name: f.name,
              fileUrl: f.fileUrl ?? null,
              sortOrder: f.sortOrder ?? idx,
            })),
          },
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

    this.eventBus.publish(new ProjectsChangedEvent('created', created.id));
    return mapProjectToView(created);
  }
}
