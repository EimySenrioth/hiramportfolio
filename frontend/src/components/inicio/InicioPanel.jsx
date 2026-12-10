import { useState } from 'react';
import { ProfilePortrait } from './components/ProfilePortrait/ProfilePortrait.jsx';
import { ProfileBioHeader } from './components/ProfileBioHeader/ProfileBioHeader.jsx';
import { ProfileBioStack } from './components/ProfileBioStack/ProfileBioStack.jsx';
import { registerCvDownload } from '@services/portfolio.service.js';
import styles from './InicioPanel.module.css';

export function InicioPanel({ headerBlock, bioRows, activeCv }) {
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

  return (
    <section id="inicio" className={styles.panel} aria-label="Información de inicio y perfil">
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
