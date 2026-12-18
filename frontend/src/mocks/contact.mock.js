import { SOCIAL_LINKS } from '@components/contacto/constants/social.js';

/**
 * MOD-005: Contacto (Canales directos + configuración del formulario)
 */
export const contactMock = {
  eyebrow: 'Contacto',
  bannerTitle: 'Conectemos',
  bannerSubtitle: 'Disponible para proyectos y colaboraciones',
  avatarUrl: '/avatar.png',
  speechText: 'Escríbeme por cualquiera de estos canales o envíame un mensaje directo.',
  footerNote: 'Tiempo de respuesta habitual: menos de 24 horas',
  channels: [
    {
      id: 'github',
      label: 'Ver GitHub',
      url: SOCIAL_LINKS.github,
      iconType: 'github',
      badgeBg: '#1b1f24',
      badgeColor: '#ffffff',
    },
    {
      id: 'linkedin',
      label: 'Conectar en LinkedIn',
      url: SOCIAL_LINKS.linkedin,
      iconType: 'linkedin',
      badgeBg: '#0a66c2',
      badgeColor: '#ffffff',
    },
    {
      id: 'email',
      label: 'Enviar correo directo',
      url: 'mailto:eimy.senrioth@example.dev',
      iconType: 'mail',
      badgeBg: '#5865f2',
      badgeColor: '#ffffff',
    },
  ],
  subjects: [
    'Proyecto freelance',
    'Oportunidad laboral',
    'Colaboración técnica',
    'Consulta general',
  ],
};
