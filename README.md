# Denish Patel Portfolio

Vite + React portfolio deployed to GitHub Pages with GitHub Actions.

## Quick Start

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

The build output is written to `docs/`. The GitHub Actions workflow builds and deploys this
output when changes are pushed to `main`; generated files are ignored and should not be committed.

## Project Structure

- `src/` - React application source.
- `src/data/content.jsx` - portfolio content, project metadata, timeline, and art inventory.
- `src/components/` - shared UI components.
- `src/pages/` - route-level pages.
- `public/images/` - source image assets copied into production builds.
- `public/papers/` - project PDFs linked from project cards.
- `.github/workflows/pages.yml` - production build and GitHub Pages deployment.

## Adding A Project Paper

1. Add the PDF to `public/papers/`.
2. Add a `paper` object to the matching project in `src/data/content.jsx`:

```js
paper: {
  label: 'Read paper',
  href: '/papers/file-name.pdf',
}
```

3. Run `npm run build` before publishing.
