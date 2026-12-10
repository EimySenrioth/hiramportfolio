import { Download, CheckCircle2 } from 'lucide-react';
import styles from './ProfileBioHeader.module.css';

export function ProfileBioHeader({ headerBlock, activeCv, onDownloadCv, downloaded }) {
  return (
    <div className={styles.bio1Box}>
      <div className={styles.uidRow}>
        <span className={styles.uidText}>{headerBlock?.subtitle || 'EimySenrioth'}</span>
        <span className={styles.activeDot} title="Disponible" aria-hidden="true" />
      </div>
      <div className={styles.uidAccentBar} aria-hidden="true" />

      <h1 className={styles.devName}>{headerBlock?.title || 'Software Developer'}</h1>
      <p className={styles.bio1Summary}>
        {headerBlock?.content || 'Arquitectura modular y desarrollo web moderno.'}
      </p>

      {activeCv && (
        <div className={styles.cvActionWrap}>
          <a
            href={activeCv.file_url}
            onClick={(e) => {
              e.preventDefault();
              onDownloadCv();
            }}
            className={styles.cvButton}
          >
            {downloaded ? (
              <CheckCircle2 size={16} aria-hidden="true" />
            ) : (
              <Download size={16} aria-hidden="true" />
            )}
            <span>Descargar CV ({activeCv.version})</span>
          </a>
          <span className={styles.cvMeta}>{activeCv.file_format}</span>
        </div>
      )}
    </div>
  );
}
