# droriandco.com

Public "coming soon" site for Drori&Co.

## Stack
- Static HTML, no framework. Hosted on Vercel (project `droriandco`, team `drori-co`).
- Pushes to `main` deploy to production (www.droriandco.com) once the Vercel GitHub integration is connected. Until then, deployments are made manually by the owner.
- `build.mjs` runs on Vercel at build time. It copies the site into `public/` and injects the Vercel Web Analytics script path in place of the `__VA_SRC__` placeholder. Do not hard-code that path.

## Files
| File | Purpose |
|---|---|
| `index.html` | Home page and "Get one email when we open" signup form |
| `privacy.html` | Privacy Notice (served at `/privacy`) |
| `404.html` | Branded "page not found" page (Vercel serves it for unknown paths) |
| `build.mjs` | Build step (see above) |
| `main.js` | Signup form logic and analytics queue (home page) |
| `privacy.js` | Builds the contact email link (privacy page) |
| `security.txt` | Copied to `/.well-known/security.txt` at build time (RFC 9116). Renew `Expires` before 2027-11-30 |
| `vercel.json` | Build settings and security headers (CSP, Permissions-Policy, HSTS with subdomains, CORS limited to the site) |
| `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Icons |
| `logo.svg` | Logo file used by the privacy and 404 pages (the home page keeps the logo inline) |
| `og-image.png` | 1200x630 link preview image for LinkedIn, WhatsApp, X and others |
| `robots.txt` | Allows indexing; points to `sitemap.xml` |
| `llms.txt` | Plain summary of the company for AI answer engines (llmstxt.org). Keep it in step with the home page |
| `sitemap.xml` | Page list for search engines. Update `lastmod` when a page changes |

## Ground rules
- Brand: monochrome only (#111 / #F4F3F0). No colour accents, gradients or glow.
- Copy must not imply the company is operating, taking clients, or selling services. No pricing, intake or contact-for-services forms.
- The signup form posts to a Google Apps Script relay; changing the form fields requires changing that script too.
- Do not commit secrets, API keys or personal data. This repository is public.
- The Content-Security-Policy blocks inline `<script>` code. Put JavaScript in separate `.js` files, and add any new external host to `vercel.json` before using it.
- The name is written `Drori&Co.` (with the period) everywhere: logo, titles and copy.
- Keep pages accessible (WCAG 2.1 AA): labels, contrast, keyboard focus.
- Any change to what data is collected must be reflected in `privacy.html`.
