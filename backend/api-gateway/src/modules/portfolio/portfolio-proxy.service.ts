import {
  BadGatewayException,
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  OnModuleDestroy,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request, Response } from 'express';
import Redis from 'ioredis';

const MONTHLY_TTL_SECONDS = 35 * 24 * 60 * 60;

export interface BootstrapPayload {
  inicio: unknown;
  activeCv: unknown;
  projects: unknown[];
  testing: unknown[];
}

@Injectable()
export class PortfolioProxyService implements OnModuleDestroy {
  private readonly logger = new Logger(PortfolioProxyService.name);
  private readonly portfolioServiceUrl: string;
  private readonly redis: Redis;
  private readonly monthlyDownloadLimit: number;

  constructor(private readonly configService: ConfigService) {
    const raw = this.configService.get<string>(
      'PORTFOLIO_SERVICE_URL',
      'http://portfolio-service:3001',
    );
    this.portfolioServiceUrl = raw.replace(/\/+$/, '');

    const configuredLimit = Number(
      this.configService.get<string>('DOWNLOAD_GLOBAL_MAX_PER_MONTH', '200'),
    );
    this.monthlyDownloadLimit =
      Number.isFinite(configuredLimit) && configuredLimit > 0
        ? configuredLimit
        : 200;

    const redisUrl = this.configService.get<string>('REDIS_URL');
    this.redis = redisUrl
      ? new Redis(redisUrl, { family: 0, maxRetriesPerRequest: 2 })
      : new Redis({
          host: this.configService.get<string>('REDIS_HOST', 'localhost'),
          port: Number(this.configService.get<string>('REDIS_PORT', '6379')),
          family: 0,
          maxRetriesPerRequest: 2,
        });
  }

  async onModuleDestroy(): Promise<void> {
    await this.redis.quit().catch(() => undefined);
  }

