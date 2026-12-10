// Drori&Co static build: copies site files to /public and injects the
// project's Vercel Web Analytics script path (provided by Vercel at build time).
import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';

const out = 'public';
mkdirSync(out, { recursive: true });

let src = '/_vercel/insights/script.js';
const raw = process.env.VERCEL_OBSERVABILITY_CLIENT_CONFIG;
if (raw) {
  try {
    const cfg = JSON.parse(raw);
    if (cfg.analytics && cfg.analytics.scriptSrc) {
      src = cfg.analytics.scriptSrc;
      if (!src.startsWith('/') && !/^https?:/.test(src)) src = '/' + src; // absolute path so nested pages work
    }
  } catch (e) { console.log('could not parse client config'); }
}

for (const f of ['index.html', 'privacy.html', '404.html']) {
  writeFileSync(`${out}/${f}`, readFileSync(f, 'utf8').replaceAll('__VA_SRC__', src));
}
for (const f of ['favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', 'robots.txt', 'sitemap.xml', 'main.js', 'privacy.js', 'logo.svg', 'og-image.png']) {
  copyFileSync(f, `${out}/${f}`);
}
mkdirSync(`${out}/.well-known`, { recursive: true });
copyFileSync('security.txt', `${out}/.well-known/security.txt`);
