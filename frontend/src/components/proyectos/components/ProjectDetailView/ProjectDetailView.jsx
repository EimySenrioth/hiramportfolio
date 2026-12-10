import { TechSidebar } from './TechSidebar/TechSidebar.jsx';
import { ProjectMainInfo } from './ProjectMainInfo/ProjectMainInfo.jsx';
import { ProjectSideDetails } from './ProjectSideDetails/ProjectSideDetails.jsx';
import styles from './ProjectDetailView.module.css';

export function ProjectDetailView({ project, onBack }) {
  if (!project) return null;

  return (
    <article className={styles.detailView} aria-label={`Detalle del proyecto ${project.title}`}>
      <TechSidebar technologies={project.technologies} />
      <ProjectMainInfo project={project} onBack={onBack} />
      <ProjectSideDetails
        managementItems={project.management_items}
        importantFiles={project.important_files}
      />
    </article>
  );
}
