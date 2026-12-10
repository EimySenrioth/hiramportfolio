import styles from './Navbar.module.css';

const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio', href: '#inicio' },
  { id: 'trayectoria', label: 'Trayectoria', href: '#trayectoria' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
  { id: 'acerca', label: 'Acerca de mí', href: '#acerca-de-mi' },
];

export function Navbar({ activeSection = 'inicio' }) {
  return (
    <header className={styles.header}>
      <div className={styles.innerGrid}>
        {/* Columna izquierda vacía: reservada para que la carta "Mi foto" suba por encima del header */}
        <div className={styles.leftHeaderSpacer} aria-hidden="true" />

        {/* Navegación que inicia exactamente después de la línea vertical del panel izquierdo */}
        <nav className={styles.nav} aria-label="Navegación principal del portafolio">
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`${styles.navLink} ${
                    activeSection === item.id ? styles.navLinkActive : ''
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