  private getMonthlyDownloadKey(): string {
    const now = new Date();
    const ym = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}`;
    return `portfolio:downloads:monthly:${ym}`;
  }

  async assertMonthlyDownloadQuota(options: { increment: boolean }): Promise<void> {
    const key = this.getMonthlyDownloadKey();
    let count = 0;

    try {
      if (options.increment) {
        count = await this.redis.incr(key);
        if (count === 1) {
          await this.redis.expire(key, MONTHLY_TTL_SECONDS);
        }
      } else {
        const rawCount = await this.redis.get(key);
        count = rawCount ? Number(rawCount) : 0;
      }
    } catch (error) {
      this.logger.warn(
        `No se pudo verificar cuota mensual de descargas en Redis: ${(error as Error).message}`,
      );
      return;
    }

    const exceeded = options.increment
      ? count > this.monthlyDownloadLimit
      : count >= this.monthlyDownloadLimit;

    if (exceeded) {
      if (options.increment && count === this.monthlyDownloadLimit + 1) {
        this.logger.warn(
          `Límite mensual global de descargas alcanzado (${this.monthlyDownloadLimit}/mes, key=${key})`,
        );
      }
      throw new HttpException(
        {
          statusCode: HttpStatus.TOO_MANY_REQUESTS,
          message: `Se alcanzó el límite mensual de descargas (${this.monthlyDownloadLimit}/mes). Intenta nuevamente el próximo mes.`,
        },
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
  }

  private buildUrl(path: string, query?: Record<string, string | undefined>): string {
    const url = new URL(`${this.portfolioServiceUrl}/api/v1/${path.replace(/^\/+/, '')}`);
    if (query) {
      for (const [key, value] of Object.entries(query)) {
        if (value !== undefined && value !== '') {
          url.searchParams.set(key, value);
        }
      }
    }
    return url.toString();
  }

  async forwardJson<T = unknown>(
    path: string,
    options?: {
      method?: 'GET' | 'POST';
      query?: Record<string, string | undefined>;
      body?: unknown;
    },
  ): Promise<T> {
    const url = this.buildUrl(path, options?.query);
    const method = options?.method ?? 'GET';

    let upstream: globalThis.Response;
    try {
      upstream = await fetch(url, {
        method,
        headers: {
          Accept: 'application/json',
          ...(options?.body !== undefined
            ? { 'Content-Type': 'application/json' }
            : {}),
        },
        body: options?.body !== undefined ? JSON.stringify(options.body) : undefined,
      });
    } catch (error) {
      this.logger.error(
        `Error conectando con portfolio-service (${method} ${url}): ${(error as Error).message}`,
      );
      throw new BadGatewayException(
        'No se pudo comunicar con el servicio de portafolio.',
      );
    }

    const text = await upstream.text();
    let parsed: unknown = null;
    if (text) {
      try {
        parsed = JSON.parse(text);
      } catch {
        parsed = text;
      }
    }

    if (!upstream.ok) {
      const payload =
        parsed !== null && (typeof parsed === 'string' || typeof parsed === 'object')
          ? (parsed as string | Record<string, unknown>)
          : { message: `Upstream error HTTP ${upstream.status}` };
      throw new HttpException(payload, upstream.status);
    }

    return parsed as T;
  }

  async forwardDownloadRegister(
    body: unknown,
    req: Request,
  ): Promise<Record<string, unknown>> {
    const data = await this.forwardJson<Record<string, unknown>>(
      'portfolio/cv/active/download',
      { method: 'POST', body },
    );

    // Si portfolio-service devuelve una URL local de descarga, reescribirla para pasar por el API Gateway
    if (
      typeof data?.downloadUrl === 'string' &&
      data.downloadUrl.includes('/api/v1/portfolio/cv/file/')
    ) {
      const match = data.downloadUrl.match(/(\/api\/v1\/portfolio\/cv\/file\/.+)$/);
      if (match) {
        const protocol =
          (req.headers['x-forwarded-proto'] as string)?.split(',')[0]?.trim() ||
          req.protocol ||
          'http';
        const host =
          (req.headers['x-forwarded-host'] as string)?.split(',')[0]?.trim() ||
          req.get('host');
        if (host) {
          return {
            ...data,
            downloadUrl: `${protocol}://${host}${match[1]}`,
          };
        }
      }
    }

    return data;
  }

  async forwardStreamOrRedirect(path: string, res: Response): Promise<void> {
    const url = this.buildUrl(path);

    let upstream: globalThis.Response;
    try {
      upstream = await fetch(url, {
        method: 'GET',
        redirect: 'manual',
      });
    } catch (error) {
      this.logger.error(
        `Error conectando con portfolio-service (GET ${url}): ${(error as Error).message}`,
      );
      throw new BadGatewayException(
        'No se pudo comunicar con el servicio de portafolio.',
      );
    }

    if (upstream.status >= 300 && upstream.status < 400) {
      const location = upstream.headers.get('location');
      if (location) {
        res.redirect(upstream.status, location);
        return;
      }
    }

    if (!upstream.ok) {
      const text = await upstream.text().catch(() => '');
      let parsed: string | Record<string, unknown> = {
        message: `Upstream error HTTP ${upstream.status}`,
      };
      if (text) {
        try {
          const json = JSON.parse(text);
          if (json && typeof json === 'object') {
            parsed = json as Record<string, unknown>;
          } else {
            parsed = { message: String(json) };
          }
        } catch {
          parsed = { message: text };
        }
      }
      throw new HttpException(parsed, upstream.status);
    }

    const contentType = upstream.headers.get('content-type');
    const contentDisposition = upstream.headers.get('content-disposition');
    const contentLength = upstream.headers.get('content-length');

    if (contentType) res.setHeader('Content-Type', contentType);
    if (contentDisposition) {
      res.setHeader('Content-Disposition', contentDisposition);
    }
    if (contentLength) res.setHeader('Content-Length', contentLength);

    const buffer = Buffer.from(await upstream.arrayBuffer());
    res.status(upstream.status).send(buffer);
  }

  async getBootstrap(): Promise<BootstrapPayload> {
    const [inicioRes, cvRes, projectsRes, testingRes] = await Promise.allSettled([
      this.forwardJson('portfolio/inicio'),
      this.forwardJson('portfolio/cv/active'),
      this.forwardJson<unknown[]>('portfolio/projects'),
      this.forwardJson<unknown[]>('portfolio/testing'),
    ]);

    return {
      inicio: inicioRes.status === 'fulfilled' ? inicioRes.value : null,
      activeCv: cvRes.status === 'fulfilled' ? cvRes.value : null,
      projects:
        projectsRes.status === 'fulfilled' && Array.isArray(projectsRes.value)
          ? projectsRes.value
          : [],
      testing:
        testingRes.status === 'fulfilled' && Array.isArray(testingRes.value)
          ? testingRes.value
          : [],
    };
  }
}
