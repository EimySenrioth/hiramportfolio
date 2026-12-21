import { useEffect } from 'react';

let lockCount = 0;
let savedScrollY = 0;

/**
 * Bloquea el scroll del documento de forma compatible con iOS Safari
 * (evita rubber-band del fondo y desfase con la barra flotante de Safari).
 */
export function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked || typeof window === 'undefined') return undefined;

    if (lockCount === 0) {
      savedScrollY = window.scrollY || window.pageYOffset || 0;
      const body = document.body;
      body.style.position = 'fixed';
      body.style.top = `-${savedScrollY}px`;
      body.style.left = '0';
      body.style.right = '0';
      body.style.width = '100%';
    }
    lockCount += 1;

    return () => {
      lockCount = Math.max(0, lockCount - 1);
      if (lockCount === 0) {
        const html = document.documentElement;
        const body = document.body;
        const prevScrollBehavior = html.style.scrollBehavior;
        html.style.scrollBehavior = 'auto';

        body.style.position = '';
        body.style.top = '';
        body.style.left = '';
        body.style.right = '';
        body.style.width = '';

        window.scrollTo(0, savedScrollY);
        requestAnimationFrame(() => {
          html.style.scrollBehavior = prevScrollBehavior;
        });
      }
    };
  }, [locked]);
}
