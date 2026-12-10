import styles from './PillNavBar.module.css';

/**
 * Barra cápsula oscura reutilizable con delineado negro, puntos o etiquetas en los extremos
 * y círculo blanco en el elemento seleccionado (soporta horizontal y vertical).
 */
export function PillNavBar({
  items = [],
  activeId,
  onSelect,
  orientation = 'horizontal',
  ariaLabel = 'Barra de navegación',
  className = '',
  startLabel = null,
  endLabel = null,
  squareStart = false,
}) {
  const isVertical = orientation === 'vertical';

  return (
    <div
      className={`${styles.bar} ${isVertical ? styles.vertical : styles.horizontal} ${
        squareStart ? styles.squareStart : ''
      } ${className}`}
      role="tablist"
      aria-orientation={orientation}
      aria-label={ariaLabel}
    >
      {startLabel ? (
        <span className={styles.endLabel} aria-hidden="true">
          {startLabel}
        </span>
      ) : (
        <span
          className={`${styles.gripDots} ${isVertical ? styles.gripDotsVertical : ''}`}
          aria-hidden="true"
        />
      )}

      <div className={`${styles.items} ${isVertical ? styles.itemsVertical : ''}`}>
        {items.map((item) => {
          const isSelected = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-label={item.label}
              title={item.label}
              onClick={() => onSelect?.(item.id)}
              className={`${styles.iconBtn} ${isSelected ? styles.iconBtnActive : ''}`}
            >
              {item.renderIcon()}
            </button>
          );
        })}
      </div>

      {endLabel ? (
        <span className={styles.endLabel} aria-hidden="true">
          {endLabel}
        </span>
      ) : (
        <span
          className={`${styles.gripDots} ${isVertical ? styles.gripDotsVertical : ''}`}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
