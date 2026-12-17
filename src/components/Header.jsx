import { useEffect, useRef, useState } from 'react';
import { FolderOpen, House, Layers, Mail, Menu, Pause, Play, X } from 'lucide-react';
import { useContent } from '../content/index.js';
import { useActiveSection } from '../hooks/useActiveSection.js';

const ICONS = { inicio: House, stack: Layers, proyectos: FolderOpen, contacto: Mail };

export default function Header({ motion }) {
  const { nav, otherLang } = useContent();
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const list = useRef(null);
  const active = useActiveSection(nav.items.map(([id]) => id));
  const motionLabel = motion.on ? nav.motionOff : nav.motionOn;

  // El marcador se desliza hasta la opción de la sección actual.
  useEffect(() => {
    const place = () => {
      const link = list.current.querySelector('[aria-current]');
      const box = { x: link.offsetLeft, y: link.offsetTop, w: link.offsetWidth, h: link.offsetHeight };
      Object.entries(box).forEach(([key, value]) => list.current.style.setProperty(`--${key}`, `${value}px`));
    };
    place();
    const watcher = new ResizeObserver(place);
    watcher.observe(list.current);
    return () => watcher.disconnect();
  }, [active]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="header" data-open={open}>
      <div className="header-bar">
        <a className="header-name" href="#inicio">Nickolas Almendariz</a>
        <nav id="menu" className="header-nav" aria-label={nav.label}>
          <ul ref={list}>
            {nav.items.map(([id, text]) => {
              const Icon = ICONS[id];
              return (
                <li key={id}>
                  <a href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>
                    <Icon size={18} strokeWidth={1.75} aria-hidden="true" />{text}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="header-tools">
          <button type="button" className="icon-button" aria-label={motionLabel} title={motionLabel} onClick={motion.toggle}>
            {motion.on ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
          </button>
          <a className="icon-button" href={otherLang.href} hrefLang={otherLang.code} lang={otherLang.code} aria-label={otherLang.label}>{otherLang.short}</a>
          <button
            ref={toggle}
            type="button"
            className="icon-button header-toggle"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? nav.close : nav.open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
