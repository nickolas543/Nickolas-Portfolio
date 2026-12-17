import { ArrowUpRight } from 'lucide-react';
import { useContent } from '../content/index.js';

/** Enlace a otro sitio, con el aviso para lectores de pantalla. */
export function External({ href, className = 'link', children }) {
  const { newTab } = useContent();
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
      {className === 'link' && <ArrowUpRight size={16} aria-hidden="true" />}
      <span className="sr-only"> {newTab}</span>
    </a>
  );
}
