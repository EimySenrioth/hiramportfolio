import { Clock, ExternalLink, Lock } from 'lucide-react';
import { TestingCardIcon } from '../TestingIcons/TestingCardIcon.jsx';
import { TechIcon } from '@components/common/TechIcon/TechIcon.jsx';
import styles from './TrayectoriaCard.module.css';

const RARITY_CLASS = {
  gold: styles.rarityGold,
  purple: styles.rarityPurple,
  cyan: styles.rarityCyan,
  emerald: styles.rarityEmerald,
};

export function TrayectoriaCard({ item, ctaText, onSelect }) {
  const rarityClass = RARITY_CLASS[item.rarity] || styles.rarityCyan;
  const isPrivate = Boolean(item.is_private) || !item.action_url;
  const isExternal = !isPrivate && item.action_url?.startsWith('http');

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
          {item.icon_key ? (
            <TestingCardIcon iconKey={item.icon_key} size={62} className={styles.customSvgIcon} />
          ) : (
            <TechIcon iconClass={item.icon_class} className={styles.iconGlyph} />
          )}
        </div>

        <div className={styles.metaBlock}>
          <span className={styles.subtitle}>{item.subtitle}</span>
          <h3 className={styles.title}>{item.title}</h3>
        </div>
      </button>

      {isPrivate ? (
        <span className={`${styles.footerCta} ${styles.footerCtaPrivate}`}>
          <Lock size={13} aria-hidden="true" />
          <span>Privado</span>
        </span>
      ) : (
        <a
          href={item.action_url}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noreferrer' : undefined}
          className={styles.footerCta}
        >
          <span>{ctaText}</span>
          {isExternal && <ExternalLink size={13} aria-hidden="true" />}
        </a>
      )}
    </article>
  );
}
