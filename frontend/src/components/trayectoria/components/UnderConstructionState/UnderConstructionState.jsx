import styles from './UnderConstructionState.module.css';

export function UnderConstructionState({ text = 'Trabajando en ello' }) {
  return (
    <div className={styles.container} role="status" aria-live="polite">
      <div className={styles.emblemWrap} aria-hidden="true">
        <span className={styles.dottedRing} />
        <svg
          className={styles.bgIcon}
          viewBox="0 0 160 160"
          width="156"
          height="156"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Base / suelo arquitectónico */}
          <line x1="22" y1="128" x2="138" y2="128" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />

          {/* Edificio principal en construcción */}
          <rect x="44" y="54" width="44" height="74" stroke="currentColor" strokeWidth="2.4" />
          <line x1="44" y1="72" x2="88" y2="72" stroke="currentColor" strokeWidth="1.8" />
          <line x1="44" y1="90" x2="88" y2="90" stroke="currentColor" strokeWidth="1.8" />
          <line x1="44" y1="108" x2="88" y2="108" stroke="currentColor" strokeWidth="1.8" />
          <line x1="66" y1="54" x2="66" y2="128" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 4" />

          {/* Estructura anexa derecha */}
          <rect x="88" y="84" width="28" height="44" stroke="currentColor" strokeWidth="2.2" />
          <line x1="88" y1="102" x2="116" y2="102" stroke="currentColor" strokeWidth="1.6" />
          <line x1="102" y1="84" x2="102" y2="128" stroke="currentColor" strokeWidth="1.5" />

          {/* Grúa de construcción superior */}
          <line x1="74" y1="54" x2="74" y2="24" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="56" y1="30" x2="126" y2="30" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="74" y1="24" x2="114" y2="30" stroke="currentColor" strokeWidth="1.6" />
          <line x1="74" y1="24" x2="60" y2="30" stroke="currentColor" strokeWidth="1.6" />
          {/* Cable y gancho */}
          <line x1="114" y1="30" x2="114" y2="62" stroke="currentColor" strokeWidth="1.8" />
          <path d="M110 62 H118 L114 68 Z" fill="currentColor" />
        </svg>
      </div>
      <p className={styles.label}>{text}</p>
    </div>
  );
}
