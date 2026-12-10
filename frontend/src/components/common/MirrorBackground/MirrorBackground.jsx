import styles from './MirrorBackground.module.css';

/**
 * Fondo Espejo (rejilla diagonal de periodos primos, cristales poligonales, reflejo y circuitos SVG).
 */
export function MirrorBackground() {
  return (
    <div className={styles.fondo} aria-hidden="true">
      <div className={styles.cristales}>
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className={styles.reflejo} />
    </div>
  );
}
