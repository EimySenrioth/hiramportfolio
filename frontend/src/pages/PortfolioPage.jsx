import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { MirrorBackground } from '@components/common/MirrorBackground/MirrorBackground.jsx';
import { Navbar } from '@components/common/Navbar/Navbar.jsx';
import { Footer } from '@components/common/Footer/Footer.jsx';
import { TrajectoryPolygon } from '@components/common/TrajectoryPolygon/TrajectoryPolygon.jsx';
import { Skeleton } from '@components/common/Skeleton/Skeleton.jsx';
import { InicioPanel } from '@components/inicio';
import { ProyectosPanel } from '@components/proyectos';
import { TrayectoriaSection } from '@components/trayectoria';
import { getPortfolioBootstrap } from '@services/portfolio.service.js';
import { aboutContent, contactContent } from '@content/index.js';
import styles from './PortfolioPage.module.css';

const ContactoSection = lazy(() =>
  import('@components/contacto').then((m) => ({ default: m.ContactoSection })),
);
const AcercaSection = lazy(() =>
  import('@components/acerca').then((m) => ({ default: m.AcercaSection })),
);

function DeferredSectionFallback() {
  return (
    <div style={{ padding: '48px 24px', maxWidth: '1100px', margin: '0 auto' }} aria-busy="true">
      <Skeleton width="100%" height="260px" radius="var(--skeleton-radius-lg)" />
    </div>
  );
}

export function PortfolioPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadBelowFold, setLoadBelowFold] = useState(false);
  const [homeData, setHomeData] = useState({ headerBlock: null, bioRows: [] });
  const [activeCv, setActiveCv] = useState(null);
  const [projects, setProjects] = useState([]);
  const [trajectoryData, setTrajectoryData] = useState({});
  const [contactData] = useState(contactContent);
  const [aboutData] = useState(aboutContent);
  const belowFoldSentinelRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    let mounted = true;

    getPortfolioBootstrap(controller.signal)
      .then((data) => {
        if (!mounted) return;
        setHomeData(data.homeData);
        setActiveCv(data.activeCv);
        setProjects(data.projects);
        setTrajectoryData(data.trajectoryData);
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          console.error('[PortfolioPage] Error cargando datos:', error);
        }
      })
      .finally(() => {
        if (mounted) {
          setIsLoading(false);
        }
      });

    return () => {
      mounted = false;
      controller.abort();
    };
  }, []);

  // Carga diferida de Contacto y Acerca de mí: al quedar libre el navegador o al acercarse con scroll
  useEffect(() => {
    if (loadBelowFold) return undefined;

    let idleId;
    let timeoutId;
    const triggerLoad = () => setLoadBelowFold(true);

    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(triggerLoad, { timeout: 1500 });
    } else {
      timeoutId = window.setTimeout(triggerLoad, 1200);
    }

    const sentinel = belowFoldSentinelRef.current;
    let observer;
    if (sentinel && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            triggerLoad();
            observer.disconnect();
          }
        },
        { rootMargin: '400px 0px' },
      );
      observer.observe(sentinel);
    }

    return () => {
      if (idleId !== undefined && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
      observer?.disconnect();
    };
  }, [loadBelowFold]);

  return (
    <div className={styles.pageRoot}>
      {/* Lienzo superior con Fondo Espejo cortado al ras del polígono de Trayectoria */}
      <div className={styles.mirrorStage}>
        <MirrorBackground />
        <Navbar activeSection="inicio" />

        <main className={styles.splitViewport}>
          <div className={styles.leftColumn}>
            <InicioPanel
              headerBlock={homeData.headerBlock}
              bioRows={homeData.bioRows}
              activeCv={activeCv}
              isLoading={isLoading}
            />
          </div>

          <div className={styles.rightColumn}>
            <ProyectosPanel projects={projects} isLoading={isLoading} />
          </div>
        </main>
      </div>

      {/* Polígono inclinado de Trayectoria */}
      <TrajectoryPolygon />

      {/* Sección Trayectoria reutilizando Fondo Espejo y PillNavBar */}
      <TrayectoriaSection trajectoryData={trajectoryData} isLoading={isLoading} />

      {/* Polígono inclinado de Contacto */}
      <div ref={belowFoldSentinelRef}>
        <TrajectoryPolygon id="contacto" title="Contacto" />
      </div>

      {/* Secciones diferidas: Contacto y Acerca de mí */}
      {loadBelowFold ? (
        <Suspense fallback={<DeferredSectionFallback />}>
          <ContactoSection contactData={contactData} />
          <AcercaSection aboutData={aboutData} />
        </Suspense>
      ) : (
        <DeferredSectionFallback />
      )}

      {/* Pie de página */}
      <Footer />
    </div>
  );
}
