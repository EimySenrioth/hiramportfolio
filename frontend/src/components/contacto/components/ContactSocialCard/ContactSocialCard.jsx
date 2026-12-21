import { ExternalLink, Github, Linkedin, Mail, Pin, Sparkles } from 'lucide-react';
import { SOCIAL_LINKS } from '../../constants/social.js';
import styles from './ContactSocialCard.module.css';

const CHANNEL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
};

export function ContactSocialCard({ contactData }) {
  if (!contactData) return null;

  const {
    eyebrow = 'Contacto',
    bannerTitle = 'Conectemos',
    bannerSubtitle = 'Disponible para proyectos y colaboraciones',
    avatarUrl = '/avatar.webp',
    speechText,
    footerNote,
    channels = [],
  } = contactData;

  return (
    <div className={styles.cardStack}>
      <div className={styles.backLayer} aria-hidden="true" />

      <div className={styles.frontCard}>
        <div className={styles.eyebrowRow}>
          <span className={styles.eyebrow}>{eyebrow}</span>
        </div>

        <div className={styles.headerBanner}>
          <div className={styles.bannerTop}>
            <span className={styles.bannerKicker}>Canales directos</span>
            <Sparkles size={18} className={styles.sparkleIcon} aria-hidden="true" />
          </div>
          <h3 className={styles.bannerTitle}>{bannerTitle}</h3>
          <p className={styles.bannerSubPill}>
            <span>{bannerSubtitle}</span>
            <span className={styles.pinBadge} aria-hidden="true">
              <Pin size={13} strokeWidth={2.5} />
            </span>
          </p>
        </div>

        {speechText && (
          <div className={styles.avatarSpeechRow}>
            <div className={styles.avatarRing}>
              <img
                src={avatarUrl}
                alt="Avatar de contacto"
                className={styles.avatarImg}
              />
            </div>
            <div className={styles.speechBubble}>
              <p className={styles.speechText}>{speechText}</p>
            </div>
          </div>
        )}

        <ul className={styles.channelList}>
          {channels.map((channel) => {
            const IconComp = CHANNEL_ICONS[channel.iconType] || Mail;
            const resolvedUrl = SOCIAL_LINKS[channel.id] || channel.url;
            const isExternal = resolvedUrl?.startsWith('http');

            return (
              <li key={channel.id}>
                <a
                  href={resolvedUrl}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                  className={styles.actionBtn}
                >
                  <span
                    className={styles.iconBadge}
                    style={{ backgroundColor: channel.badgeBg, color: channel.badgeColor }}
                    aria-hidden="true"
                  >
                    <IconComp size={22} strokeWidth={2} />
                  </span>
                  <span className={styles.btnLabel}>{channel.label}</span>
                  {isExternal && <ExternalLink size={14} className={styles.btnExternal} aria-hidden="true" />}
                </a>
              </li>
            );
          })}
        </ul>

        {footerNote && <p className={styles.footerNote}>{footerNote}</p>}
      </div>
    </div>
  );
}
