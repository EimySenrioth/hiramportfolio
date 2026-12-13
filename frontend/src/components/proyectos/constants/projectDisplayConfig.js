export const PROJECT_SLUG_ICON_MAP = {
  hiramportfolio: 'globe',
  gestoranexo_n9: 'workflow',
  auntentificador_biometria: 'fingerprint',
  ollamachatbot: 'bot',
};

export const PROJECT_SLUG_SHORT_TITLE_MAP = {
  auntentificador_biometria: 'SelloBio',
};

export const TECH_SLUG_ICON_MAP = {
  'react-css': 'devicon-react-original colored',
  'react-tailwind-css': 'devicon-react-original colored',
  nestjs: 'devicon-nestjs-original colored',
  'prisma-orm': 'devicon-prisma-original colored',
  postgresql: 'devicon-postgresql-plain colored',
  docker: 'devicon-docker-plain colored',
  angular: 'devicon-angularjs-plain colored',
  'next-js': 'devicon-nextjs-plain',
  'tauri-v2': 'devicon-tauri-plain colored',
  'lenguaje-de-programacion': 'devicon-typescript-plain colored',
};

export const UPCOMING_PROJECTS = Array.from({ length: 8 }, (_, index) => ({
  project_id: `upcoming-${index + 1}`,
  id: `upcoming-${index + 1}`,
  slug: `proximamente-${index + 1}`,
  icon_key: 'sparkles',
  title: 'Próximamente',
  short_title: 'Próximamente',
  is_placeholder: true,
}));
