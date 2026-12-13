import sharedStyles from '../ProjectDetailView.module.css';
import styles from './ProjectSideDetails.module.css';

export function ProjectSideDetails({ managementItems = [], importantFiles = [] }) {
  const displayFiles =
    importantFiles.length >= 2
      ? importantFiles.map((file, idx) => ({
          label: file.label || `Archivo ${idx + 1}`,
          name: file.url ? file.name : 'PRIVADO',
          url: file.url || null,
        }))
      : [
          ...importantFiles.map((file, idx) => ({
            label: file.label || `Archivo ${idx + 1}`,
            name: file.url ? file.name : 'PRIVADO',
            url: file.url || null,
          })),
          ...Array.from({ length: 2 - importantFiles.length }, (_, i) => ({
            label: `Archivo ${importantFiles.length + i + 1}`,
            name: 'PRIVADO',
            url: null,
          })),
        ];

  return (
    <div className={styles.rightDetailsColumn}>
      <section className={styles.sideGroup} aria-labelledby="gestion-proyecto-heading">
        <h3 id="gestion-proyecto-heading" className={styles.underlinedHeading}>
          Gestión del proyecto
        </h3>

        <div className={sharedStyles.glassStack}>
          {managementItems.map((item, idx) =>
            item.href ? (
              <a
                key={idx}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={`${sharedStyles.doubleGlassBox} ${styles.fileBoxLink}`}
              >
                <span className={sharedStyles.boxLabel}>{item.label}</span>
                <span className={sharedStyles.boxValue}>{item.value}</span>
              </a>
            ) : (
              <div key={idx} className={sharedStyles.doubleGlassBox}>
                <span className={sharedStyles.boxLabel}>{item.label}</span>
                <span className={sharedStyles.boxValue}>{item.value}</span>
              </div>
            )
          )}
        </div>
      </section>

      <section className={styles.sideGroup} aria-labelledby="archivos-repo-heading">
        <h3 id="archivos-repo-heading" className={styles.underlinedHeading}>
          Archivos importantes del repositorio
        </h3>

        <div className={sharedStyles.glassStack}>
          {displayFiles.map((file, idx) =>
            file.url ? (
              <a
                key={idx}
                href={file.url}
                target="_blank"
                rel="noreferrer"
                className={`${sharedStyles.doubleGlassBox} ${styles.fileBoxLink}`}
              >
                <span className={sharedStyles.boxLabel}>{file.label}</span>
                <span className={styles.fileName}>{file.name}</span>
              </a>
            ) : (
              <div key={idx} className={sharedStyles.doubleGlassBox}>
                <span className={sharedStyles.boxLabel}>{file.label}</span>
                <span className={styles.fileName}>{file.name}</span>
              </div>
            )
          )}
        </div>
      </section>
    </div>
  );
}
