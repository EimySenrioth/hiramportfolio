import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import styles from './Footer.module.css';

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Trayectoria', href: '#trayectoria' },
  { label: 'Contacto', href: '#contacto' },
  { label: 'Acerca de mí', href: '#acerca-de-mi' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer} aria-label="Pie de página">
      <div className={styles.topAccent} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.brandCol}>
          <span className={styles.brandName}>EimySenrioth</span>
          <span className={styles.brandRole}>Software Developer · Portafolio V1</span>
        </div>

        <nav className={styles.navLinks} aria-label="Navegación del pie de página">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.actionsCol}>
          <div className={styles.socialRow}>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className={styles.iconBtn}
              aria-label="GitHub"
            >
              <Github size={16} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className={styles.iconBtn}
              aria-label="LinkedIn"
            >
              <Linkedin size={16} aria-hidden="true" />
            </a>
            <a
              href="mailto:eimy.senrioth@example.dev"
              className={styles.iconBtn}
              aria-label="Correo electrónico"
            >
              <Mail size={16} aria-hidden="true" />
            </a>
          </div>

          <a href="#inicio" className={styles.topBtn} aria-label="Volver arriba">
            <ArrowUp size={14} aria-hidden="true" />
            <span>Arriba</span>
          </a>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p className={styles.copyright}>
          © {currentYear} EimySenrioth. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
