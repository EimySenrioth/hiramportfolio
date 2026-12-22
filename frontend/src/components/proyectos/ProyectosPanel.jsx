import { Suspense, lazy, useEffect, useState } from 'react';
import { Skeleton } from '@components/common/Skeleton/Skeleton.jsx';
import { ProjectIconGrid } from './components/ProjectIconGrid/ProjectIconGrid.jsx';
import { useProjectPagination } from './hooks/useProjectPagination.js';
import styles from './ProyectosPanel.module.css';

const ProjectDetailView = lazy(() =>
  import('./components/ProjectDetailView/ProjectDetailView.jsx').then((m) => ({
    default: m.ProjectDetailView,
  })),
);
const MobileProjectOverlay = lazy(() =>
  import('./components/MobileProjectOverlay/MobileProjectOverlay.jsx').then((m) => ({
    default: m.MobileProjectOverlay,
  })),
);

const MOBILE_OVERLAY_QUERY = '(max-width: 720px)';

export function ProyectosPanel({ projects = [], isLoading = false }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia(MOBILE_OVERLAY_QUERY).matches
      : false,
  );
  const { visibleProjects, currentPage, totalPages, handlePrevPage, handleNextPage } =
    useProjectPagination(projects);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia(MOBILE_OVERLAY_QUERY);
    const onChange = (event) => setIsMobile(event.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const showInlineDetail = Boolean(selectedProject && !isMobile);
  const showMobileOverlay = Boolean(selectedProject && isMobile);

  return (
    <section id="proyectos" className={styles.panel} aria-labelledby="mis-proyectos-heading">
      {showInlineDetail ? (
        <Suspense
          fallback={
            <Skeleton width="100%" height="320px" radius="var(--skeleton-radius-lg)" />
          }
        >
          <ProjectDetailView
            key={selectedProject.project_id}
            project={selectedProject}
            onBack={() => setSelectedProject(null)}
          />
        </Suspense>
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

          {isLoading ? (
            <div
              aria-busy="true"
              aria-label="Cargando proyectos"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '16px',
                marginTop: '16px',
              }}
            >
              {Array.from({ length: 6 }).map((_, index) => (
                <Skeleton
                  key={index}
                  width="100%"
                  height="110px"
                  radius="var(--skeleton-radius-lg)"
                />
              ))}
            </div>
          ) : (
            <div className="skeleton-reveal">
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
        </div>
      )}

      {showMobileOverlay && (
        <Suspense fallback={null}>
          <MobileProjectOverlay
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </Suspense>
      )}
    </section>
  );
}
