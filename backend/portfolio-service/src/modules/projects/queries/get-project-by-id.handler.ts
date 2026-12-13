import { NotFoundException } from '@nestjs/common';
import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { PrismaService } from '../../../common/prisma/prisma.service';
import { RedisService } from '../../../common/redis/redis.service';
import { mapProjectToView, ProjectView } from '../utils/project.mapper';
import { GetProjectByIdQuery } from './get-project-by-id.query';

@QueryHandler(GetProjectByIdQuery)
export class GetProjectByIdHandler
  implements IQueryHandler<GetProjectByIdQuery>
{
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  async execute(query: GetProjectByIdQuery): Promise<ProjectView> {
    const cacheKey = `portfolio:project:${query.idOrSlug}`;
    const cached = await this.redis.get<ProjectView>(cacheKey);
    if (cached) {
      return cached;
    }

    const project = await this.prisma.project.findFirst({
      where: {
        OR: [{ id: query.idOrSlug }, { slug: query.idOrSlug }],
      },
      include: {
        technologies: {
          orderBy: { sortOrder: 'asc' },
          select: {
            sortOrder: true,
            technology: {
              select: { id: true, name: true, slug: true },
            },
          },
        },
        importantFiles: {
          orderBy: { sortOrder: 'asc' },
        },
      },
    });

    if (!project) {
      throw new NotFoundException(
        `No se encontró el proyecto: ${query.idOrSlug}`,
      );
    }

    const mapped = mapProjectToView(project);
    await this.redis.set(cacheKey, mapped);
    return mapped;
  }
}
