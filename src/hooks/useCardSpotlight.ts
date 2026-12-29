import { useEffect } from 'react';

/**
 * Lightweight 60fps cursor spotlight updater for `.spotlight-card` elements.
 * Automatically disabled on touch / coarse-pointer devices and reduced motion.
 */
export function useCardSpotlight() {
  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reduced.matches) return;

    let activeCard: HTMLElement | null = null;
    let rafId: number | null = null;
    let nextX = 0;
    let nextY = 0;

    const flush = () => {
      rafId = null;
      if (!activeCard) return;
      const rect = activeCard.getBoundingClientRect();
      activeCard.style.setProperty('--mx', `${nextX - rect.left}px`);
      activeCard.style.setProperty('--my', `${nextY - rect.top}px`);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const target = e.target as Element | null;
      const card = target?.closest('.spotlight-card') as HTMLElement | null;
      if (!card) {
        activeCard = null;
        return;
      }
      activeCard = card;
      nextX = e.clientX;
      nextY = e.clientY;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);
}
