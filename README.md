# Portfolio — Aryan Bhavsar

Personal portfolio site. Built with React, Vite and Tailwind CSS, with
scroll animations via Framer Motion.

**Live:** [add your deployed URL here]

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Building for production

```bash
npm run build
npm run preview
```

The production build is written to `dist/`.

## Structure

```
src/
├── components/     page sections (Hero, About, Technologies, Experience, Projects, Contact)
├── constants/      all page content lives here — edit index.js to update the site
└── assets/         images
```

All text content is in `src/constants/index.js`. To update the site,
edit that file rather than the components.

## Stack

React 18 · Vite 6 · Tailwind CSS 3 · Framer Motion
