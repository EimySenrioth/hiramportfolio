import sharedStyles from '../ProjectDetailView.module.css';
import styles from './ProjectSideDetails.module.css';

export function ProjectSideDetails({ managementItems = [], importantFiles = [] }) {
  return (
    <div className={styles.rightDetailsColumn}>
      <section className={styles.sideGroup} aria-labelledby="gestion-proyecto-heading">
        <h3 id="gestion-proyecto-heading" className={styles.underlinedHeading}>
          Gestión del proyecto
        </h3>

        <div className={sharedStyles.glassStack}>
          {managementItems.map((item, idx) => (
            <div key={idx} className={sharedStyles.doubleGlassBox}>
              <span className={sharedStyles.boxLabel}>{item.label}</span>
              <span className={sharedStyles.boxValue}>{item.value}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.sideGroup} aria-labelledby="archivos-repo-heading">
        <h3 id="archivos-repo-heading" className={styles.underlinedHeading}>
          Archivos importantes del repositorio
        </h3>

        <div className={sharedStyles.glassStack}>
          {importantFiles.map((file, idx) =>
            file.url ? (
              <a
                key={idx}
                href={file.url}
                target="_blank"
                rel="noreferrer"
                className={`${sharedStyles.doubleGlassBox} ${styles.fileBoxLink}`}
              >
                <span className={styles.fileName}>{file.name}</span>
                <span className={styles.triangleArrow} aria-hidden="true" />
              </a>
            ) : (
              <div key={idx} className={sharedStyles.doubleGlassBox}>
                <span className={styles.fileName}>{file.name}</span>
                <span className={`${styles.triangleArrow} ${styles.triangleMuted}`} aria-hidden="true" />
              </div>
            )
          )}
        </div>
      </section>
    </div>
  );
}
