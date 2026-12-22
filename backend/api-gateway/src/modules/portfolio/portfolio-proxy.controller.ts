import {
  Body,
  Controller,
  Get,
  Header,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Query,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { SkipThrottle, Throttle } from '@nestjs/throttler';
import { Request, Response } from 'express';
import { RealIpThrottlerGuard } from '../../common/guards/real-ip-throttler.guard';
import { RegisterCvDownloadDto } from './dto/register-cv-download.dto';
import {
  BootstrapPayload,
  PortfolioProxyService,
} from './portfolio-proxy.service';

const PUBLIC_READ_CACHE_CONTROL = 'public, max-age=60, stale-while-revalidate=300';

@SkipThrottle()
@Controller('portfolio')
export class PortfolioProxyController {
  constructor(private readonly portfolioProxy: PortfolioProxyService) {}

  @Get('bootstrap')
  @Header('Cache-Control', PUBLIC_READ_CACHE_CONTROL)
  @HttpCode(HttpStatus.OK)
  async getBootstrap(): Promise<BootstrapPayload> {
    return this.portfolioProxy.getBootstrap();
  }

  @Get('inicio')
  @Header('Cache-Control', PUBLIC_READ_CACHE_CONTROL)
  @HttpCode(HttpStatus.OK)
  async getInicio() {
    return this.portfolioProxy.forwardJson('portfolio/inicio');
  }

  @Get('cv/active')
  @Header('Cache-Control', PUBLIC_READ_CACHE_CONTROL)
  @HttpCode(HttpStatus.OK)
  async getActiveCv() {
    return this.portfolioProxy.forwardJson('portfolio/cv/active');
  }

  @Post('cv/active/download')
  @Header('Cache-Control', 'no-store')
  @SkipThrottle({ default: false, daily: true })
  @UseGuards(RealIpThrottlerGuard)
  @Throttle({ default: { limit: 3, ttl: 60_000 } })
  @HttpCode(HttpStatus.OK)
  async registerCvDownload(
    @Body() body: RegisterCvDownloadDto,
    @Req() req: Request,
  ) {
    await this.portfolioProxy.assertMonthlyDownloadQuota({ increment: false });
    return this.portfolioProxy.forwardDownloadRegister(body, req);
  }

  @Get('cv/file/:fileName')
  @Header('Cache-Control', 'no-store')
  @SkipThrottle({ default: false, daily: true })
  @UseGuards(RealIpThrottlerGuard)
  @Throttle({ default: { limit: 3, ttl: 60_000 } })
  async downloadCvFile(
    @Param('fileName') fileName: string,
    @Res() res: Response,
  ): Promise<void> {
    await this.portfolioProxy.assertMonthlyDownloadQuota({ increment: true });
    return this.portfolioProxy.forwardStreamOrRedirect(
      `portfolio/cv/file/${encodeURIComponent(fileName)}`,
      res,
    );
  }

  @Get('projects')
  @Header('Cache-Control', PUBLIC_READ_CACHE_CONTROL)
  @HttpCode(HttpStatus.OK)
  async getProjects(
    @Query('technology') technology?: string,
    @Query('category') category?: string,
  ) {
    return this.portfolioProxy.forwardJson('portfolio/projects', {
      query: { technology, category },
    });
  }

  @Get('projects/:id')
  @Header('Cache-Control', PUBLIC_READ_CACHE_CONTROL)
  @HttpCode(HttpStatus.OK)
  async getProjectById(@Param('id') id: string) {
    return this.portfolioProxy.forwardJson(
      `portfolio/projects/${encodeURIComponent(id)}`,
    );
  }

  @Get('projects/:id/technologies/:slug')
  @Header('Cache-Control', PUBLIC_READ_CACHE_CONTROL)
  @HttpCode(HttpStatus.OK)
  async getProjectTechDetail(
    @Param('id') id: string,
    @Param('slug') slug: string,
  ) {
    return this.portfolioProxy.forwardJson(
      `portfolio/projects/${encodeURIComponent(id)}/technologies/${encodeURIComponent(slug)}`,
    );
  }

  @Get('projects/:id/pdf-master')
  @Header('Cache-Control', 'no-store')
  @SkipThrottle({ default: false, daily: true })
  @UseGuards(RealIpThrottlerGuard)
  @Throttle({ default: { limit: 3, ttl: 60_000 } })
  async getProjectPdf(
    @Param('id') id: string,
    @Res() res: Response,
  ): Promise<void> {
    await this.portfolioProxy.assertMonthlyDownloadQuota({ increment: true });
    return this.portfolioProxy.forwardStreamOrRedirect(
      `portfolio/projects/${encodeURIComponent(id)}/pdf-master`,
      res,
    );
  }

  @Get('testing')
  @Header('Cache-Control', PUBLIC_READ_CACHE_CONTROL)
  @HttpCode(HttpStatus.OK)
  async getTestingCases() {
    return this.portfolioProxy.forwardJson('portfolio/testing');
  }
}
