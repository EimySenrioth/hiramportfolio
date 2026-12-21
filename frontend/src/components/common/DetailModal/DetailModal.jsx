import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronRight, Clock, ExternalLink, Layers, X } from 'lucide-react';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll.js';
import { TestingCardIcon } from '@components/trayectoria/components/TestingIcons/TestingCardIcon.jsx';
import { TechIcon } from '@components/common/TechIcon/TechIcon.jsx';
import styles from './DetailModal.module.css';

const RARITY_CLASS = {
  gold: styles.rarityGold,
  purple: styles.rarityPurple,
  cyan: styles.rarityCyan,
  emerald: styles.rarityEmerald,
};

export function DetailModal({ item, categoryLabel = 'Detalle', simple = false, onClose }) {
  useLockBodyScroll(Boolean(item));

  useEffect(() => {
    if (!item) return undefined;

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    let previousContent = '';
    let touched = false;

    if (metaTheme && !metaTheme.dataset.detailModalTouch) {
      previousContent = metaTheme.content;
      metaTheme.dataset.detailModalTouch = '1';
      const topbarBg = getComputedStyle(document.documentElement)
        .getPropertyValue('--detail-modal-topbar-bg')
        .trim();
      if (topbarBg) {
        metaTheme.content = topbarBg;
      }
      touched = true;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);

      if (touched && metaTheme) {
        metaTheme.content = previousContent;
        delete metaTheme.dataset.detailModalTouch;
      }

      requestAnimationFrame(() => {
        void document.documentElement.offsetHeight;
      });
    };
  }, [item, onClose]);

  if (!item) return null;

  const rarityClass = RARITY_CLASS[item.rarity] || styles.rarityCyan;
  const isExternal = item.action_url?.startsWith('http');

  const modalContent = (
    <div
      data-modal-overlay=""
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={() => onClose?.()}
    >
      <div className={styles.modalCard} onClick={(event) => event.stopPropagation()}>
        {/* Barra superior oscura con emblema, categoría y botón cerrar */}
        <div className={styles.topBar}>
          <span className={styles.topEmblem} aria-hidden="true">
            <Layers size={14} strokeWidth={2.2} />
          </span>
          <span className={styles.topCategory}>{categoryLabel}</span>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={(event) => {
              event.stopPropagation();
              onClose?.();
            }}
            aria-label="Cerrar modal"
          >
            <X size={16} strokeWidth={2.4} aria-hidden="true" />
          </button>
        </div>

        {/* Header oscuro con gradiente por rareza (oculto en modo simple) */}
        {!simple && (
          <header className={`${styles.header} ${rarityClass}`}>
            <div className={styles.iconRing} aria-hidden="true">
              {item.icon_key ? (
                <TestingCardIcon iconKey={item.icon_key} size={42} />
              ) : (
                <TechIcon iconClass={item.icon_class} className={styles.iconGlyph} />
              )}
            </div>

            <div className={styles.headerMeta}>
              <h2 id="detail-modal-title" className={styles.title}>
                {item.title}
              </h2>
              {item.subtitle && <p className={styles.subtitle}>{item.subtitle}</p>}
              {item.date && (
                <span className={styles.datePill}>
                  <Clock size={12} aria-hidden="true" />
                  <span>{item.date}</span>
                </span>
              )}
            </div>
          </header>
        )}

        {/* Cuerpo claro */}
        <div className={styles.body}>
          {item.description && (
            <div className={styles.descriptionCard}>
              <p className={styles.descriptionText}>{item.description}</p>
            </div>
          )}

          {Array.isArray(item.technologies) && item.technologies.length > 0 && (
            <section className={styles.sectionBlock} aria-label="Tecnologías">
              <span className={styles.sectionLabel}>Tecnologías</span>
              <ul className={styles.techList}>
                {item.technologies.map((tech) => (
                  <li key={tech} className={styles.techChip}>
                    {tech}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {item.dropdown && (
            <section className={styles.sectionBlock} aria-label={item.dropdown.label}>
              <span className={styles.sectionLabel}>Más información</span>
              <details className={styles.dropdown}>
                <summary className={styles.dropdownSummary}>
                  <span>{item.dropdown.label}</span>
                  <ChevronRight size={16} className={styles.dropdownChevron} aria-hidden="true" />
                </summary>
                <div className={styles.dropdownContent}>
                  {Array.isArray(item.dropdown.items) && item.dropdown.items.length > 0 && (
                    <ul className={styles.dropdownList}>
                      {item.dropdown.items.map((detailLine) => (
                        <li key={detailLine}>{detailLine}</li>
                      ))}
                    </ul>
                  )}
                  {isExternal && (
                    <a
                      href={item.action_url}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.externalLink}
                    >
                      <span>Ver recurso externo</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </details>
            </section>
          )}
        </div>
      </div>

      <p className={styles.dismissHint} aria-hidden="true">
        Presiona fuera para cerrar
      </p>
    </div>
  );

  return createPortal(modalContent, document.body);
}
