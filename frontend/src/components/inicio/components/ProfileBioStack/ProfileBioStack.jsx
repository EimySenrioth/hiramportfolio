import styles from './ProfileBioStack.module.css';

export function ProfileBioStack({ bioRows = [] }) {
  return (
    <div className={styles.bioStack} role="list" aria-label="Datos de perfil y contacto">
      {bioRows.map((row) => (
        <div key={row.content_id} className={styles.statRow} role="listitem">
          <span className={styles.statLabel}>{row.title}:</span>
          {row.href ? (
            <a href={row.href} className={styles.statLink}>
              {row.content}
            </a>
          ) : (
            <span className={styles.statValue}>{row.content}</span>
          )}
        </div>
      ))}
    </div>
  );
}
