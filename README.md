# Diogo Lopes — Portfolio

Personal portfolio built with **React** and **Vite**. Single page, light/dark theme, fully responsive and accessible.

## Getting started

Requires [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Start the dev server with hot reload      |
| `npm run build`   | Create the production build in `dist/`    |
| `npm run preview` | Serve the production build locally        |
| `npm run lint`    | Lint the code with oxlint                 |

## Editing the content

All text, links and projects live in one file: [`src/data/profile.js`](src/data/profile.js).
Change it and the whole site updates. Set a link to `''` to hide it.

## Project structure

```
src/
├── components/   # Header, Hero, About, Skills, Projects, Contact, Footer…
├── data/         # profile.js — all editable content
├── hooks/        # useTheme, useReveal, useActiveSection
├── index.css     # design tokens (light/dark), base styles, utilities
└── App.css       # component styles
```

## Deploying

Live site: **https://diogolpes.github.io/Portfolio_DiogoLopes/**

Every push to `main` triggers the workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml),
which lints, builds and publishes `dist/` to the `gh-pages` branch (served by GitHub Pages).
It can also be run manually from the repository's **Actions** tab.
The `gh-pages` branch is generated automatically — don't edit it by hand.

The build uses a relative base (`base: './'`), so the `dist/` folder also works on any other static host:
Vercel, Netlify, Cloudflare Pages…

## Tech

React 19 · Vite · self-hosted Inter and JetBrains Mono fonts (`@fontsource`) · plain CSS with design tokens.
