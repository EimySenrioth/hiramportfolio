import reactIcon from '@/assets/icons/tech/react-original.svg';
import nestjsIcon from '@/assets/icons/tech/nestjs-original.svg';
import prismaIcon from '@/assets/icons/tech/prisma-original.svg';
import postgresqlIcon from '@/assets/icons/tech/postgresql-plain.svg';
import dockerIcon from '@/assets/icons/tech/docker-plain.svg';
import angularjsIcon from '@/assets/icons/tech/angularjs-plain.svg';
import nextjsIcon from '@/assets/icons/tech/nextjs-plain.svg';
import tauriIcon from '@/assets/icons/tech/tauri-plain.svg';
import typescriptIcon from '@/assets/icons/tech/typescript-plain.svg';
import javascriptIcon from '@/assets/icons/tech/javascript-plain.svg';
import css3Icon from '@/assets/icons/tech/css3-plain.svg';
import redisIcon from '@/assets/icons/tech/redis-plain.svg';
import pythonIcon from '@/assets/icons/tech/python-plain.svg';
import cloudflareIcon from '@/assets/icons/tech/cloudflare-plain.svg';
import awsIcon from '@/assets/icons/tech/amazonwebservices-plain-wordmark.svg';
import djangoIcon from '@/assets/icons/tech/django-plain.svg';
import gitIcon from '@/assets/icons/tech/git-plain.svg';
import styles from './TechIcon.module.css';

const ICON_MAP = {
  'devicon-react-original': reactIcon,
  'devicon-nestjs-original': nestjsIcon,
  'devicon-prisma-original': prismaIcon,
  'devicon-postgresql-plain': postgresqlIcon,
  'devicon-docker-plain': dockerIcon,
  'devicon-angularjs-plain': angularjsIcon,
  'devicon-nextjs-plain': nextjsIcon,
  'devicon-tauri-plain': tauriIcon,
  'devicon-typescript-plain': typescriptIcon,
  'devicon-javascript-plain': javascriptIcon,
  'devicon-css3-plain': css3Icon,
  'devicon-redis-plain': redisIcon,
  'devicon-python-plain': pythonIcon,
  'devicon-cloudflare-plain': cloudflareIcon,
  'devicon-amazonwebservices-plain-wordmark': awsIcon,
  'devicon-django-plain': djangoIcon,
  'devicon-git-plain': gitIcon,
};

export function TechIcon({ iconClass = '', className = '' }) {
  const tokens = iconClass.trim().split(/\s+/);
  const iconKey = tokens.find((token) => token.startsWith('devicon-'));
  const isColored = tokens.includes('colored');
  const src = iconKey ? ICON_MAP[iconKey] : null;

  if (!src) return null;

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      className={`${styles.icon} ${!isColored ? styles.monochrome : ''} ${className}`.trim()}
    />
  );
}
