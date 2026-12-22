import { useState } from 'react';
import { ArrowUp, Check, Github, Linkedin, Mail } from 'lucide-react';
import styles from './Footer.module.css';

const CONTACT_EMAIL = 'itanlopez406@gmail.com';

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Trayectoria', href: '#trayectoria' },
  { label: 'Contacto', href: '#contacto' },
  { label: 'Acerca de mí', href: '#acerca-de-mi' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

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
              href="https://github.com/EimySenrioth"
              target="_blank"
              rel="noreferrer"
              className={styles.iconBtn}
              aria-label="GitHub"
            >
              <Github size={16} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/hiram-gabriel-alonso-marquez-a07989253"
              target="_blank"
              rel="noreferrer"
              className={styles.iconBtn}
              aria-label="LinkedIn"
            >
              <Linkedin size={16} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className={styles.iconBtn}
              aria-label={emailCopied ? 'Correo copiado' : `Copiar correo ${CONTACT_EMAIL}`}
              title={emailCopied ? '¡Correo copiado!' : `Copiar ${CONTACT_EMAIL}`}
            >
              {emailCopied ? <Check size={16} aria-hidden="true" /> : <Mail size={16} aria-hidden="true" />}
            </button>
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
