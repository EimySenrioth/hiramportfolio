import { useState } from 'react';
import { Code2 } from 'lucide-react';
import { PillNavBar } from '@components/common/PillNavBar/PillNavBar.jsx';
import { TechIcon } from '@components/common/TechIcon/TechIcon.jsx';
import styles from './MobileTechBar.module.css';

export function MobileTechBar({ technologies = [], activeId: controlledId, onSelect }) {
  const [internalId, setInternalId] = useState(technologies[0]?.technology_id || null);

  if (!technologies.length) return null;

  const selectedId = controlledId ?? internalId;
  const activeTech =
    technologies.find((t) => t.technology_id === selectedId) || technologies[0];

  const handleSelect = (id) => {
    setInternalId(id);
    if (onSelect) onSelect(id);
  };

  const isScrollable = technologies.length > 5;

  const barItems = technologies.map((tech) => ({
    id: tech.technology_id,
    label: tech.name,
    renderIcon: () =>
      tech.icon_url ? (
        <img src={tech.icon_url} alt="" width="20" height="20" />
      ) : tech.icon_class ? (
        <TechIcon iconClass={tech.icon_class} />
      ) : (
        <Code2 size={18} strokeWidth={2} aria-hidden="true" />
      ),
  }));

  return (
    <div className={styles.wrapper} aria-label="Selector móvil de tecnologías">
      <div
        className={`${styles.scrollContainer} ${isScrollable ? styles.scrollContainerScrollable : ''}`}
      >
        <PillNavBar
          items={barItems}
          activeId={activeTech?.technology_id}
          onSelect={handleSelect}
          orientation="horizontal"
          ariaLabel="Tecnologías del proyecto"
        />
      </div>
      {activeTech && <span className={styles.activeLabel}>{activeTech.name}</span>}
    </div>
  );
}
