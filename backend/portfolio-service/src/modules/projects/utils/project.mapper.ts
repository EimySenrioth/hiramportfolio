export interface ProjectTechnologySummaryView {
  id: string;
  name: string;
  slug: string;
  sortOrder: number;
  isPrimary: boolean;
}

export interface ProjectImportantFileView {
  id: string;
  name: string;
  fileUrl: string | null;
  resolvedUrl: string | null;
  sortOrder: number;
}

export interface ProjectPdfMasterView {
  fileName: string | null;
  fileKey: string | null;
  url: string | null;
}

export interface ProjectView {
  id: string;
  slug: string;
  title: string;
  date: string;
  category: string;
  architecture: string;
  isPrivate: boolean;
  pdfMaster: ProjectPdfMasterView | null;
  repositoryUrl: string | null;
  technologies: ProjectTechnologySummaryView[];
  importantFiles: ProjectImportantFileView[];
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface ProjectTechDetailView {
  projectId: string;
  projectSlug: string;
  technologyId: string;
  name: string;
  slug: string;
  sortOrder: number;
  isPrimary: boolean;
  responsibility: string;
  purpose: string;
  detailPayload: unknown;
}

export function resolveImportantFileUrl(
  fileUrl: string | null,
  fileName: string,
  repositoryUrl: string | null,
): string | null {
  if (fileUrl) return fileUrl;
  if (!repositoryUrl) return null;
  const cleanRepo = repositoryUrl.replace(/\/+$/, '');
  const cleanFile = fileName.replace(/^\/+/, '');
  return `${cleanRepo}/blob/main/${cleanFile}`;
}

export function mapProjectToView(project: {
  id: string;
  slug: string;
  title: string;
  date: string;
  category: string;
  architecture: string;
  isPrivate: boolean;
  pdfMasterUrl: string | null;
  pdfMasterFileName: string | null;
  pdfMasterFileKey: string | null;
  repositoryUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
  technologies: Array<{
    sortOrder: number;
    technology: { id: string; name: string; slug: string };
  }>;
  importantFiles: Array<{
    id: string;
    name: string;
    fileUrl: string | null;
    sortOrder: number;
  }>;
}): ProjectView {
  const sortedTechs = [...project.technologies].sort(
    (a, b) => a.sortOrder - b.sortOrder,
  );

  const hasPdf = Boolean(project.pdfMasterUrl || project.pdfMasterFileKey);
  const pdfMaster: ProjectPdfMasterView | null = hasPdf
    ? {
        fileName: project.pdfMasterFileName,
        fileKey: project.pdfMasterFileKey,
        url:
          project.pdfMasterUrl ??
          `/api/v1/portfolio/projects/${project.id}/pdf-master`,
      }
    : null;

  return {
    id: project.id,
    slug: project.slug,
    title: project.title,
    date: project.date,
    category: project.category,
    architecture: project.architecture,
    isPrivate: project.isPrivate,
    pdfMaster,
    repositoryUrl: project.isPrivate ? null : project.repositoryUrl,
    technologies: sortedTechs.map((pt, index) => ({
      id: pt.technology.id,
      name: pt.technology.name,
      slug: pt.technology.slug,
      sortOrder: pt.sortOrder,
      isPrimary: index === 0,
    })),
    importantFiles: [...project.importantFiles]
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((file) => ({
        id: file.id,
        name: file.name,
        fileUrl: file.fileUrl,
        resolvedUrl: project.isPrivate
          ? null
          : resolveImportantFileUrl(
              file.fileUrl,
              file.name,
              project.repositoryUrl,
            ),
        sortOrder: file.sortOrder,
      })),
    createdAt: project.createdAt,
    updatedAt: project.updatedAt,
  };
}
