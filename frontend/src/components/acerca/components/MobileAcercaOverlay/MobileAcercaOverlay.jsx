import { useEffect, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll.js';
import { AcercaDetailPanel } from '../AcercaDetailPanel/AcercaDetailPanel.jsx';
import styles from './MobileAcercaOverlay.module.css';

export function MobileAcercaOverlay({ item, onClose }) {
  const dialogRef = useRef(null);
  useLockBodyScroll(Boolean(item));

  useEffect(() => {
    const dialogEl = dialogRef.current;
    if (!item || !dialogEl) return undefined;

    if (!dialogEl.open) {
      dialogEl.showModal();
    }

    return () => {
      if (dialogEl.open) {
        dialogEl.close();
      }
    };
  }, [item]);

  if (!item) return null;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={`Detalle de ${item.title}`}
      onCancel={(event) => {
        event.preventDefault();
        onClose?.();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose?.();
        }
      }}
    >
      <div className={styles.sheet} tabIndex={-1} autoFocus>
        <AcercaDetailPanel item={item} />

        <div className={styles.actionsRow}>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onClose?.();
            }}
            className={styles.backBtn}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Regresar</span>
          </button>
        </div>
      </div>
    </dialog>
  );
}
