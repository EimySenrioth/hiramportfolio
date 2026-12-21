import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
  Res,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { FileInterceptor } from '@nestjs/platform-express';
import { Response } from 'express';
import * as fs from 'fs';
import * as path from 'path';
import { UploadedPdfResult } from '../../common/storage/r2-storage.service';
import { RegisterDownloadCommand } from './commands/register-download.command';
import { CvDownloadResponse } from './commands/register-download.handler';
import { UploadCvPdfCommand } from './commands/upload-cv-pdf.command';
import { RegisterDownloadDto } from './dto/register-download.dto';
import { ActiveCvView } from './queries/get-active-cv.handler';
import { GetActiveCvQuery } from './queries/get-active-cv.query';

@Controller('portfolio/cv')
export class CvController {
  constructor(
    private readonly queryBus: QueryBus,
    private readonly commandBus: CommandBus,
  ) {}

  @Post('upload-pdf')
  @HttpCode(HttpStatus.OK)
  @UseInterceptors(FileInterceptor('file'))
  async uploadCvPdf(
    @UploadedFile() file?: Express.Multer.File,
  ): Promise<UploadedPdfResult> {
    if (!file) {
      throw new BadRequestException(
        'Debes adjuntar un archivo PDF en el campo "file".',
      );
    }
    if (file.mimetype !== 'application/pdf') {
      throw new BadRequestException('Solo se permiten archivos PDF.');
    }

    return this.commandBus.execute(new UploadCvPdfCommand(file));
  }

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
