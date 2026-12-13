import { useState } from 'react';
import { ArrowLeft, ExternalLink, Lock } from 'lucide-react';
import { DetailModal } from '@components/common/DetailModal/DetailModal.jsx';
import { DEFAULT_PROJECT_ICON, PROJECT_ICON_MAP } from '../../../constants/projectIcons.js';
import sharedStyles from '../ProjectDetailView.module.css';
import styles from './ProjectMainInfo.module.css';

export function ProjectMainInfo({ project, techDetail, loadingTech, onBack }) {
  const [isResponsibilityOpen, setIsResponsibilityOpen] = useState(false);
  const IconComponent = PROJECT_ICON_MAP[project.icon_key] || DEFAULT_PROJECT_ICON;
  const responsibilityText = loadingTech
    ? 'Cargando responsabilidad...'
    : techDetail?.responsibility || project.status || 'Sin información registrada.';
  const purposeText = loadingTech
    ? 'Cargando propósito...'
    : techDetail?.purpose || project.description || 'Sin propósito registrado.';

  return (
    <div className={styles.centerColumn}>
      <header className={styles.projectHeader}>
        <span className={styles.projectIconWrap} aria-hidden="true">
          <IconComponent size={34} strokeWidth={2} />
        </span>

        <div className={styles.headerText}>
          <h2 className={styles.projectTitle}>{project.title}</h2>
          <span className={styles.projectDate}>{project.display_date}</span>
        </div>
      </header>

      <div className={sharedStyles.glassStack}>
        {project.summary_bars?.map((bar, idx) => (
          <div key={idx} className={sharedStyles.doubleGlassBox}>
            <span className={sharedStyles.boxLabel}>{bar.label}</span>
            <span className={sharedStyles.boxValue}>{bar.value}</span>
          </div>
        ))}

        {/* Botón Responsabilidad que abre el DetailModal en modo simple (solo título + texto) */}
        <button
          type="button"
          onClick={() => setIsResponsibilityOpen(true)}
          className={`${sharedStyles.doubleGlassBox} ${sharedStyles.responsibilityTrigger}`}
        >
          <span className={sharedStyles.boxLabel}>Responsabilidad</span>
          <span className={sharedStyles.boxValue}>
            {loadingTech ? 'Cargando...' : 'Ver detalle'}
          </span>
        </button>
      </div>

      <DetailModal
        item={
          isResponsibilityOpen
            ? {
                title: 'Responsabilidad',
                description: responsibilityText,
              }
            : null
        }
        categoryLabel="Responsabilidad"
        simple
        onClose={() => setIsResponsibilityOpen(false)}
      />

      <div className={styles.descriptionBlock}>
        <h3 className={styles.descriptionHeading}>Propósito en el proyecto</h3>
        <p className={styles.descriptionText}>{purposeText}</p>
      </div>

      <div className={styles.actionsRow}>
        <button type="button" onClick={onBack} className={styles.actionBtn}>
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Regresar</span>
        </button>

        {project.is_private || !project.repository_url ? (
          <span className={`${styles.actionBtn} ${styles.actionBtnPrivate}`}>
            <Lock size={14} aria-hidden="true" />
            <span>Repo Privado</span>
          </span>
        ) : (
          <a
            href={project.repository_url}
            target="_blank"
            rel="noreferrer"
            className={styles.actionBtn}
          >
            <span>Repositorio</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
