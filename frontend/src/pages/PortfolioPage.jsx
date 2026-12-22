import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { MirrorBackground } from '@components/common/MirrorBackground/MirrorBackground.jsx';
import { Navbar } from '@components/common/Navbar/Navbar.jsx';
import { Footer } from '@components/common/Footer/Footer.jsx';
import { TrajectoryPolygon } from '@components/common/TrajectoryPolygon/TrajectoryPolygon.jsx';
import { Skeleton } from '@components/common/Skeleton/Skeleton.jsx';
import { InicioPanel } from '@components/inicio';
import { ProyectosPanel } from '@components/proyectos';
import { getPortfolioBootstrap } from '@services/portfolio.service.js';
import styles from './PortfolioPage.module.css';

const TrayectoriaSection = lazy(() =>
  import('@components/trayectoria').then((m) => ({ default: m.TrayectoriaSection })),
);
const ContactoSection = lazy(() =>
  import('@components/contacto').then((m) => ({ default: m.ContactoSection })),
);
const AcercaSection = lazy(() =>
  import('@components/acerca').then((m) => ({ default: m.AcercaSection })),
);

function DeferredSectionFallback({ minHeight = '320px' }) {
  return (
    <div
      style={{
        padding: '48px 24px',
        maxWidth: '1100px',
        margin: '0 auto',
        minHeight,
      }}
      aria-busy="true"
    >
      <Skeleton width="100%" height="260px" radius="var(--skeleton-radius-lg)" />
    </div>
  );
}

export function PortfolioPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadTrayectoria, setLoadTrayectoria] = useState(false);
  const [loadBelowFold, setLoadBelowFold] = useState(false);
  const [pendingAnchorId, setPendingAnchorId] = useState(null);
  const [homeData, setHomeData] = useState({ headerBlock: null, bioRows: [] });
  const [activeCv, setActiveCv] = useState(null);
  const [projects, setProjects] = useState([]);
  const [trajectoryData, setTrajectoryData] = useState({});
  const trayectoriaSentinelRef = useRef(null);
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

  // Carga diferida de Trayectoria por proximidad de scroll
  useEffect(() => {
    if (loadTrayectoria) return undefined;
    const sentinel = trayectoriaSentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === 'undefined') {
      setLoadTrayectoria(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setLoadTrayectoria(true);
          observer.disconnect();
        }
      },
      { rootMargin: '500px 0px' },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [loadTrayectoria]);

  // Carga diferida de Contacto y Acerca de mí por proximidad de scroll
  useEffect(() => {
    if (loadBelowFold) return undefined;
    const sentinel = belowFoldSentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === 'undefined') {
      setLoadTrayectoria(true);
      setLoadBelowFold(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setLoadTrayectoria(true);
          setLoadBelowFold(true);
          observer.disconnect();
        }
      },
      { rootMargin: '500px 0px' },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [loadBelowFold]);

  // Navegación por anclas (#trayectoria, #contacto, #acerca-de-mi): carga secciones previas y re-hace scroll
  useEffect(() => {
    const handleHashNavigation = (rawHash) => {
      const id = (rawHash || '').replace(/^#/, '');
      if (!id) return;
      if (id === 'trayectoria') {
        setLoadTrayectoria(true);
        setPendingAnchorId(id);
      } else if (id === 'contacto' || id === 'acerca-de-mi') {
        setLoadTrayectoria(true);
        setLoadBelowFold(true);
        setPendingAnchorId(id);
      }
    };

    if (window.location.hash) {
      handleHashNavigation(window.location.hash);
    }

    const onHashChange = () => handleHashNavigation(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!pendingAnchorId) return undefined;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(pendingAnchorId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setPendingAnchorId(null);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [pendingAnchorId, loadTrayectoria, loadBelowFold]);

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

      {/* Polígono inclinado de Trayectoria (ancla #trayectoria siempre presente) */}
      <div ref={trayectoriaSentinelRef}>
        <TrajectoryPolygon />
      </div>

      {/* Sección diferida: Trayectoria */}
      {loadTrayectoria ? (
        <Suspense fallback={<DeferredSectionFallback minHeight="520px" />}>
          <TrayectoriaSection trajectoryData={trajectoryData} isLoading={isLoading} />
        </Suspense>
      ) : (
        <DeferredSectionFallback minHeight="520px" />
      )}

      {/* Polígono inclinado de Contacto (ancla #contacto siempre presente) */}
      <div ref={belowFoldSentinelRef}>
        <TrajectoryPolygon id="contacto" title="Contacto" />
      </div>

      {/* Secciones diferidas: Contacto y Acerca de mí */}
      {loadBelowFold ? (
        <Suspense fallback={<DeferredSectionFallback minHeight="680px" />}>
          <ContactoSection />
          <div id="acerca-de-mi">
            <AcercaSection />
          </div>
        </Suspense>
      ) : (
        <>
          <DeferredSectionFallback minHeight="520px" />
          <div id="acerca-de-mi" style={{ minHeight: '480px' }} />
        </>
      )}

      {/* Pie de página */}
      <Footer />
    </div>
  );
}
