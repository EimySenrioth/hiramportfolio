import { NotFoundException } from '@nestjs/common';
import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { PrismaService } from '../../../common/prisma/prisma.service';
import { RedisService } from '../../../common/redis/redis.service';
import { GetActiveCvQuery } from './get-active-cv.query';

export const ACTIVE_CV_CACHE_KEY = 'portfolio:cv:active';

export interface ActiveCvView {
  cvId: string;
  fileName: string;
  fileFormat: string;
  fileSize: number;
  version: string;
  isActive: boolean;
  createdAt: Date;
}

@QueryHandler(GetActiveCvQuery)
export class GetActiveCvHandler implements IQueryHandler<GetActiveCvQuery> {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  async execute(): Promise<ActiveCvView> {
    const cached = await this.redis.get<ActiveCvView>(ACTIVE_CV_CACHE_KEY);
    if (cached) {
      return cached;
    }

    const activeCv = await this.prisma.cv.findFirst({
      where: { isActive: true },
      orderBy: { updatedAt: 'desc' },
    });

    if (!activeCv) {
      throw new NotFoundException('No existe un CV activo registrado (MOD-003).');
    }

    const view: ActiveCvView = {
      cvId: activeCv.id,
      fileName: activeCv.fileName,
      fileFormat: activeCv.fileFormat,
      fileSize: activeCv.fileSize,
      version: activeCv.version,
      isActive: activeCv.isActive,
      createdAt: activeCv.createdAt,
    };

    await this.redis.set(ACTIVE_CV_CACHE_KEY, view);
    return view;
  }
}
