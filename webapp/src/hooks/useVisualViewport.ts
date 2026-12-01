import { useEffect } from 'react';

/**
 * Keeps `--vvh` synced with VisualViewport and toggles `html.keyboard-open`
 * when mobile virtual keyboard shrinks viewport height by > 120px.
 */
export function useVisualViewport(): void {
  useEffect(() => {
    if (typeof window === 'undefined' || !window.visualViewport) return;
    const vv = window.visualViewport;
    let baseline = window.innerHeight;

    const update = () => {
      if (window.innerHeight > baseline) baseline = window.innerHeight;
      const keyboardOpen = baseline - vv.height > 120;
      document.documentElement.classList.toggle('keyboard-open', keyboardOpen);
      document.documentElement.style.setProperty('--vvh', `${Math.round(vv.height)}px`);
    };

    update();
    vv.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    return () => {
      vv.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
      document.documentElement.classList.remove('keyboard-open');
    };
  }, []);
}
