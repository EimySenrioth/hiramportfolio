import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { PrismaService } from '../../../common/prisma/prisma.service';
import { RedisService } from '../../../common/redis/redis.service';
import { mapProjectToView, ProjectView } from '../utils/project.mapper';
import { slugify } from '../utils/slugify.util';
import { GetProjectsQuery } from './get-projects.query';

@QueryHandler(GetProjectsQuery)
export class GetProjectsHandler implements IQueryHandler<GetProjectsQuery> {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  async execute(query: GetProjectsQuery): Promise<ProjectView[]> {
    const techKey = query.technology ? slugify(query.technology) : 'all';
    const catKey = query.category ? slugify(query.category) : 'all';
    const cacheKey = `portfolio:projects:tech:${techKey}:cat:${catKey}`;

    const cached = await this.redis.get<ProjectView[]>(cacheKey);
    if (cached) {
      return cached;
    }

    const where: Record<string, unknown> = {};
    if (query.category) {
      where.category = { equals: query.category, mode: 'insensitive' };
    }
    if (query.technology) {
      where.technologies = {
        some: {
          technology: {
            OR: [
              { slug: slugify(query.technology) },
              { name: { equals: query.technology, mode: 'insensitive' } },
            ],
          },
        },
      };
    }

    const projects = await this.prisma.project.findMany({
      where,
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
      orderBy: { createdAt: 'desc' },
    });

    const mapped = projects.map(mapProjectToView);
    await this.redis.set(cacheKey, mapped);
    return mapped;
  }
}
