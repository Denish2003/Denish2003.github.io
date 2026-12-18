# Denish Patel · Portfolio

A React and Vite portfolio for software engineering, product design, research, and visual art. The site includes interactive case studies, a project index, an art gallery, and an embedded PDF reader.

## Getting started

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To verify a change, run

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run preview
```

## Repository map

| Location | Purpose |
| --- | --- |
| `src/App.jsx` | Application shell, routing, and route transitions |
| `src/pages/` | Page and case study implementations |
| `src/components/` | Shared interface and interaction components |
| `src/data/` | Portfolio content, project IDs, previews, and metadata |
| `src/styles/` | Shared styles and responsive rules |
| `public/` | Assets served directly, including project media and PDFs |
| `design/` | Optional local design references and prototype sources (ignored by Git) |
| `scripts/` | Optional media preparation and prototype rendering tools |
| `tests/` | Content, asset, and route metadata checks |

## Updating content

Edit `src/data/content.js` for projects, experience, and gallery entries. Project IDs live in `src/data/project-ids.js`. Add interactive preview images in `src/data/project-previews.js`. Case studies are registered in `src/pages/CaseStudy.jsx` and the route ID list.

Place downloadable PDFs in `public/papers/` and reference their root-relative paths in project metadata. Run the checks after changing content or assets.

## Media tools

The site uses checked-in display assets. Regeneration is optional.

- `node scripts/optimize-media.mjs` regenerates gallery thumbnails and the portrait using FFmpeg.
- `python3 scripts/prepare-acmu-artifacts.py` uses Pillow and Poppler's `pdfimages` to prepare ACMU display assets.
- `node scripts/render-acmu-screens.mjs` captures the ACMU design prototype using Chrome on macOS. Set `CHROME_PATH` to override the browser executable.

The optional scripts use local originals and prototypes in `design/`, which is excluded from Git. Supply those files locally before regenerating assets. The checked-in display assets are sufficient to run and build the site.

## Deployment

The GitHub Pages workflow runs the checks and builds the site on pushes to `main`. Vite writes the generated site to `docs/`, including route entry points and a 404 fallback. The workflow uploads that directory as a Pages artifact. Build output is ignored by Git.
