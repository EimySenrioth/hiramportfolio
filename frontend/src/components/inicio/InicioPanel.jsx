import { useState } from 'react';
import { Skeleton } from '@components/common/Skeleton/Skeleton.jsx';
import { ProfilePortrait } from './components/ProfilePortrait/ProfilePortrait.jsx';
import { ProfileBioHeader } from './components/ProfileBioHeader/ProfileBioHeader.jsx';
import { ProfileBioStack } from './components/ProfileBioStack/ProfileBioStack.jsx';
import { registerCvDownload } from '@services/portfolio.service.js';
import styles from './InicioPanel.module.css';

export function InicioPanel({ headerBlock, bioRows, activeCv, isLoading = false }) {
  const [downloaded, setDownloaded] = useState(false);

  const handleCvDownload = async () => {
    if (!activeCv?.cv_id) return;

    const result = await registerCvDownload(activeCv.cv_id, 'inicio_bio1');
    setDownloaded(true);

    if (result?.downloadUrl) {
      const link = document.createElement('a');
      link.href = result.downloadUrl;
      link.download = result.fileName || activeCv.file_name || 'CV.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
    }
  };

  if (isLoading) {
    return (
      <section
        id="inicio"
        className={styles.panel}
        aria-label="Cargando información de inicio y perfil"
        aria-busy="true"
      >
        <div className={styles.topSplit}>
          <Skeleton width="100%" height="220px" radius="var(--skeleton-radius-lg)" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
            <Skeleton width="75%" height="28px" variant="text" />
            <Skeleton width="55%" height="18px" variant="text" />
            <Skeleton width="100%" height="14px" variant="text" />
            <Skeleton width="90%" height="14px" variant="text" />
            <Skeleton width="160px" height="40px" radius="2px" style={{ marginTop: '8px' }} />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
          <Skeleton width="100%" height="56px" radius="var(--skeleton-radius-md)" />
          <Skeleton width="100%" height="56px" radius="var(--skeleton-radius-md)" />
          <Skeleton width="100%" height="56px" radius="var(--skeleton-radius-md)" />
        </div>
      </section>
    );
  }

  return (
    <section
      id="inicio"
      className={`${styles.panel} skeleton-reveal`}
      aria-label="Información de inicio y perfil"
    >
      <div className={styles.topSplit}>
        <ProfilePortrait
          portraitUrl={headerBlock?.portrait_url}
          altPhotoUrl={headerBlock?.secondary_photo_url}
        />
        <ProfileBioHeader
          headerBlock={headerBlock}
          activeCv={activeCv}
          onDownloadCv={handleCvDownload}
          downloaded={downloaded}
        />
      </div>

      <ProfileBioStack bioRows={bioRows} />
    </section>
  );
}
