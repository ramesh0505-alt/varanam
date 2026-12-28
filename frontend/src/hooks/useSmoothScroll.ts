import { useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Gentle wheel-damping smooth scroll for desktop pointers.
 * Reduces scroll velocity (wheelMultiplier = 0.62) and eases smoothly,
 * while respecting prefers-reduced-motion and nested scrollable elements.
 */
export function useSmoothScroll() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let rafId: number | null = null;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const hasScrollableAncestor = (el: EventTarget | null): boolean => {
      let node = el instanceof HTMLElement ? el : null;
      while (node && node !== document.body && node !== document.documentElement) {
        const style = window.getComputedStyle(node);
        const overflowY = style.overflowY;
        const overflowX = style.overflowX;
        if (
          ((overflowY === 'auto' || overflowY === 'scroll') &&
            node.scrollHeight > node.clientHeight) ||
          ((overflowX === 'auto' || overflowX === 'scroll') &&
            node.scrollWidth > node.clientWidth)
        ) {
          return true;
        }
        node = node.parentElement;
      }
      return false;
    };

    const tick = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.4) {
        currentY = targetY;
        window.scrollTo({ top: currentY, behavior: 'instant' as ScrollBehavior });
        rafId = null;
        return;
      }
      currentY += diff * 0.06;
      window.scrollTo({ top: currentY, behavior: 'instant' as ScrollBehavior });
      rafId = window.requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || hasScrollableAncestor(e.target)) return;
      e.preventDefault();
      if (rafId === null) {
        currentY = window.scrollY;
        targetY = currentY;
      }
      targetY = Math.max(0, Math.min(maxScroll(), targetY + e.deltaY * 0.42));
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScrollSync = () => {
      if (rafId === null) {
        currentY = window.scrollY;
        targetY = currentY;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScrollSync, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScrollSync);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);
}
