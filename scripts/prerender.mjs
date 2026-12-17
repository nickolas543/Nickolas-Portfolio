// Escribe el HTML de cada idioma dentro de dist, para que la página se lea sin esperar a JavaScript.
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { render } from '../dist-ssr/entry-server.js';

// Con la dirección del sitio, la imagen para compartir y los enlaces entre idiomas quedan completos,
// como los piden WhatsApp, LinkedIn y los buscadores. SITE_URL la cambia para otra dirección.
const site = (process.env.SITE_URL || 'https://portafolionicko.netlify.app').replace(/\/$/, '');

for (const [lang, file, path] of [['es', 'dist/index.html', '/'], ['en', 'dist/en/index.html', '/en/']]) {
  let html = (await readFile(file, 'utf8')).replace('<!--app-->', () => render(lang));
  if (site) {
    html = html
      .replace(/(property="og:image" content=")\//, `$1${site}/`)
      .replace(/(hreflang="\w+" href=")\//g, `$1${site}/`)
      .replace('</head>', `  <link rel="canonical" href="${site}${path}" />\n    <meta property="og:url" content="${site}${path}" />\n  </head>`);
  }
  await writeFile(file, html);
}
await rm('dist-ssr', { recursive: true, force: true });

// Las fichas .json junto a las imágenes guardan su origen: sirven en el proyecto, no en el sitio.
for (const file of await readdir('dist/img')) {
  if (file.endsWith('.json')) await rm(`dist/img/${file}`);
}
