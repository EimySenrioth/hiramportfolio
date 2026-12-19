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

@Controller('health')
export class HealthController implements OnModuleDestroy {
  private readonly redis: Redis;

  constructor(private readonly configService: ConfigService) {
    this.redis = new Redis({
      host: this.configService.get<string>('REDIS_HOST', 'localhost'),
      port: this.configService.get<number>('REDIS_PORT', 6379),
      maxRetriesPerRequest: 1,
      lazyConnect: true,
    });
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
