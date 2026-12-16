import { useState } from 'react';
import { MirrorBackground } from '@components/common/MirrorBackground/MirrorBackground.jsx';
import { PillNavBar } from '@components/common/PillNavBar/PillNavBar.jsx';
import { DetailModal } from '@components/common/DetailModal/DetailModal.jsx';
import { TRAYECTORIA_CATEGORIES } from './constants/trayectoriaCategories.js';
import { TrayectoriaBanner } from './components/TrayectoriaBanner/TrayectoriaBanner.jsx';
import { TrayectoriaCardGrid } from './components/TrayectoriaCardGrid/TrayectoriaCardGrid.jsx';
import { UnderConstructionState } from './components/UnderConstructionState/UnderConstructionState.jsx';
import styles from './TrayectoriaSection.module.css';

const UNDER_CONSTRUCTION_CATEGORIES = new Set([
  'gestion',
  'trayectoria',
  'certificados',
  'ia',
  'proyectos',
]);

export function TrayectoriaSection({ trajectoryData = {} }) {
  const [activeCategoryId, setActiveCategoryId] = useState(TRAYECTORIA_CATEGORIES[0].id);
  const [selectedItem, setSelectedItem] = useState(null);

  const activeCategory =
    TRAYECTORIA_CATEGORIES.find((cat) => cat.id === activeCategoryId) ||
    TRAYECTORIA_CATEGORIES[0];

  const activeItems = trajectoryData[activeCategory.id] || [];

  const navItems = TRAYECTORIA_CATEGORIES.map((cat) => {
    const IconComponent = cat.icon;
    return {
      id: cat.id,
      label: cat.label,
      renderIcon: () => <IconComponent size={20} strokeWidth={2} aria-hidden="true" />,
    };
  });

  const isUnderConstruction =
    UNDER_CONSTRUCTION_CATEGORIES.has(activeCategory.id) || activeItems.length === 0;

  return (
    <section className={styles.section} aria-label="Sección de trayectoria y certificaciones">
      <MirrorBackground />

      <div className={styles.inner}>
        <div className={styles.mainContent}>
          <TrayectoriaBanner
            text="De click en los iconos para mas informacion"
            activeCategoryLabel={activeCategory.label}
          />

          <div className={styles.mobileBarSlot}>
            <PillNavBar
              items={navItems}
              activeId={activeCategory.id}
              onSelect={setActiveCategoryId}
              orientation="horizontal"
              ariaLabel="Categorías de trayectoria"
              startLabel="YO"
              endLabel="TU"
              squareStart
            />
          </div>

          {isUnderConstruction ? (
            <UnderConstructionState text="Trabajando en ello" />
          ) : (
            <TrayectoriaCardGrid
              items={activeItems}
              ctaText={activeCategory.ctaText}
              categoryKey={activeCategory.id}
              onSelectItem={setSelectedItem}
            />
          )}
        </div>

        <aside className={styles.desktopBarSlot} aria-label="Navegación lateral de trayectoria">
          <PillNavBar
            items={navItems}
            activeId={activeCategory.id}
            onSelect={setActiveCategoryId}
            orientation="vertical"
            ariaLabel="Categorías de trayectoria"
            startLabel="YO"
            endLabel="TU"
            squareStart
          />
        </aside>
      </div>

      <DetailModal
        item={selectedItem}
        categoryLabel={activeCategory.label}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  );
}
