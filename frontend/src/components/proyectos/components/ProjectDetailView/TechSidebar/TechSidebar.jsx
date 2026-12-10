import { useState } from 'react';
import { Code2 } from 'lucide-react';
import { MobileTechBar } from './MobileTechBar/MobileTechBar.jsx';
import styles from './TechSidebar.module.css';

export function TechSidebar({ technologies = [] }) {
  const [selectedId, setSelectedId] = useState(technologies[0]?.technology_id || null);

  const activeId =
    technologies.some((t) => t.technology_id === selectedId)
      ? selectedId
      : technologies[0]?.technology_id || null;

  return (
    <aside className={styles.techSidebar} aria-label="Tecnologías del proyecto">
      <MobileTechBar technologies={technologies} />

      <ul className={styles.techList} role="tablist" aria-label="Tecnologías en escritorio">
        {technologies.map((tech) => {
          const isSelected = tech.technology_id === activeId;
          return (
            <li key={tech.technology_id}>
              <button
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(tech.technology_id)}
                className={`${styles.techItem} ${isSelected ? styles.techItemSelected : ''}`}
              >
                <span className={styles.techIcon} aria-hidden="true">
                  {tech.icon_url ? (
                    <img src={tech.icon_url} alt="" width="20" height="20" />
                  ) : tech.icon_class ? (
                    <i className={tech.icon_class} />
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
    </aside>
  );
}
