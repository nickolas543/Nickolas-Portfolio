import { useContent } from '../content/index.js';
import { PROJECTS } from '../content/shared.js';
import { External } from './ui.jsx';

/** Vista de cada proyecto: una captura, o los comandos en grande si no tiene pantalla. */
function Shot({ image, commands }) {
  if (commands) {
    return <p className="shot shot-commands">{commands.map((name) => <span key={name}>{name}</span>)}</p>;
  }
  const { name, small, large, width, height, at } = image;
  return (
    <div className="shot">
      <img
        src={`/img/${name}-${large}.webp`}
        srcSet={`/img/${name}-${small}.webp ${small}w, /img/${name}-${large}.webp ${large}w`}
        sizes="(min-width: 48rem) 21rem, 7rem"
        width={width}
        height={height}
        alt=""
        loading="lazy"
        decoding="async"
        style={{ objectPosition: at }}
      />
    </div>
  );
}

export default function Projects() {
  const { projects } = useContent();
  return (
    <section id="proyectos" className="section wrap" aria-labelledby="t-projects">
      <div className="head reveal"><h2 id="t-projects">{projects.title}</h2></div>
      <div className="cards">
        {PROJECTS.map(({ id, name, live, repo, ...view }) => (
          <article key={id} className="card reveal">
            <Shot {...view} />
            <h3>{name}</h3>
            <p>{projects.text[id]}</p>
            {/* El primer enlace cubre toda la tarjeta: también se puede tocar la imagen. */}
            <div className="card-links">
              {live && <External href={live}>{projects.live}<span className="sr-only"> {name}</span></External>}
              <External href={repo}>{projects.code}<span className="sr-only"> {name}</span></External>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
