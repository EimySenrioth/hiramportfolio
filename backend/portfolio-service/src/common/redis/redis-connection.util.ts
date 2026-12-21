import { ConfigService } from '@nestjs/config';
import { ConnectionOptions } from 'bullmq';
import Redis, { RedisOptions } from 'ioredis';

export function buildRedisOptions(
  configService: ConfigService,
  overrides: RedisOptions = {},
): RedisOptions {
  const redisUrl = configService.get<string>('REDIS_URL')?.trim();

  if (redisUrl) {
    const parsed = new URL(redisUrl);
    const dbFromPath =
      parsed.pathname && parsed.pathname.length > 1
        ? Number(parsed.pathname.slice(1))
        : undefined;

    return {
      host: parsed.hostname,
      port: parsed.port ? Number(parsed.port) : 6379,
      ...(parsed.username
        ? { username: decodeURIComponent(parsed.username) }
        : {}),
      ...(parsed.password
        ? { password: decodeURIComponent(parsed.password) }
        : {}),
      ...(Number.isFinite(dbFromPath) ? { db: dbFromPath } : {}),
      ...(parsed.protocol === 'rediss:' ? { tls: {} } : {}),
      family: 0,
      ...overrides,
    };
  }

  return {
    host: configService.get<string>('REDIS_HOST', 'localhost'),
    port: Number(configService.get<string>('REDIS_PORT', '6379')),
    family: 0,
    ...overrides,
  };
}

export function createRedisClient(
  configService: ConfigService,
  overrides: RedisOptions = {},
): Redis {
  return new Redis(buildRedisOptions(configService, overrides));
}

export function buildBullMqConnection(
  configService: ConfigService,
): ConnectionOptions {
  return buildRedisOptions(configService, {
    maxRetriesPerRequest: null,
  }) as ConnectionOptions;
}
