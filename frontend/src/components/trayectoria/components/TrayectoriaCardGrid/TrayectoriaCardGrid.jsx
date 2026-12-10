import { TrayectoriaCard } from '../TrayectoriaCard/TrayectoriaCard.jsx';
import styles from './TrayectoriaCardGrid.module.css';

export function TrayectoriaCardGrid({ items = [], ctaText, categoryKey, onSelectItem }) {
  return (
    <div key={categoryKey} className={styles.grid}>
      {items.map((item) => (
        <TrayectoriaCard
          key={item.id}
          item={item}
          ctaText={ctaText}
          onSelect={onSelectItem}
        />
      ))}
    </div>
  );
}
