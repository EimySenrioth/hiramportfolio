import { useState } from 'react';
import { ProjectIconGrid } from './components/ProjectIconGrid/ProjectIconGrid.jsx';
import { ProjectDetailView } from './components/ProjectDetailView/ProjectDetailView.jsx';
import { useProjectPagination } from './hooks/useProjectPagination.js';
import styles from './ProyectosPanel.module.css';

export function ProyectosPanel({ projects = [] }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const { visibleProjects, currentPage, totalPages, handlePrevPage, handleNextPage } =
    useProjectPagination(projects);

  return (
    <section id="proyectos" className={styles.panel} aria-labelledby="mis-proyectos-heading">
      {selectedProject ? (
        <ProjectDetailView
          key={selectedProject.project_id}
          project={selectedProject}
          onBack={() => setSelectedProject(null)}
        />
      ) : (
        <div className={styles.carouselView}>
          <div className={styles.headerArea}>
            <div className={styles.titleBlock}>
              <h2 id="mis-proyectos-heading" className={styles.heading}>
                Mis Proyectos
              </h2>

              <p className={styles.infoPill}>
                <span className={styles.infoPillText}>
                  De click en los iconos para mas informacion
                </span>
              </p>
            </div>
          </div>

          <ProjectIconGrid
            projects={visibleProjects}
            currentPage={currentPage}
            totalPages={totalPages}
            onPrevPage={handlePrevPage}
            onNextPage={handleNextPage}
            onSelectProject={setSelectedProject}
          />
        </div>
      )}
    </section>
  );
}
