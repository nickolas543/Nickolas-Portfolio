import { useEffect, useRef } from 'react';

const COLORS = ['182 156 255', '240 246 252']; // lavanda y blanco
const AREA = 17000; // un punto de luz por cada tantos píxeles de pantalla
const SPARKLES = 6; // uno de cada tantos es un destello de cuatro puntas

/** Brillo según la distancia al centro: tenue detrás del texto, pleno a los lados. */
const clearing = (distance, floor) => floor + (1 - floor) * Math.min(Math.max((distance - 400) / 200, 0), 1);

/** Dibuja una luz una sola vez; después solo se copia, para que sea liviano. */
function sprite(color, sparkle) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const pen = canvas.getContext('2d');
  const glow = pen.createRadialGradient(32, 32, 0, 32, 32, 32);
  glow.addColorStop(0, `rgb(${color} / ${sparkle ? 0.45 : 1})`);
  glow.addColorStop(0.16, `rgb(${color} / ${sparkle ? 0.2 : 0.75})`);
  glow.addColorStop(0.34, `rgb(${color} / 0.13)`);
  glow.addColorStop(1, `rgb(${color} / 0)`);
  pen.fillStyle = glow;
  pen.fillRect(0, 0, 64, 64);
  if (sparkle) {
    pen.fillStyle = `rgb(${color})`;
    pen.beginPath();
    pen.moveTo(32, 6);
    pen.quadraticCurveTo(33, 31, 58, 32);
    pen.quadraticCurveTo(33, 33, 32, 58);
    pen.quadraticCurveTo(31, 33, 6, 32);
    pen.quadraticCurveTo(31, 31, 32, 6);
    pen.fill();
  }
  return canvas;
}

function makeLight(_, index) {
  const sparkle = index % SPARKLES === 0;
  const depth = Math.random(); // 0 = lejos, 1 = cerca
  return {
    sparkle,
    depth,
    color: Math.random() < 0.6 ? 0 : 1,
    x: Math.random(),
    y: Math.random(),
    size: sparkle ? 14 + depth * 12 : 8 + depth * 12,
    glow: 0.45 + depth * 0.55,
    rise: 4 + depth * 9, // píxeles por segundo
    sway: 8 + Math.random() * 16,
    pace: 0.35 + Math.random() * 0.6,
    phase: Math.random() * Math.PI * 2,
  };
}

/** Fondo: lucecitas que suben despacio y parpadean. En pausa quedan quietas. */
export default function Lights({ on }) {
  const ref = useRef(null);
  const lights = useRef([]);
  const clock = useRef(0);

  useEffect(() => {
    const canvas = ref.current;
    const pen = canvas.getContext('2d');
    const sprites = COLORS.map((color) => [sprite(color, false), sprite(color, true)]);
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;

    const draw = () => {
      const time = clock.current;
      const scroll = on ? window.scrollY : 0;
      const floor = width < 700 ? 0.65 : 0.3; // en celular no hay lados libres
      pen.clearRect(0, 0, width, height);
      for (const light of lights.current) {
        const tall = height + 60;
        const travel = light.y * tall - time * light.rise - scroll * (0.04 + light.depth * 0.12);
        const y = (((travel % tall) + tall) % tall) - 30;
        const x = light.x * width + Math.sin(time * light.pace * 0.5 + light.phase) * light.sway;
        const blink = 0.5 + 0.5 * Math.sin(time * light.pace * 1.6 + light.phase);
        const size = light.size * (light.sparkle ? 0.6 + blink * 0.4 : 1);
        pen.globalAlpha = light.glow * (0.25 + blink * 0.75) * clearing(Math.abs(x - width / 2), floor);
        pen.drawImage(sprites[light.color][light.sparkle ? 1 : 0], x - size / 2, y - size / 2, size, size);
      }
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(Math.max(Math.round((width * height) / AREA), 24), 110);
      const kept = lights.current.slice(0, count);
      lights.current = [...kept, ...Array.from({ length: count - kept.length }, (_, i) => makeLight(_, kept.length + i))];
      draw();
    };

    const tick = (now) => {
      // Al volver a la pestaña no hay saltos: cada cuadro avanza como mucho 50 ms.
      clock.current += Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const watcher = new ResizeObserver(resize);
    watcher.observe(canvas);
    if (on) frame = requestAnimationFrame(tick);
    return () => {
      watcher.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [on]);

  return <canvas ref={ref} className="lights-sky" aria-hidden="true" />;
}
