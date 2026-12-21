import { useEffect, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll.js';
import { AcercaDetailPanel } from '../AcercaDetailPanel/AcercaDetailPanel.jsx';
import styles from './MobileAcercaOverlay.module.css';

export function MobileAcercaOverlay({ item, onClose }) {
  const dialogRef = useRef(null);
  const sheetRef = useRef(null);
  const invokerRef = useRef(null);
  useLockBodyScroll(Boolean(item));

  const restoreInvokerFocus = () => {
    const invoker = invokerRef.current;
    invokerRef.current = null;
    if (invoker && document.contains(invoker)) {
      invoker.focus({ preventScroll: true });
    }
  };

  const handleClose = () => {
    const dialogEl = dialogRef.current;
    if (dialogEl?.open) {
      dialogEl.close();
    }
    restoreInvokerFocus();
    onClose?.();
  };

  useEffect(() => {
    const dialogEl = dialogRef.current;
    if (!item || !dialogEl) return undefined;

    if (!dialogEl.open) {
      const active = document.activeElement;
      if (active instanceof HTMLElement && active !== document.body) {
        invokerRef.current = active;
        // Evita que dialog.close() ejecute el enfoque nativo sin preventScroll
        active.blur();
      }
      dialogEl.showModal();
      sheetRef.current?.focus({ preventScroll: true });
    }

    return () => {
      if (dialogEl.open) {
        dialogEl.close();
      }
      restoreInvokerFocus();
    };
  }, [item]);

  if (!item) return null;

  return (
    <dialog
      ref={dialogRef}
      data-modal-overlay=""
      className={styles.dialog}
      aria-label={`Detalle de ${item.title}`}
      onCancel={(event) => {
        event.preventDefault();
        handleClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          handleClose();
        }
      }}
    >
      <div ref={sheetRef} className={styles.sheet} tabIndex={-1}>
        <AcercaDetailPanel item={item} />

        <div className={styles.actionsRow}>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              handleClose();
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
