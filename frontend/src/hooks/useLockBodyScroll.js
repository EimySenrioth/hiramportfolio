import { useEffect } from 'react';

let lockCount = 0;
let cleanupListeners = null;

function canModalConsumeScroll(target, deltaY) {
  if (!(target instanceof Element) || deltaY === 0) return false;
  const modalRoot = target.closest('[data-modal-overlay]');
  if (!modalRoot) return false;

  let el = target;
  while (el && el !== document.body && el !== document.documentElement) {
    const { overflowY } = window.getComputedStyle(el);
    if (
      (overflowY === 'auto' || overflowY === 'scroll') &&
      el.scrollHeight > el.clientHeight + 1
    ) {
      if (deltaY < 0 && el.scrollTop > 0) return true;
      if (deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) {
        return true;
      }
    }
    if (el === modalRoot) break;
    el = el.parentElement;
  }

  return false;
}

function attachScrollLockListeners() {
  let lastTouchY = 0;

  const onTouchStart = (event) => {
    if (event.touches.length === 1) {
      lastTouchY = event.touches[0].clientY;
    }
  };

  const onTouchMove = (event) => {
    if (event.touches.length !== 1) {
      if (event.cancelable) event.preventDefault();
      return;
    }

    const currentY = event.touches[0].clientY;
    const deltaY = lastTouchY - currentY;
    lastTouchY = currentY;

    if (!canModalConsumeScroll(event.target, deltaY)) {
      if (event.cancelable) event.preventDefault();
    }
  };

  const onWheel = (event) => {
    if (!canModalConsumeScroll(event.target, event.deltaY)) {
      if (event.cancelable) event.preventDefault();
    }
  };

  document.addEventListener('touchstart', onTouchStart, { passive: true });
  document.addEventListener('touchmove', onTouchMove, { passive: false });
  document.addEventListener('wheel', onWheel, { passive: false });

  return () => {
    document.removeEventListener('touchstart', onTouchStart);
    document.removeEventListener('touchmove', onTouchMove);
    document.removeEventListener('wheel', onWheel);
  };
}

/**
 * Contención de scroll para modales sin mutar position/overflow en <html> o <body>:
 * mantiene intacto window.scrollY para no expandir ni desfasar la barra flotante
 * de iOS Safari ni provocar saltos de scroll al cerrar.
 */
export function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked || typeof window === 'undefined') return undefined;

    if (lockCount === 0) {
      cleanupListeners = attachScrollLockListeners();
    }
    lockCount += 1;

    return () => {
      lockCount = Math.max(0, lockCount - 1);
      if (lockCount === 0 && cleanupListeners) {
        cleanupListeners();
        cleanupListeners = null;
      }
    };
  }, [locked]);
}
