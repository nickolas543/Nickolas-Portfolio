import { ArrowUp } from 'lucide-react';
import { CONTENT, ContentContext } from './content/index.js';
import { useMotion } from './hooks/useMotion.js';
import { useWarmImages } from './hooks/useWarmImages.js';
import Lights from './components/Lights.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';

export default function App({ lang = 'es' }) {
  const motion = useMotion();
  useWarmImages();
  const content = CONTENT[lang];
  return (
    <ContentContext.Provider value={content}>
      <Lights on={motion.on} />
      <a className="skip" href="#contenido">{content.skip}</a>
      <Header motion={motion} />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="footer wrap">
        <p>{content.footer.text}</p>
        <a className="link" href="#inicio">{content.footer.top}<ArrowUp size={18} aria-hidden="true" /></a>
      </footer>
    </ContentContext.Provider>
  );
}
