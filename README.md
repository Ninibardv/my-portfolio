# My work into folders

Portfolio and CV site of Nini Bardavelidze: product designer, frontend and iOS developer.

Vite + React + TypeScript, React Router, Motion, Lenis, CSS Modules. The design spec is in `docs/HANDOFF.md` and the mockups are in `docs/design/`.

## Run

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve dist/ locally
npm run lint
```

## Replace placeholder content

- Copy lives in `src/content/*.ts`. Text in `[BRACKETS]` is placeholder copy.
- Photos go in `images-src/` (see its README). Run `npm run images` to write AVIF + WebP files to `public/images/`. Then reference them without an extension, e.g. `'/images/projects/design-01/cover'`.
- Put the CV PDF at `public/cv.pdf`.
- Regenerate `public/og.png` (1200×630 share image) once the badge photo is in.

## Environment

| Variable | Where | What |
| --- | --- | --- |
| `VITE_FORMSPREE_ID` | `.env.local` and the host | Formspree form id for the contact letter. Without it, the letter opens a mailto. |
| `VITE_SITE_URL` | `.env` and the host | Public URL, no trailing slash. Makes the share-preview image URL absolute. |

## Deploy

This is a single-page app: every path must serve `index.html`. `vercel.json` sets this up for Vercel and `public/_redirects` for Netlify.
