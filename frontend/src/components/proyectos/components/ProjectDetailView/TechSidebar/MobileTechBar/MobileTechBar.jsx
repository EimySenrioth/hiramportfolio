import { useState } from 'react';
import { Code2 } from 'lucide-react';
import { PillNavBar } from '@components/common/PillNavBar/PillNavBar.jsx';
import styles from './MobileTechBar.module.css';

export function MobileTechBar({ technologies = [] }) {
  const [selectedId, setSelectedId] = useState(technologies[0]?.technology_id || null);

  if (!technologies.length) return null;

  const activeTech =
    technologies.find((t) => t.technology_id === selectedId) || technologies[0];

  const barItems = technologies.map((tech) => ({
    id: tech.technology_id,
    label: tech.name,
    renderIcon: () =>
      tech.icon_url ? (
        <img src={tech.icon_url} alt="" width="20" height="20" />
      ) : tech.icon_class ? (
        <i className={tech.icon_class} aria-hidden="true" />
      ) : (
        <Code2 size={18} strokeWidth={2} aria-hidden="true" />
      ),
  }));

  return (
    <div className={styles.wrapper} aria-label="Selector móvil de tecnologías">
      <PillNavBar
        items={barItems}
        activeId={activeTech?.technology_id}
        onSelect={setSelectedId}
        orientation="horizontal"
        ariaLabel="Tecnologías del proyecto"
      />
      {activeTech && <span className={styles.activeLabel}>{activeTech.name}</span>}
    </div>
  );
}
