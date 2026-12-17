import { useEffect } from 'react';

/**
 * Cuando la página ya cargó y el navegador está libre, prepara las imágenes de más abajo.
 * Así no se cargan a mitad del recorrido y el deslizamiento no se traba.
 */
export function useWarmImages() {
  useEffect(() => {
    const whenIdle = window.requestIdleCallback ?? ((task) => setTimeout(task, 300));
    const warm = () => whenIdle(() => {
      document.querySelectorAll('img[loading="lazy"]').forEach((image) => {
        image.loading = 'eager';
        image.decode().catch(() => {}); // si falla, se mostrará igual al llegar
      });
    });
    if (document.readyState === 'complete') warm();
    else window.addEventListener('load', warm, { once: true });
    return () => window.removeEventListener('load', warm);
  }, []);
}
