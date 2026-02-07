import { useEffect, useRef } from 'react';

/**
 * スクロール進捗を0〜1で返すrefを提供する。
 * useFrame内でDOMを読み取る代わりに、passiveなスクロールリスナーを利用している。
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
