import { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, Pin, Sparkles } from 'lucide-react';
import { SOCIAL_LINKS } from '../../constants/social.js';
import styles from './ContactSocialCard.module.css';

const CHANNEL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
};

export function ContactSocialCard({ contactData }) {
  const [copiedId, setCopiedId] = useState(null);

  if (!contactData) return null;

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
  };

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
                width={102}
                height={102}
                loading="lazy"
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
            const copyValue =
              channel.copyText ||
              (channel.id === 'email' ? resolvedUrl?.replace(/^mailto:/, '') : null);
            const isCopied = copiedId === channel.id;

            if (copyValue) {
              return (
                <li key={channel.id}>
                  <button
                    type="button"
                    onClick={() => handleCopy(channel.id, copyValue)}
                    className={styles.actionBtn}
                    title={`Copiar ${copyValue}`}
                  >
                    <span
                      className={styles.iconBadge}
                      style={{ backgroundColor: channel.badgeBg, color: channel.badgeColor }}
                      aria-hidden="true"
                    >
                      {isCopied ? <Check size={22} strokeWidth={2.5} /> : <IconComp size={22} strokeWidth={2} />}
                    </span>
                    <span className={styles.btnLabel}>
                      {isCopied ? '¡Correo copiado!' : channel.label}
                    </span>
                    {isCopied ? (
                      <Check size={14} className={styles.btnExternal} aria-hidden="true" />
                    ) : (
                      <Copy size={14} className={styles.btnExternal} aria-hidden="true" />
                    )}
                  </button>
                </li>
              );
            }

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
