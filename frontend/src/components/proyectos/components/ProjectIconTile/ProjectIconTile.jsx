import { DEFAULT_PROJECT_ICON, PROJECT_ICON_MAP } from '../../constants/projectIcons.js';
import styles from './ProjectIconTile.module.css';

export function ProjectIconTile({ project, onSelect }) {
  const IconComponent = project.is_placeholder
    ? PROJECT_ICON_MAP.camera_ring
    : PROJECT_ICON_MAP[project.icon_key] || DEFAULT_PROJECT_ICON;

  if (project.is_placeholder) {
    return (
      <div
        className={`${styles.iconTile} ${styles.iconTilePlaceholder}`}
        aria-disabled="true"
        aria-label="Proyecto próximamente"
      >
        <span className={styles.iconGlyph}>
          <IconComponent size={44} strokeWidth={2.15} aria-hidden="true" />
        </span>
        <span className={styles.tileLabel}>{project.short_title || project.title}</span>
      </div>
    );
  }

  const badgeClass = project.is_private
    ? styles.diamondPrivate
    : project.status === 'En desarrollo'
      ? styles.diamondWip
      : styles.diamondLive;

  return (
    <button
      type="button"
      className={styles.iconTile}
      onClick={() => onSelect?.(project)}
      aria-label={`Ver detalle del proyecto ${project.title}`}
    >
      <span className={styles.iconGlyph}>
        <span className={`${styles.statusDiamond} ${badgeClass}`} aria-hidden="true" />
        <IconComponent size={44} strokeWidth={2.15} aria-hidden="true" />
      </span>
      <span className={styles.tileLabel}>{project.short_title || project.title}</span>
    </button>
  );
}
