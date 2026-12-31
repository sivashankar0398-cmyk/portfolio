# Sivashankar S · Applied AI Engineer

Static Astro portfolio for [sivashankar0398-cmyk/portfolio](https://github.com/sivashankar0398-cmyk/portfolio). The redesign branch starts at 90dc57e. The previous checkout contained a single index.html with a relative link to a missing résumé. The redesign has one landing page and four standalone engineering articles.

## Development

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run check
npm run build
npm run preview
```

Visit the preview server at /portfolio/. Each article builds to work/<slug>/index.html under dist. All fonts, illustrations, the Open Graph image and the supplied PDF are local. The site makes no model calls and has no database, analytics scripts or service credentials.

Run `node scripts/offline.mjs` after building to regenerate a portable Portfolio-Preview.html. That review file embeds the local pages and assets. Open it directly in a browser that permits JavaScript. The actual Pages build uses normal document URLs.

## Content and ownership

- Edit profile, skills, credentials, decisions and experience in src/config.ts.
- Edit article content in src/data/projects.ts and fictional examples in src/data/demos.ts. Preserve the project order when using the four current illustration and demo variants.
- Keep the UAT execution measurement separate from human review. The Codex plugin is an internal demonstration in development.
- Replace public/Sivashankar-S-Resume.pdf when the résumé changes. This public asset contains the phone number in the original PDF. No credential URLs were supplied.
- The stack is drawn by src/components/StackArt.astro and built into a static SVG. The illustration controls are in Stack.astro. The other illustrations use authored SVG geometry and Lucide symbols. The Open Graph preview is public/social.png.
- See TEMPLATES.md for the five-way comparison and upstream attribution. MIT template terms are in LICENSE.md, with deployed icon and font licenses in public.

## Verification

The Python browser test needs Playwright and Chromium. It starts its own loopback server under /portfolio/. Set CHROME_PATH if using a system executable. Run after the static build.

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/browser.py
```

## GitHub Pages

.github/workflows/pages.yml checks and builds both branches. Only main can enter the Pages deployment job. Keep the redesign branch separate until the owner approves the preview. For the approved rollout, the repository Pages source must be GitHub Actions. Avoid switching the source while the previous version is still serving. The public URL remains https://sivashankar0398-cmyk.github.io/portfolio/.

The project includes /portfolio/robots.txt and a sitemap index. Only the owner of the account-level site can control the host-root /robots.txt used by crawlers.
