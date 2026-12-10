import { sectionPolygonTokens } from '@tokens/index.js';
import styles from './TrajectoryPolygon.module.css';

/**
 * Banda poligonal inclinada reutilizable para separar secciones (Trayectoria, Contacto, etc.)
 * impulsada por el token exportable sectionPolygonTokens.
 */
export function TrajectoryPolygon({ id = 'trayectoria', title = 'Trayectoria' }) {
  const headingId = `${id}-polygon-heading`;
  const { viewBox, polygonPoints, strokeWidth, accentLineCoords } = sectionPolygonTokens.svg;

  return (
    <section
      id={id}
      className={styles.wrapper}
      aria-labelledby={headingId}
    >
      <div className={styles.polygonBand}>
        <svg
          className={styles.borderLines}
          viewBox={viewBox}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon
            points={polygonPoints}
            className={styles.polygonShape}
            strokeWidth={strokeWidth}
          />
          <line
            x1={accentLineCoords.x1}
            y1={accentLineCoords.y1}
            x2={accentLineCoords.x2}
            y2={accentLineCoords.y2}
            className={styles.accentLine}
            strokeWidth={accentLineCoords.strokeWidth}
          />
        </svg>

        <h2 id={headingId} className={styles.title}>
          {title}
        </h2>
      </div>
    </section>
  );
}
