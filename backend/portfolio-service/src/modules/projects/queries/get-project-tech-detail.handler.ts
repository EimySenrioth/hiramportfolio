import { NotFoundException } from '@nestjs/common';
import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { PrismaService } from '../../../common/prisma/prisma.service';
import { RedisService } from '../../../common/redis/redis.service';
import { ProjectTechDetailView } from '../utils/project.mapper';
import { slugify } from '../utils/slugify.util';
import { GetProjectTechDetailQuery } from './get-project-tech-detail.query';

@QueryHandler(GetProjectTechDetailQuery)
export class GetProjectTechDetailHandler
  implements IQueryHandler<GetProjectTechDetailQuery>
{
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  async execute(
    query: GetProjectTechDetailQuery,
  ): Promise<ProjectTechDetailView> {
    const normalizedSlug = slugify(query.techSlug);
    const cacheKey = `portfolio:project:${query.projectIdOrSlug}:tech:${normalizedSlug}`;

    const cached = await this.redis.get<ProjectTechDetailView>(cacheKey);
    if (cached) {
      return cached;
    }

    const project = await this.prisma.project.findFirst({
      where: {
        OR: [{ id: query.projectIdOrSlug }, { slug: query.projectIdOrSlug }],
      },
      select: {
        id: true,
        slug: true,
        technologies: {
          orderBy: { sortOrder: 'asc' },
          include: {
            technology: true,
          },
        },
      },
    });

    if (!project) {
      throw new NotFoundException(
        `No se encontró el proyecto: ${query.projectIdOrSlug}`,
      );
    }

    const index = project.technologies.findIndex(
      (pt) =>
        pt.technology.slug === normalizedSlug ||
        pt.technology.name.toLowerCase() === query.techSlug.toLowerCase(),
    );

    if (index === -1) {
      throw new NotFoundException(
        `La tecnología "${query.techSlug}" no pertenece al proyecto "${project.slug}".`,
      );
    }

    const match = project.technologies[index];
    const result: ProjectTechDetailView = {
      projectId: project.id,
      projectSlug: project.slug,
      technologyId: match.technology.id,
      name: match.technology.name,
      slug: match.technology.slug,
      sortOrder: match.sortOrder,
      isPrimary: index === 0,
      responsibility: match.responsibility,
      purpose: match.purpose,
      detailPayload: match.detailPayload,
    };

    await this.redis.set(cacheKey, result);
    return result;
  }
}
