// Escribe el HTML de cada idioma dentro de dist, para que la página se lea sin esperar a JavaScript.
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { render } from '../dist-ssr/entry-server.js';

for (const [lang, file] of [['es', 'dist/index.html'], ['en', 'dist/en/index.html']]) {
  const html = await readFile(file, 'utf8');
  await writeFile(file, html.replace('<!--app-->', () => render(lang)));
}
await rm('dist-ssr', { recursive: true, force: true });

// Las fichas .json junto a las imágenes guardan su origen: sirven en el proyecto, no en el sitio.
for (const file of await readdir('dist/img')) {
  if (file.endsWith('.json')) await rm(`dist/img/${file}`);
}
