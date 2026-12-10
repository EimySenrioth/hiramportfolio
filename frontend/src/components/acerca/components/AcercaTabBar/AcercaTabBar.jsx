import { Gamepad2, PawPrint, User } from 'lucide-react';
import styles from './AcercaTabBar.module.css';

const TAB_ICONS = {
  mascotas: PawPrint,
  'quien-soy': User,
  pasatiempos: Gamepad2,
};

export function AcercaTabBar({ tabs = [], activeTabId, onSelectTab }) {
  const activeIndex = tabs.findIndex((tab) => tab.id === activeTabId);

  const handleStep = (delta) => {
    if (!tabs.length) return;
    const current = activeIndex >= 0 ? activeIndex : 0;
    const nextIndex = (current + delta + tabs.length) % tabs.length;
    onSelectTab?.(tabs[nextIndex].id);
  };

  return (
    <div className={styles.barWrap}>
      <div className={styles.barInner}>
        <button
          type="button"
          className={styles.keycapBtn}
          onClick={() => handleStep(-1)}
          aria-label="Pestaña anterior"
          title="Anterior"
        >
          YO
        </button>

        <div className={styles.tabBar} role="tablist" aria-label="Secciones de Acerca de mí">
          {tabs.map((tab, index) => {
            const isActive = tab.id === activeTabId;
            const IconComp = TAB_ICONS[tab.id] || User;

            return (
              <div key={tab.id} className={styles.tabSlot}>
                {index > 0 && !isActive && tabs[index - 1]?.id !== activeTabId && (
                  <span className={styles.divider} aria-hidden="true" />
                )}

                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.tabBtn} ${isActive ? styles.tabBtnActive : ''}`}
                  onClick={() => onSelectTab?.(tab.id)}
                >
                  {isActive ? (
                    <span className={styles.activeCircleBadge} aria-hidden="true">
                      <IconComp size={18} strokeWidth={2.4} />
                    </span>
                  ) : (
                    <span className={styles.triangleBadge} aria-hidden="true">
                      <IconComp size={14} strokeWidth={2.4} className={styles.triangleIcon} />
                    </span>
                  )}
                  <span className={styles.tabLabel}>{tab.label}</span>
                </button>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          className={styles.keycapBtn}
          onClick={() => handleStep(1)}
          aria-label="Siguiente pestaña"
          title="Siguiente"
        >
          TU
        </button>
      </div>
    </div>
  );
}
