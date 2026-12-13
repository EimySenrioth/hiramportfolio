import { NotFoundException } from '@nestjs/common';
import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import * as fs from 'fs';
import * as path from 'path';
import { PrismaService } from '../../../common/prisma/prisma.service';
import { GetProjectPdfQuery } from './get-project-pdf.query';

export interface ProjectPdfResult {
  type: 'redirect' | 'file';
  url?: string;
  filePath?: string;
  fileName?: string;
}

@QueryHandler(GetProjectPdfQuery)
export class GetProjectPdfHandler implements IQueryHandler<GetProjectPdfQuery> {
  constructor(private readonly prisma: PrismaService) {}

  async execute(query: GetProjectPdfQuery): Promise<ProjectPdfResult> {
    const project = await this.prisma.project.findFirst({
      where: {
        OR: [{ id: query.idOrSlug }, { slug: query.idOrSlug }],
      },
      select: {
        id: true,
        slug: true,
        isPrivate: true,
        pdfMasterUrl: true,
        pdfMasterFileName: true,
        pdfMasterFileKey: true,
      },
    });

    if (!project) {
      throw new NotFoundException(
        `No se encontró el proyecto: ${query.idOrSlug}`,
      );
    }

    if (project.isPrivate) {
      throw new NotFoundException(
        `El PDF Master del proyecto "${project.slug}" es privado.`,
      );
    }

    if (project.pdfMasterUrl) {
      return { type: 'redirect', url: project.pdfMasterUrl };
    }

    if (project.pdfMasterFileKey) {
      const safeName = path.basename(project.pdfMasterFileKey);
      const filePath = path.join(process.cwd(), 'uploads', 'projects', safeName);
      if (!fs.existsSync(filePath)) {
        throw new NotFoundException(
          `Archivo PDF Master no encontrado en disco: ${safeName}`,
        );
      }
      return {
        type: 'file',
        filePath,
        fileName: project.pdfMasterFileName ?? safeName,
      };
    }

    throw new NotFoundException(
      `El proyecto "${project.slug}" no tiene un PDF Master configurado.`,
    );
  }
}
