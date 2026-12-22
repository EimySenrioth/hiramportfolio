import styles from './AcercaDividerBanner.module.css';

export function AcercaDividerBanner({
  imageUrl = '/IMG_20220317_210120307.webp',
  alt = 'Separador visual nocturno de Acerca de mí',
}) {
  return (
    <div className={styles.banner}>
      <picture style={{ display: 'contents' }}>
        <source media="(max-width: 640px)" srcSet="/banner-movil.webp" />
        <img src={imageUrl} alt={alt} className={styles.bannerImg} loading="lazy" />
      </picture>
      <div className={styles.bannerVignette} aria-hidden="true" />
    </div>
  );
}
