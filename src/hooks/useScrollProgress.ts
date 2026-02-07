import { useEffect, useRef } from 'react';

/**
 * Returns a ref whose `.current` property is the scroll progress (0 to 1).
 * Uses a passive scroll listener instead of reading DOM in useFrame.
 */
export function useScrollProgress() {
  const progressRef = useRef(0);

  useEffect(() => {
    const update = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      progressRef.current = Math.min(scrollY / (maxScroll || 1), 1);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return progressRef;
}
