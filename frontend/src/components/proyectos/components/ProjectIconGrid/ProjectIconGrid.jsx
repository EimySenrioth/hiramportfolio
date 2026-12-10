import { TripleChevronButton } from '@components/common/TripleChevronButton/TripleChevronButton.jsx';
import { ProjectIconTile } from '../ProjectIconTile/ProjectIconTile.jsx';
import styles from './ProjectIconGrid.module.css';

export function ProjectIconGrid({
  projects,
  currentPage,
  totalPages,
  onPrevPage,
  onNextPage,
  onSelectProject,
}) {
  return (
    <div className={styles.matrixWrapper}>
      <div className={styles.matrixRow}>
        <TripleChevronButton
          direction="prev"
          onClick={onPrevPage}
          label="Ir a la página anterior de proyectos"
        />

        <div className={styles.iconGrid} role="list" aria-label="Cuadrícula de proyectos">
          {projects.map((project) => (
            <div key={project.project_id} role="listitem" className={styles.gridCell}>
              <ProjectIconTile project={project} onSelect={onSelectProject} />
            </div>
          ))}
        </div>

        <TripleChevronButton
          direction="next"
          onClick={onNextPage}
          label="Ir a la siguiente página de proyectos"
        />
      </div>

      {totalPages > 1 && (
        <div className={styles.paginationFooter}>
          <div className={styles.dots} aria-label={`Página ${currentPage + 1} de ${totalPages}`}>
            {Array.from({ length: totalPages }).map((_, idx) => (
              <span
                key={idx}
                className={`${styles.dot} ${idx === currentPage ? styles.dotActive : ''}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
