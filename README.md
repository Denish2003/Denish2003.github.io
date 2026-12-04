# Denish Patel Portfolio

Vite + React portfolio deployed through GitHub Pages from the generated `docs/` folder.

## Quick Start

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

The build output is written to `docs/` because this repository is configured for GitHub Pages.
The build also creates route entry points for `/work`, `/about`, and `/art`, plus
`docs/404.html`, so GitHub Pages can load the React router on direct visits and unknown
routes display an in-app not-found page.

## Project Structure

- `src/` - React application source.
- `src/main.jsx` - application entry point.
- `src/App.jsx` - route configuration and application shell.
- `src/data/content.js` - portfolio content, project metadata, timeline, and art inventory.
- `src/components/` - shared UI components.
- `src/pages/` - route-level pages.
- `src/remotion/` - Remotion compositions used by the hero animation.
- `public/images/` - source image assets copied into production builds.
- `public/papers/` - project PDFs linked from project cards.
- `docs/` - generated production build for GitHub Pages.

## Adding A Project Paper

1. Add the PDF to `public/papers/`.
2. Add a `paper` object to the matching project in `src/data/content.js`:

```js
paper: {
  label: 'Read paper',
  href: '/papers/file-name.pdf',
}
```

3. Run `npm run build` before publishing.
