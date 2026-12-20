import { Injectable } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { isIP } from 'net';

@Injectable()
export class RealIpThrottlerGuard extends ThrottlerGuard {
  protected async getTracker(req: Record<string, any>): Promise<string> {
    const h = req.headers?.['x-real-ip'];
    const ip = (Array.isArray(h) ? h[0] : h)?.trim();
    return ip && isIP(ip) ? ip : req.ip;
  }
}
