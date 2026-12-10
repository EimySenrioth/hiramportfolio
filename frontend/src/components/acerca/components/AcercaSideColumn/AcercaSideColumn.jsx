import styles from './AcercaSideColumn.module.css';

export function AcercaSideColumn({ title = 'Acerca de mi' }) {
  return (
    <div className={styles.sideWrap}>
      <div className={styles.tiltedStrip}>
        <h2 id="acerca-de-mi-heading" className={styles.verticalTitle}>
          {title}
        </h2>
      </div>
    </div>
  );
}
