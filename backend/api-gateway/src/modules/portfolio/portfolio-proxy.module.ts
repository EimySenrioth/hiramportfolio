import { Module } from '@nestjs/common';
import { PortfolioProxyController } from './portfolio-proxy.controller';
import { PortfolioProxyService } from './portfolio-proxy.service';

@Module({
  controllers: [PortfolioProxyController],
  providers: [PortfolioProxyService],
})
export class PortfolioProxyModule {}
