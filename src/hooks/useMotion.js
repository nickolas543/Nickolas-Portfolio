import { useEffect, useState } from 'react';

/** Arranca despacio, avanza y frena suave al llegar. */
const glide = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** Lleva a la sección del enlace deslizando, sin el salto que daría el navegador. */
function followAnchor(event, lenis) {
  const plainClick = event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
  const link = event.target.closest('a[href^="#"]');
  const target = link && document.getElementById(link.hash.slice(1));
  if (!target || !plainClick || event.defaultPrevented) return;
  event.preventDefault();
  if (window.location.hash !== link.hash) window.history.pushState(null, '', link.hash);
  const distance = Math.abs(target.getBoundingClientRect().top);
  lenis.scrollTo(target, { duration: Math.min(1.1 + distance / 3000, 1.9), easing: glide });
  // El teclado sigue desde la sección a la que se llegó.
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}

/**
 * Animaciones y scroll suavizado. La primera vez sigue la preferencia del sistema
 * (lo decide el script de index.html) y el botón de la cabecera la cambia.
 */
export function useMotion() {
  const [on, setOn] = useState(true);

  useEffect(() => setOn(document.documentElement.dataset.motion !== 'off'), []);

  useEffect(() => {
    if (document.documentElement.dataset.motion === 'off') return undefined;
    let lenis;
    let cancelled = false;
    const onClick = (event) => { if (lenis) followAnchor(event, lenis); };
    document.addEventListener('click', onClick);
    import('lenis').then(({ default: Lenis }) => {
      // La preferencia del sistema ya se respeta con data-motion; aquí manda el botón.
      if (!cancelled) lenis = new Lenis({ autoRaf: true, lerp: 0.07, respectReducedMotion: false });
    });
    return () => {
      cancelled = true;
      document.removeEventListener('click', onClick);
      lenis?.destroy();
    };
  }, [on]);

  const toggle = () => {
    const next = on ? 'off' : 'on';
    document.documentElement.dataset.motion = next;
    try {
      localStorage.setItem('motion', next);
    } catch {
      // Sin almacenamiento, la elección dura hasta cerrar la página.
    }
    setOn(!on);
  };

  return { on, toggle };
}
