import { Clock, ExternalLink } from 'lucide-react';
import styles from './TrayectoriaCard.module.css';

const RARITY_CLASS = {
  gold: styles.rarityGold,
  purple: styles.rarityPurple,
  cyan: styles.rarityCyan,
  emerald: styles.rarityEmerald,
};

export function TrayectoriaCard({ item, ctaText, onSelect }) {
  const rarityClass = RARITY_CLASS[item.rarity] || styles.rarityCyan;
  const isExternal = item.action_url?.startsWith('http');

  return (
    <article className={styles.card}>
      <button
        type="button"
        className={`${styles.cardBody} ${rarityClass}`}
        onClick={() => onSelect?.(item)}
        aria-label={`Ver detalles de ${item.title}`}
      >
        <div className={styles.dateRow}>
          <Clock size={14} aria-hidden="true" />
          <span>{item.date}</span>
        </div>

        <div className={styles.iconStage} aria-hidden="true">
          <i className={`${item.icon_class} ${styles.iconGlyph}`} />
        </div>

        <div className={styles.metaBlock}>
          <span className={styles.subtitle}>{item.subtitle}</span>
          <h3 className={styles.title}>{item.title}</h3>
        </div>
      </button>

      <a
        href={item.action_url || '#'}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noreferrer' : undefined}
        className={styles.footerCta}
      >
        <span>{ctaText}</span>
        {isExternal && <ExternalLink size={13} aria-hidden="true" />}
      </a>
    </article>
  );
}
