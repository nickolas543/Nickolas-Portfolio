import { useContent } from '../content/index.js';

const DOTS = [578, 589, 600, 611.5, 622.5, 634];

/**
 * Ilustración con su globo de diálogo. El globo se redibuja encima, en las mismas
 * coordenadas de la imagen (736 x 736), y sus puntos se vuelven un corazón.
 */
export default function Art() {
  const { art } = useContent();
  return (
    <div className="art">
      <div className="art-cut"><div className="art-square">
        <img src="/img/manga.webp" width="736" height="736" alt={art} loading="lazy" decoding="async" />
        <svg viewBox="0 0 736 736" aria-hidden="true">
          <ellipse cx="107" cy="606" rx="20" ry="42" fill="#fcfcfc" />
          <g className="art-dots">{DOTS.map((y) => <circle key={y} cx="107" cy={y} r="3.6" />)}</g>
          <path className="art-heart" d="M107 632c-17-13-28-22-28-35a15 15 0 0 1 28-8 15 15 0 0 1 28 8c0 13-11 22-28 35z" />
        </svg>
      </div></div>
    </div>
  );
}
