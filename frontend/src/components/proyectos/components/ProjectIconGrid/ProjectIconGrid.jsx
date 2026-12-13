import { useRef } from 'react';
import { TripleChevronButton } from '@components/common/TripleChevronButton/TripleChevronButton.jsx';
import { ProjectIconTile } from '../ProjectIconTile/ProjectIconTile.jsx';
import styles from './ProjectIconGrid.module.css';

const SWIPE_THRESHOLD_PX = 45;

export function ProjectIconGrid({
  projects,
  currentPage,
  totalPages,
  onPrevPage,
  onNextPage,
  onSelectProject,
}) {
  const touchStartRef = useRef(null);

  const handleTouchStart = (event) => {
    if (totalPages <= 1 || event.touches.length !== 1) return;
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event) => {
    if (totalPages <= 1 || !touchStartRef.current) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        onNextPage?.();
      } else {
        onPrevPage?.();
      }
    }
  };

  return (
    <div
      className={styles.matrixWrapper}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className={`${styles.matrixRow} ${totalPages <= 1 ? styles.matrixRowSinglePage : ''}`}
      >
        {totalPages > 1 && (
          <span className={styles.desktopArrow}>
            <TripleChevronButton
              direction="prev"
              onClick={onPrevPage}
              label="Ir a la página anterior de proyectos"
            />
          </span>
        )}

        <div className={styles.iconGrid} role="list" aria-label="Cuadrícula de proyectos">
          {projects.map((project) => (
            <div key={project.project_id} role="listitem" className={styles.gridCell}>
              <ProjectIconTile project={project} onSelect={onSelectProject} />
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <span className={styles.desktopArrow}>
            <TripleChevronButton
              direction="next"
              onClick={onNextPage}
              label="Ir a la siguiente página de proyectos"
            />
          </span>
        )}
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
