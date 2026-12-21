import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { HealthModule } from './common/health/health.module';
import { ContactModule } from './modules/contact/contact.module';
import { PortfolioProxyModule } from './modules/portfolio/portfolio-proxy.module';

const isDev = process.env.NODE_ENV === 'development';
const LIMITS = isDev
  ? { perMin: 10, perDay: 100 }
  : { perMin: 3, perDay: 5 };

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ThrottlerModule.forRoot([
      { name: 'default', ttl: 60_000, limit: LIMITS.perMin },
      { name: 'daily', ttl: 86_400_000, limit: LIMITS.perDay },
    ]),
    HealthModule,
    ContactModule,
    PortfolioProxyModule,
  ],
})
export class AppModule {}
