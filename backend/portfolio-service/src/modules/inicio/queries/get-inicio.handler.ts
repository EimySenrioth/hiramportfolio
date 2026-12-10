import { NotFoundException } from '@nestjs/common';
import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { InicioProfile } from '@prisma/client';
import { PrismaService } from '../../../common/prisma/prisma.service';
import { RedisService } from '../../../common/redis/redis.service';
import { GetInicioQuery } from './get-inicio.query';

export const INICIO_CACHE_KEY = 'portfolio:inicio';

@QueryHandler(GetInicioQuery)
export class GetInicioHandler implements IQueryHandler<GetInicioQuery> {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  async execute(): Promise<InicioProfile> {
    const cached = await this.redis.get<InicioProfile>(INICIO_CACHE_KEY);
    if (cached) {
      return cached;
    }

    const profile = await this.prisma.inicioProfile.findUnique({
      where: { id: 1 },
    });

    if (!profile) {
      throw new NotFoundException(
        'No se encontró la información de Inicio (SMinicio-000).',
      );
    }

    await this.redis.set(INICIO_CACHE_KEY, profile);
    return profile;
  }
}
