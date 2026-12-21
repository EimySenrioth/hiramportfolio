import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll.js';
import { ProjectDetailView } from '../ProjectDetailView/ProjectDetailView.jsx';
import styles from './MobileProjectOverlay.module.css';

export function MobileProjectOverlay({ project, onClose }) {
  useLockBodyScroll(Boolean(project));

  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return createPortal(
    <div
      data-modal-overlay=""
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
