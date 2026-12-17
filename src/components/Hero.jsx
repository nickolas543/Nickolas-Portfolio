import { ArrowRight } from 'lucide-react';
import { useContent } from '../content/index.js';
import { LINKS } from '../content/shared.js';
import { GitHubMark } from './Icons.jsx';
import { External } from './ui.jsx';

const PORTRAIT = { src: '/img/portada.webp', width: 670, height: 560 };

/**
 * La ilustración se recorta en círculo y el globo se sale de él:
 * son dos copias de la misma imagen, una dentro del disco y otra solo con el globo.
 */
function Portrait({ alt, code }) {
  return (
    <div className="portrait">
      <div className="portrait-disc"><img {...PORTRAIT} alt={alt} fetchPriority="high" /></div>
      <img className="portrait-bubble" {...PORTRAIT} alt="" />
      <pre className="code glass" aria-hidden="true"><code>
        <i>const</i> nickolas = {'{\n'}
        {code.map(([key, value]) => <span key={key}>{`  ${key}: `}<b>{`"${value}"`}</b>{',\n'}</span>)}
        {'}'}
      </code></pre>
    </div>
  );
}

export default function Hero() {
  const { hero } = useContent();
  return (
    <section id="inicio" className="hero wrap">
      <div className="hero-text">
        <h1>{hero.hello} <span>Nickolas</span></h1>
        <p className="hero-claim">{hero.claim}</p>
        <p className="lead">{hero.text}</p>
        <div className="actions">
          <a className="button" href="#proyectos">{hero.projects}<ArrowRight size={18} aria-hidden="true" /></a>
          <External className="button button-glass" href={LINKS.github}><GitHubMark />GitHub</External>
        </div>
      </div>
      <Portrait alt={hero.alt} code={hero.code} />
    </section>
  );
}
