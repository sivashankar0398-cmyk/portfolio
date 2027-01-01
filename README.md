# Sivashankar S · Applied AI Engineer

Static Astro portfolio for [sivashankar0398-cmyk/portfolio](https://github.com/sivashankar0398-cmyk/portfolio). The redesign branch starts at 90dc57e. The previous checkout contained a single index.html with a relative link to a missing résumé. The redesign has one landing page and four short project summaries.

## Development

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run check
npm run build
npm run preview
```

Visit the preview server at /portfolio/. Each summary builds to work/<slug>/index.html under dist. All fonts, illustrations, the Open Graph image and the supplied PDF are local. The site makes no model calls and has no database, analytics scripts or service credentials.

Run `node scripts/offline.mjs` after building to regenerate a portable Portfolio-Preview.html. That review file embeds the local pages and assets. Open it directly in a browser that permits JavaScript. The actual Pages build uses normal document URLs.

## Content and ownership

- Edit profile, skills, credentials and experience in src/config.ts.
- Edit the project titles and descriptions in src/data/projects.ts. Keep slugs stable for existing links. Exclude client identifiers, internal benchmarks and implementation settings.
- Replace public/Sivashankar-S-Resume.pdf when the résumé changes. Use the public edition without private contact details. No credential URLs were supplied.
- The stack is drawn by src/components/StackArt.astro and built into a static SVG. Stack.astro adds the static labels. The Open Graph preview is public/social.png.
- See TEMPLATES.md for the five-way comparison and upstream attribution. MIT template terms are in LICENSE.md, with deployed icon and font licenses in public.

## Verification

The Python browser test needs Playwright and Chromium. It starts its own loopback server under /portfolio/. Set CHROME_PATH if using a system executable. Run after the static build.

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/browser.py
```

## GitHub Pages

The editable source lives on redesign/applied-ai. The existing GitHub Pages site serves the static files at the root of main. Publish only the reviewed contents of dist and retain .nojekyll. The public URL is https://sivashankar0398-cmyk.github.io/portfolio/.
