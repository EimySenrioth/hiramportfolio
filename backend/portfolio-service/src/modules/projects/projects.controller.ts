import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
  Query,
  Res,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { FileInterceptor } from '@nestjs/platform-express';
import { Response } from 'express';
import { UploadedPdfResult } from '../../common/storage/r2-storage.service';
import { CreateProjectCommand } from './commands/create-project.command';
import { DeleteProjectCommand } from './commands/delete-project.command';
import { UpdateProjectCommand } from './commands/update-project.command';
import { UploadProjectPdfCommand } from './commands/upload-project-pdf.command';
import { CreateProjectDto } from './dto/create-project.dto';
import { QueryProjectsDto } from './dto/query-projects.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { GetProjectByIdQuery } from './queries/get-project-by-id.query';
import {
  GetProjectPdfQuery,
} from './queries/get-project-pdf.query';
import { ProjectPdfResult } from './queries/get-project-pdf.handler';
import { GetProjectTechDetailQuery } from './queries/get-project-tech-detail.query';
import { GetProjectsQuery } from './queries/get-projects.query';
import {
  ProjectTechDetailView,
  ProjectView,
} from './utils/project.mapper';

@Controller('portfolio/projects')
export class ProjectsController {
  constructor(
    private readonly queryBus: QueryBus,
    private readonly commandBus: CommandBus,
  ) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  async getProjects(@Query() query: QueryProjectsDto): Promise<ProjectView[]> {
    return this.queryBus.execute(
      new GetProjectsQuery(query.technology, query.category),
    );
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async getProjectById(@Param('id') id: string): Promise<ProjectView> {
    return this.queryBus.execute(new GetProjectByIdQuery(id));
  }

  @Get(':id/technologies/:slug')
  @HttpCode(HttpStatus.OK)
  async getProjectTechDetail(
    @Param('id') id: string,
    @Param('slug') slug: string,
  ): Promise<ProjectTechDetailView> {
    return this.queryBus.execute(new GetProjectTechDetailQuery(id, slug));
  }

  @Get(':id/pdf-master')
  async getProjectPdf(
    @Param('id') id: string,
    @Res() res: Response,
  ): Promise<void> {
    const result: ProjectPdfResult = await this.queryBus.execute(
      new GetProjectPdfQuery(id),
    );

    if (result.type === 'redirect' && result.url) {
      res.redirect(result.url);
      return;
    }

    if (result.type === 'file' && result.filePath) {
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader(
        'Content-Disposition',
        `inline; filename="${result.fileName ?? 'master.pdf'}"`,
      );
      res.sendFile(result.filePath);
    }
  }

  @Post(':id/upload-pdf')
  @HttpCode(HttpStatus.OK)
  @UseInterceptors(FileInterceptor('file'))
  async uploadProjectPdf(
    @Param('id') idOrSlug: string,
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

    return this.commandBus.execute(new UploadProjectPdfCommand(idOrSlug, file));
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createProject(@Body() dto: CreateProjectDto): Promise<ProjectView> {
    return this.commandBus.execute(new CreateProjectCommand(dto));
  }

  @Put(':id')
  @HttpCode(HttpStatus.OK)
  async updateProject(
    @Param('id') id: string,
    @Body() dto: UpdateProjectDto,
  ): Promise<ProjectView> {
    return this.commandBus.execute(new UpdateProjectCommand(id, dto));
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async deleteProject(
    @Param('id') id: string,
  ): Promise<{ deleted: true; id: string }> {
    return this.commandBus.execute(new DeleteProjectCommand(id));
  }
}
