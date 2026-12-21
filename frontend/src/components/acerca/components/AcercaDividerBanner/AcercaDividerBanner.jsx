import styles from './AcercaDividerBanner.module.css';

export function AcercaDividerBanner({
  imageUrl = '/IMG_20220317_210120307.webp',
  alt = 'Separador visual nocturno de Acerca de mí',
}) {
  return (
    <div className={styles.banner}>
      <img src={imageUrl} alt={alt} className={styles.bannerImg} loading="lazy" />
      <div className={styles.bannerVignette} aria-hidden="true" />
    </div>
  );
}
