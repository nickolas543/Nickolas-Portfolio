import { useEffect, useState } from 'react';

/** Id de la última sección que ya pasó por el tercio alto de la pantalla. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join();

  useEffect(() => {
    const list = key.split(',');
    let frame = 0;
    const read = () => {
      frame = 0;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = list.filter((id) => document.getElementById(id)?.getBoundingClientRect().top < window.innerHeight / 3);
      setActive(atEnd ? list.at(-1) : passed.at(-1) ?? list[0]);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, [key]);

  return active;
}
