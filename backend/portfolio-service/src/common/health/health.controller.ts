import { Controller, Get, HttpStatus, Res } from '@nestjs/common';
import { Response } from 'express';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';

@Controller('health')
export class HealthController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  @Get()
  async check(@Res() res: Response): Promise<void> {
    let database = 'up';
    try {
      await this.prisma.$queryRaw`SELECT 1`;
    } catch {
      database = 'down';
    }

    const redisUp = await this.redis.ping();
    const redis = redisUp ? 'up' : 'down';

    const healthy = database === 'up' && redis === 'up';
    const statusCode = healthy
      ? HttpStatus.OK
      : HttpStatus.SERVICE_UNAVAILABLE;

    res.status(statusCode).json({
      status: healthy ? 'ok' : 'degraded',
      service: 'portfolio-service',
      timestamp: new Date().toISOString(),
      dependencies: {
        database,
        redis,
      },
    });
  }
}
