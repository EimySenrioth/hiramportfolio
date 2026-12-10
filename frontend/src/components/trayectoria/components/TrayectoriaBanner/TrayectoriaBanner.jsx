import styles from './TrayectoriaBanner.module.css';

export function TrayectoriaBanner({ text = 'De click en los iconos para mas informacion', activeCategoryLabel }) {
  return (
    <div className={styles.bannerWrap}>
      <div className={styles.bannerPolygon}>
        {/* Contornos topográficos decorativos a la derecha */}
        <svg
          className={styles.topoPattern}
          viewBox="0 0 320 120"
          fill="none"
          aria-hidden="true"
          preserveAspectRatio="xMaxYMid slice"
        >
          <path d="M90 -10 C130 20, 150 55, 115 95 C95 118, 120 130, 160 125" stroke="currentColor" strokeWidth="1" />
          <path d="M125 -15 C165 18, 182 52, 148 92 C128 115, 155 128, 195 122" stroke="currentColor" strokeWidth="1" />
          <path d="M162 -12 C198 20, 210 56, 180 90 C162 110, 188 124, 232 118" stroke="currentColor" strokeWidth="1" />
          <path d="M205 -10 C232 18, 240 48, 216 80 C200 102, 225 116, 270 112" stroke="currentColor" strokeWidth="1" />
          <path d="M250 -8 C275 18, 286 45, 268 78 C256 98, 280 110, 325 106" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="222" cy="72" rx="18" ry="12" stroke="currentColor" strokeWidth="1" />
          <path d="M10 112 Q 160 118, 320 100" stroke="var(--traj-banner-accent)" strokeOpacity="0.28" strokeWidth="1" />
          <path d="M40 117 Q 185 120, 320 108" stroke="var(--traj-banner-accent)" strokeOpacity="0.45" strokeWidth="1.2" />
        </svg>

        <div className={styles.textGroup}>
          {activeCategoryLabel && (
            <h3 className={styles.bannerTitle}>{activeCategoryLabel}</h3>
          )}
          <p className={styles.bannerSubtitle}>{text}</p>
        </div>

        <div className={styles.rightBadge} aria-hidden="true">
          <svg className={styles.badgeIcon} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 6 C12.8 11.2, 15.2 13.8, 20 15.2 C15.2 14.6, 12.8 14.6, 12 14.6 C11.2 14.6, 8.8 14.6, 4 15.2 C8.8 13.8, 11.2 11.2, 12 6 Z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
