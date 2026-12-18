import { ChevronRight, Diamond, Link2 } from 'lucide-react';
import styles from './AcercaDetailPanel.module.css';

export function AcercaDetailPanel({ item }) {
  if (!item) return null;

  return (
    <article className={styles.panel}>
      <header className={styles.header}>
        <h3 className={styles.title}>{item.title}</h3>

        <div className={styles.metaRow}>
          <div className={styles.metaLeft}>
            {item.location && (
              <span className={styles.authorLine}>
                <Diamond size={12} className={styles.diamondIcon} aria-hidden="true" />
                <span>{item.location}</span>
              </span>
            )}
            {item.meta && <span className={styles.dateText}>{item.meta}</span>}
          </div>

          {item.chapter && <span className={styles.statusPill}>{item.chapter}</span>}
        </div>
      </header>

      <div className={styles.bodyWithRail}>
        <div className={styles.bodyContent}>
          {item.description && (
            <p className={styles.description} data-acerca-scroll>
              {item.description}
            </p>
          )}

          {Array.isArray(item.highlights) && item.highlights.length > 0 && (
            <ul className={styles.highlightList}>
              {item.highlights.map((line) => (
                <li key={line} className={styles.highlightBar}>
                  <Link2 size={15} className={styles.barIcon} aria-hidden="true" />
                  <span className={styles.barText}>{line}</span>
                  <ChevronRight size={15} className={styles.barChevron} aria-hidden="true" />
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Enredadera vertical serpenteante con rosas */}
        <svg
          className={styles.roseVine}
          viewBox="0 0 64 260"
          fill="none"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Tallo serpenteante */}
          <path
            d="M32 14 C22 44, 46 74, 34 114 C22 152, 46 186, 30 226 C26 238, 30 248, 34 256"
            stroke="#6ea342"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M32 14 C22 44, 46 74, 34 114 C22 152, 46 186, 30 226"
            stroke="#98c964"
            strokeWidth="1"
            strokeOpacity="0.6"
            strokeLinecap="round"
          />

          {/* Capullo superior */}
          <path d="M32 6 C26 14, 27 23, 32 26 C37 23, 38 14, 32 6 Z" fill="#6ea342" />
          <path d="M32 8 C29 14, 30 20, 32 23 C34 20, 35 14, 32 8 Z" fill="#b91c1c" />

          {/* Hojas a lo largo del tallo */}
          <path d="M29 46 C16 40, 11 49, 24 55 Z" fill="#5d8c3a" />
          <path d="M38 92 C52 84, 56 96, 42 100 Z" fill="#6ea342" />
          <path d="M28 148 C14 142, 10 154, 24 158 Z" fill="#5d8c3a" />
          <path d="M39 194 C54 188, 56 200, 42 204 Z" fill="#6ea342" />
          <path d="M26 234 C14 230, 12 242, 26 244 Z" fill="#4f7a30" />

          {/* Rosa 1 (arriba) */}
          <g transform="translate(34 68)">
            <circle cx="0" cy="0" r="11" fill="#991b1b" />
            <circle cx="-2" cy="-1" r="8.5" fill="#dc2626" />
            <circle cx="1.5" cy="1" r="5.5" fill="#f43f5e" />
            <path d="M-3 -1 C-1 -4, 3 -3, 2 1 C1 3, -2 2, -1 -1" stroke="#fecdd3" strokeWidth="1.2" strokeLinecap="round" />
          </g>

          {/* Rosa 2 (centro) */}
          <g transform="translate(31 136)">
            <circle cx="0" cy="0" r="13" fill="#991b1b" />
            <circle cx="2" cy="-1.5" r="9.8" fill="#dc2626" />
            <circle cx="-1" cy="1" r="6.5" fill="#e11d48" />
            <path d="M-3 0 C-1 -4, 4 -3, 3 1 C2 4, -3 3, -1 -1" stroke="#fecdd3" strokeWidth="1.3" strokeLinecap="round" />
          </g>

          {/* Rosa 3 (abajo) */}
          <g transform="translate(33 212)">
            <circle cx="0" cy="0" r="14" fill="#881337" />
            <circle cx="-2" cy="-1" r="10.5" fill="#dc2626" />
            <circle cx="1.5" cy="1" r="7" fill="#f43f5e" />
            <path d="M-3 -1 C-1 -5, 4 -3, 3 1 C1 4, -3 3, -1 -1" stroke="#ffe4e6" strokeWidth="1.4" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      <div className={styles.bottomRule} aria-hidden="true">
        <span className={styles.bottomDiamond} />
      </div>
    </article>
  );
}
