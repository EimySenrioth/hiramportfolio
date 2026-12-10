import { useEffect, useState } from 'react';
import { MirrorBackground } from '@components/common/MirrorBackground/MirrorBackground.jsx';
import { Navbar } from '@components/common/Navbar/Navbar.jsx';
import { Footer } from '@components/common/Footer/Footer.jsx';
import { TrajectoryPolygon } from '@components/common/TrajectoryPolygon/TrajectoryPolygon.jsx';
import { InicioPanel } from '@components/inicio';
import { ProyectosPanel } from '@components/proyectos';
import { TrayectoriaSection } from '@components/trayectoria';
import { ContactoSection } from '@components/contacto';
import { AcercaSection } from '@components/acerca';
import {
  getAboutContent,
  getActiveCv,
  getContactContent,
  getHomeEditorialContent,
  getProjects,
  getTrajectoryData,
} from '@services/portfolio.service.js';
import styles from './PortfolioPage.module.css';

export function PortfolioPage() {
  const [homeData, setHomeData] = useState({ headerBlock: null, bioRows: [] });
  const [activeCv, setActiveCv] = useState(null);
  const [projects, setProjects] = useState([]);
  const [trajectoryData, setTrajectoryData] = useState({});
  const [contactData, setContactData] = useState(null);
  const [aboutData, setAboutData] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    let mounted = true;

    Promise.all([
      getHomeEditorialContent(controller.signal),
      getActiveCv(controller.signal),
      getProjects(),
      getTrajectoryData(),
      getContactContent(),
      getAboutContent(),
    ])
      .then(([editorial, cv, projectList, trajectory, contact, about]) => {
        if (!mounted) return;
        setHomeData(editorial);
        setActiveCv(cv);
        setProjects(projectList);
        setTrajectoryData(trajectory);
        setContactData(contact);
        setAboutData(about);
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          console.error('[PortfolioPage] Error cargando datos:', error);
        }
      });

    return () => {
      mounted = false;
      controller.abort();
    };
  }, []);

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
            />
          </div>

          <div className={styles.rightColumn}>
            <ProyectosPanel projects={projects} />
          </div>
        </main>
      </div>

      {/* Polígono inclinado de Trayectoria */}
      <TrajectoryPolygon />

      {/* Sección Trayectoria reutilizando Fondo Espejo y PillNavBar */}
      <TrayectoriaSection trajectoryData={trajectoryData} />

      {/* Polígono inclinado de Contacto */}
      <TrajectoryPolygon id="contacto" title="Contacto" />

      {/* Sección Contacto reutilizando Fondo Espejo y tokens de contacto */}
      <ContactoSection contactData={contactData} />

      {/* Sección Acerca de mí con separador fotográfico, tabs cuadrados y 2 columnas */}
      <AcercaSection aboutData={aboutData} />

      {/* Pie de página */}
      <Footer />
    </div>
  );
}
