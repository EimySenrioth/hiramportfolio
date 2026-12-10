import styles from './TripleChevronButton.module.css';

export function TripleChevronButton({ direction = 'next', onClick, label }) {
  const isPrev = direction === 'prev';

  return (
    <button
      type="button"
      className={styles.chevronBtn}
      onClick={onClick}
      aria-label={label || (isPrev ? 'Página anterior de proyectos' : 'Siguiente página de proyectos')}
    >
      <svg
        className={`${styles.svg} ${isPrev ? styles.prev : ''}`}
        viewBox="0 0 42 32"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 5L15 16L4 27M15 5L26 16L15 27M26 5L37 16L26 27"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
