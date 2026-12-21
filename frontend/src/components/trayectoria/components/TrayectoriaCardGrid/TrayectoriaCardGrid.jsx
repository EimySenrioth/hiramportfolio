import { useCallback, useEffect, useRef, useState } from 'react';
import { TrayectoriaCard } from '../TrayectoriaCard/TrayectoriaCard.jsx';
import styles from './TrayectoriaCardGrid.module.css';

export function TrayectoriaCardGrid({ items = [], ctaText, categoryKey, onSelectItem }) {
  const trackRef = useRef(null);
  const rafRef = useRef(null);
  const settleTimerRef = useRef(null);
  const pendingIndexRef = useRef(null);
  const lastSettledRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');

  // Reset carousel to first slide when category changes
  useEffect(() => {
    setActiveIndex(0);
    setStatusMessage('');
    pendingIndexRef.current = null;
    lastSettledRef.current = 0;
    if (trackRef.current) {
      trackRef.current.scrollLeft = 0;
    }
  }, [categoryKey]);

  const getNearestIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return 0;

    const trackRect = track.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;

    let closestIdx = 0;
    let closestDist = Infinity;

    for (let i = 0; i < track.children.length; i += 1) {
      const slideRect = track.children[i].getBoundingClientRect();
      const slideCenter = slideRect.left + slideRect.width / 2;
      const dist = Math.abs(slideCenter - trackCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = i;
      }
    }

    return closestIdx;
  }, []);

  const handleSettle = useCallback(() => {
    const settledIdx = getNearestIndex();
    pendingIndexRef.current = null;
    setActiveIndex(settledIdx);

    if (settledIdx !== lastSettledRef.current) {
      lastSettledRef.current = settledIdx;
      setStatusMessage(`Tarjeta ${settledIdx + 1} de ${items.length}`);
    }
  }, [getNearestIndex, items.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const supportsScrollEnd = 'onscrollend' in window;

    const onScroll = () => {
      if (pendingIndexRef.current === null) {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => {
          const idx = getNearestIndex();
          setActiveIndex((prev) => (prev === idx ? prev : idx));
        });
      }

      if (!supportsScrollEnd) {
        if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
        settleTimerRef.current = setTimeout(handleSettle, 120);
      }
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener('scrollend', handleSettle, { passive: true });
    }

    return () => {
      track.removeEventListener('scroll', onScroll);
      if (supportsScrollEnd) {
        track.removeEventListener('scrollend', handleSettle);
      }
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
    };
  }, [getNearestIndex, handleSettle]);

  const scrollToSlide = (index) => {
    const track = trackRef.current;
    const slide = track?.children[index];
    if (!track || !slide) return;

    const trackRect = track.getBoundingClientRect();
    const slideRect = slide.getBoundingClientRect();
    const offset =
      slideRect.left - trackRect.left - (trackRect.width - slideRect.width) / 2;

    pendingIndexRef.current = index;
    setActiveIndex(index);
    track.scrollBy({ left: offset });
  };

  return (
    <div
      key={categoryKey}
      className={styles.carouselWrapper}
      role="region"
      aria-roledescription="carousel"
      aria-label="Tarjetas de trayectoria"
    >
      <div
        ref={trackRef}
        className={styles.grid}
        tabIndex={0}
        role="group"
        aria-label="Lista de tarjetas"
      >
        {items.map((item, index) => (
          <div
            key={item.id}
            className={styles.slide}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} de ${items.length}`}
          >
            <TrayectoriaCard
              item={item}
              ctaText={ctaText}
              onSelect={onSelectItem}
            />
          </div>
        ))}
      </div>

      <p className={styles.visuallyHidden} role="status" aria-live="polite">
        {statusMessage}
      </p>

      {items.length > 1 && (
        <nav className={styles.dots} aria-label="Seleccionar tarjeta">
          {items.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                className={`${styles.dotBtn} ${isActive ? styles.dotBtnActive : ''}`}
                aria-label={`Ir a tarjeta ${index + 1}: ${item.title}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => scrollToSlide(index)}
              >
                <span className={styles.dotVisual} aria-hidden="true" />
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
