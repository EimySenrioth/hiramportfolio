import { CircleDot } from 'lucide-react';
import styles from './AcercaCardList.module.css';

export function AcercaCardList({ sectionTag, items = [], activeItemId, onSelectItem }) {
  return (
    <div className={styles.listCol}>
      {sectionTag && (
        <div className={styles.tagHeader}>
          <span className={styles.tagBadge} aria-hidden="true">
            !!!
          </span>
          <span className={styles.tagText}>{sectionTag}</span>
        </div>
      )}

      <div className={styles.cardsStack}>
        {items.map((item) => {
          const isActive = item.id === activeItemId;
          return (
            <button
              key={item.id}
              type="button"
              className={`${styles.card} ${isActive ? styles.cardActive : ''}`}
              onClick={() => onSelectItem?.(item.id)}
              aria-pressed={isActive}
            >
              <span className={styles.leftBar} aria-hidden="true" />
              <div className={styles.cardBody}>
                <span className={styles.chapter}>{item.chapter}</span>
                <strong className={styles.title}>{item.title}</strong>
                <span className={styles.meta}>{item.meta}</span>
              </div>
              {isActive && (
                <span className={styles.activeMarker} aria-hidden="true">
                  <CircleDot size={20} strokeWidth={2.2} />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
