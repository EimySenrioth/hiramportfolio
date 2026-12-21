import { useEffect, useRef, useState } from 'react';
import { Code2 } from 'lucide-react';
import { TechIcon } from '@components/common/TechIcon/TechIcon.jsx';
import { MobileTechBar } from './MobileTechBar/MobileTechBar.jsx';
import styles from './TechSidebar.module.css';

export function TechSidebar({ technologies = [], activeId: controlledId, onSelect }) {
  const [internalId, setInternalId] = useState(technologies[0]?.technology_id || null);
  const listRef = useRef(null);
  const [scrollState, setScrollState] = useState({ canScroll: false, progress: 0 });

  const selectedId = controlledId ?? internalId;
  const activeId =
    technologies.some((t) => t.technology_id === selectedId)
      ? selectedId
      : technologies[0]?.technology_id || null;

  const handleSelect = (id) => {
    setInternalId(id);
    if (onSelect) onSelect(id);
  };

  useEffect(() => {
    const el = listRef.current;
    if (!el) return undefined;

    const updateScroll = () => {
      const maxScroll = el.scrollHeight - el.clientHeight;
      if (maxScroll <= 1) {
        setScrollState({ canScroll: false, progress: 0 });
      } else {
        setScrollState({
          canScroll: true,
          progress: Math.min(1, Math.max(0, el.scrollTop / maxScroll)),
        });
      }
    };

    updateScroll();
    el.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);

    return () => {
      el.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [technologies]);

  return (
    <aside className={styles.techSidebar} aria-label="Tecnologías del proyecto">
      <MobileTechBar technologies={technologies} activeId={activeId} onSelect={handleSelect} />

      <ul
        ref={listRef}
        className={styles.techList}
        role="tablist"
        aria-label="Tecnologías en escritorio"
      >
        {technologies.map((tech) => {
          const isSelected = tech.technology_id === activeId;
          return (
            <li key={tech.technology_id}>
              <button
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelect(tech.technology_id)}
                className={`${styles.techItem} ${isSelected ? styles.techItemSelected : ''}`}
              >
                <span className={styles.techIcon} aria-hidden="true">
                  {tech.icon_url ? (
                    <img src={tech.icon_url} alt="" width="20" height="20" />
                  ) : tech.icon_class ? (
                    <TechIcon iconClass={tech.icon_class} />
                  ) : (
                    <Code2 size={18} strokeWidth={2} />
                  )}
                </span>
                <span className={styles.techName}>{tech.name}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {scrollState.canScroll && (
        <div className={styles.scrollTrack} aria-hidden="true">
          <span
            className={styles.scrollThumbSquare}
            style={{ top: `calc(${scrollState.progress * 100}% - ${scrollState.progress * 12}px)` }}
          />
        </div>
      )}
    </aside>
  );
}
