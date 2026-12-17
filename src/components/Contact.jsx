import { Mail, Phone } from 'lucide-react';
import { useContent } from '../content/index.js';
import { LINKS, PHONE } from '../content/shared.js';
import { GitHubMark, LinkedInMark } from './Icons.jsx';
import Art from './Art.jsx';

/** Formas de contacto: icono, nombre, dato visible y enlace. La primera es la destacada. */
const WAYS = [
  [Phone, 'WhatsApp', PHONE, `https://wa.me/${PHONE.replace(/\D/g, '')}`],
  [Mail, 'Email', LINKS.email, `mailto:${LINKS.email}`],
  [LinkedInMark, 'LinkedIn', 'Nickolas Almendariz', LINKS.linkedin],
  [GitHubMark, 'GitHub', 'nickolas543', LINKS.github],
];

/** Viñeta de cierre: la ilustración pregunta y al lado están las formas de responder. */
export default function Contact() {
  const { contact, newTab } = useContent();
  return (
    <section id="contacto" className="section wrap" aria-labelledby="t-contact">
      <div className="glass contact reveal">
        <Art />
        <div className="contact-body">
          <h2 id="t-contact" className="say">{contact.title}</h2>
          <p className="lead">{contact.text}</p>
          <ul className="ways">
            {WAYS.map(([Icon, name, value, href]) => {
              const web = href.startsWith('https');
              return (
                <li key={name}>
                  <a className="button button-glass way" href={href} {...(web && { target: '_blank', rel: 'noreferrer' })}>
                    <Icon aria-hidden="true" />
                    <span><small>{name}</small> {value}</span>
                    {web && <span className="sr-only"> {newTab}</span>}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
