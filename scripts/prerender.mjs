import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrEntryPath = path.join(rootDir, 'dist-ssr', 'entry-server.js');

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
const { render, getPrerenderPaths } = await import(pathToFileURL(ssrEntryPath).href);

function splitHeadAndBody(renderedHtml) {
  // React 19 hoists <title>, <meta>, <link> out of #root when SSR-rendered,
  // while <script type="application/ld+json"> stays inside #root and must
  // remain in #root so hydrateRoot matches the client tree without #418 errors.
  const headTags = [];
  const bodyHtml = renderedHtml.replace(
    /<(?:title>[\s\S]*?<\/title>|(?:meta|link)\b[^>]*\/?>)/gi,
    (tag) => {
      if (!/^<link\b[^>]*\brel=["']preload["']/i.test(tag)) {
        headTags.push(tag);
      }
      return '';
    },
  );
  return { headHtml: headTags.join('\n    '), bodyHtml };
}

const routes = getPrerenderPaths();

for (const route of routes) {
  const rendered = render(route);
  const { headHtml, bodyHtml } = splitHeadAndBody(rendered);

  let html = template.replace(
    /<!-- SEO_START -->[\s\S]*?<!-- SEO_END -->/,
    headHtml,
  );
  html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);

  const targetPath =
    route === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, `${route.replace(/^\//, '')}.html`);

  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, html, 'utf-8');
  console.log(`Prerendered ${route} -> ${path.relative(rootDir, targetPath)}`);
}

// Clean up temporary SSR build folder
fs.rmSync(path.join(rootDir, 'dist-ssr'), { recursive: true, force: true });
