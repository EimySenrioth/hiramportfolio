import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ProjectDetailView } from '../ProjectDetailView/ProjectDetailView.jsx';
import styles from './MobileProjectOverlay.module.css';

export function MobileProjectOverlay({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return createPortal(
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label={`Detalle del proyecto ${project.title}`}
      onClick={() => onClose?.()}
    >
      <div className={styles.sheet} onClick={(event) => event.stopPropagation()}>
        <ProjectDetailView
          key={project.project_id}
          project={project}
          onBack={onClose}
        />
      </div>
    </div>,
    document.body,
  );
}
