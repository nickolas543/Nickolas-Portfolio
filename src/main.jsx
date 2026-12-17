import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/index.css';

const root = document.getElementById('root');
const app = <App lang={document.documentElement.lang === 'en' ? 'en' : 'es'} />;

// En producción el HTML ya viene armado; en desarrollo se arma en el navegador.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
