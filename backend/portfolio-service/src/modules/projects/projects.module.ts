import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { CreateProjectHandler } from './commands/create-project.handler';
import { DeleteProjectHandler } from './commands/delete-project.handler';
import { UpdateProjectHandler } from './commands/update-project.handler';
import { UploadProjectPdfHandler } from './commands/upload-project-pdf.handler';
import { ProjectsChangedHandler } from './events/projects-changed.handler';
import { ProjectsController } from './projects.controller';
import { GetProjectByIdHandler } from './queries/get-project-by-id.handler';
import { GetProjectPdfHandler } from './queries/get-project-pdf.handler';
import { GetProjectTechDetailHandler } from './queries/get-project-tech-detail.handler';
import { GetProjectsHandler } from './queries/get-projects.handler';

const CommandHandlers = [
  CreateProjectHandler,
  UpdateProjectHandler,
  DeleteProjectHandler,
  UploadProjectPdfHandler,
];

const QueryHandlers = [
  GetProjectsHandler,
  GetProjectByIdHandler,
  GetProjectTechDetailHandler,
  GetProjectPdfHandler,
];

const EventHandlers = [ProjectsChangedHandler];

@Module({
  imports: [CqrsModule],
  controllers: [ProjectsController],
  providers: [...CommandHandlers, ...QueryHandlers, ...EventHandlers],
})
export class ProjectsModule {}
