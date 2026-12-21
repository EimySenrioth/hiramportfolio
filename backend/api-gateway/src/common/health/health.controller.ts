import {
  Controller,
  Get,
  HttpStatus,
  OnModuleDestroy,
  Res,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SkipThrottle } from '@nestjs/throttler';
import { Response } from 'express';
import Redis from 'ioredis';
import { createRedisClient } from '../redis/redis-connection.util';

@Controller('health')
export class HealthController implements OnModuleDestroy {
  private readonly redis: Redis;

  constructor(private readonly configService: ConfigService) {
    this.redis = createRedisClient(this.configService, {
      maxRetriesPerRequest: 1,
      lazyConnect: true,
    });
    this.redis.on('error', () => undefined);
  }

  @Get()
  @SkipThrottle()
  async check(@Res() res: Response): Promise<void> {
    let redisStatus = 'up';
    try {
      const pong = await this.redis.ping();
      if (pong !== 'PONG') {
        redisStatus = 'down';
      }
    } catch {
      redisStatus = 'down';
    }

    const healthy = redisStatus === 'up';
    res
      .status(healthy ? HttpStatus.OK : HttpStatus.SERVICE_UNAVAILABLE)
      .json({
        status: healthy ? 'ok' : 'degraded',
        service: 'api-gateway',
        timestamp: new Date().toISOString(),
        dependencies: {
          redis: redisStatus,
        },
      });
  }

  async onModuleDestroy(): Promise<void> {
    await this.redis.quit().catch(() => undefined);
  }
}
