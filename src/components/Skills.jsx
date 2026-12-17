import { Fragment } from 'react';
import { useContent } from '../content/index.js';
import { SKILLS } from '../content/shared.js';

/** Signos de código: se ven, pero no se leen en voz alta. */
const Sign = ({ children }) => <span className="sign" aria-hidden="true">{children}</span>;

/** Las habilidades escritas como un archivo, dentro de una ventana de Mac. */
export default function Skills() {
  const { skills } = useContent();
  return (
    <section id="stack" className="section wrap" aria-labelledby="t-skills">
      <div className="head reveal"><h2 id="t-skills">{skills.title}</h2></div>
      <div className="window glass">
        <div className="window-bar" aria-hidden="true">
          <span className="lights"><i /><i /><i /></span>
          <span>{skills.name}.js</span>
        </div>
        <div className="editor">
          <p className="line" aria-hidden="true"><b>const</b> {skills.name} <Sign>= {'{'}</Sign></p>
          {Object.entries(SKILLS).map(([group, items]) => (
            <Fragment key={group}>
              <h3 className="line in-1">
                {skills.groups[group]}<Sign>: [</Sign>
                {skills.notes[group] && <span className="note"> <Sign>{'// '}</Sign>{skills.notes[group]}</span>}
              </h3>
              <ul className="line in-2">
                {items.map(([name, icon]) => (
                  <li key={icon}>
                    <img src={`/icons/${icon}.svg`} width="32" height="32" alt="" />
                    <Sign>"</Sign>{name}<Sign>",</Sign>
                  </li>
                ))}
              </ul>
              <p className="line in-1" aria-hidden="true"><Sign>],</Sign></p>
            </Fragment>
          ))}
          <p className="line" aria-hidden="true"><Sign>{'};'}</Sign><span className="cursor" /></p>
        </div>
      </div>
    </section>
  );
}
