import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
  Res,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { Response } from 'express';
import * as fs from 'fs';
import * as path from 'path';
import { RegisterDownloadCommand } from './commands/register-download.command';
import { CvDownloadResponse } from './commands/register-download.handler';
import { RegisterDownloadDto } from './dto/register-download.dto';
import { ActiveCvView } from './queries/get-active-cv.handler';
import { GetActiveCvQuery } from './queries/get-active-cv.query';

@Controller('portfolio/cv')
export class CvController {
  constructor(
    private readonly queryBus: QueryBus,
    private readonly commandBus: CommandBus,
  ) {}

  @Get('active')
  @HttpCode(HttpStatus.OK)
  async getActiveCv(): Promise<ActiveCvView> {
    return this.queryBus.execute(new GetActiveCvQuery());
  }

  @Post('active/download')
  @HttpCode(HttpStatus.OK)
  async registerDownload(
    @Body() dto: RegisterDownloadDto,
  ): Promise<CvDownloadResponse> {
    return this.commandBus.execute(
      new RegisterDownloadCommand(dto.source ?? 'inicio_bio1'),
    );
  }

  @Get('file/:fileName')
  downloadLocalFile(
    @Param('fileName') fileName: string,
    @Res() res: Response,
  ): void {
    const safeName = path.basename(fileName);
    const filePath = path.join(process.cwd(), 'uploads', 'cv', safeName);

    if (!fs.existsSync(filePath)) {
      throw new NotFoundException(`Archivo CV no encontrado: ${safeName}`);
    }

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${safeName}"`);
    res.sendFile(filePath);
  }
}
