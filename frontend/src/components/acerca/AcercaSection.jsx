import { useEffect, useState } from 'react';
import { MirrorBackground } from '@components/common/MirrorBackground/MirrorBackground.jsx';
import { AcercaCardList } from './components/AcercaCardList/AcercaCardList.jsx';
import { AcercaDetailPanel } from './components/AcercaDetailPanel/AcercaDetailPanel.jsx';
import { AcercaDividerBanner } from './components/AcercaDividerBanner/AcercaDividerBanner.jsx';
import { AcercaSideColumn } from './components/AcercaSideColumn/AcercaSideColumn.jsx';
import { AcercaTabBar } from './components/AcercaTabBar/AcercaTabBar.jsx';
import { MobileAcercaOverlay } from './components/MobileAcercaOverlay/MobileAcercaOverlay.jsx';
import { aboutMock } from '@content/about.content.js';
import styles from './AcercaSection.module.css';

const MOBILE_OVERLAY_QUERY = '(max-width: 860px)';

export function AcercaSection({ aboutData = aboutMock }) {
  const tabs = aboutData?.tabs || [];
  const [selectedTabId, setSelectedTabId] = useState(null);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [isMobileModalOpen, setIsMobileModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia(MOBILE_OVERLAY_QUERY).matches
      : false,
  );

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia(MOBILE_OVERLAY_QUERY);
    const onChange = (event) => {
      setIsMobile(event.matches);
      if (!event.matches) setIsMobileModalOpen(false);
    };
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const activeTab =
    tabs.find((tab) => tab.id === selectedTabId) || tabs[0] || null;

  const activeItems = activeTab?.items || [];
  const activeItem =
    activeItems.find((item) => item.id === selectedItemId) || activeItems[0] || null;

  const handleSelectTab = (tabId) => {
    setSelectedTabId(tabId);
    setSelectedItemId(null);
    setIsMobileModalOpen(false);
  };

  const handleSelectItem = (itemId) => {
    setSelectedItemId(itemId);
    if (isMobile) {
      setIsMobileModalOpen(true);
    }
  };

  return (
    <section
      id="acerca-de-mi"
      className={styles.section}
      aria-labelledby="acerca-de-mi-heading"
    >
      <MirrorBackground />

      {/* Foto separadora recortada en la parte superior */}
      <AcercaDividerBanner
        imageUrl={aboutData?.bannerImageUrl}
        alt={aboutData?.bannerAlt}
      />

      {/* Barra de navegación cuadrada con amarillo centrada justo debajo de la foto */}
      <AcercaTabBar
        tabs={tabs}
        activeTabId={activeTab?.id}
        onSelectTab={handleSelectTab}
      />

      {/* Contenido: columna inclinada "Acerca de mi" + 1ra columna de tarjetas + 2da columna más grande */}
      <div className={styles.contentGrid}>
        <AcercaSideColumn title={aboutData?.sideTitle || 'Acerca de mi'} />

        <div className={styles.columnsWrap}>
          <AcercaCardList
            sectionTag={activeTab?.sectionTag}
            items={activeItems}
            activeItemId={activeItem?.id}
            onSelectItem={handleSelectItem}
          />

          {!isMobile && <AcercaDetailPanel item={activeItem} />}
        </div>
      </div>

      {isMobile && isMobileModalOpen && (
        <MobileAcercaOverlay
          item={activeItem}
          onClose={() => setIsMobileModalOpen(false)}
        />
      )}
    </section>
  );
}
