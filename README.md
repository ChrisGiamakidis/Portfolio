# Portfolio

Terminal-style developer portfolio built with React, Vite, and Tailwind CSS. Type commands to explore projects, skills, and experience.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```sh
npm ci
npm run dev
```

## Build and preview

Create and locally preview the production build:

```sh
npm run build
npm run preview
```

Vite writes the production site to `dist/`.

## Continuous integration

GitHub Actions runs on pushes and pull requests targeting `main`. It installs the locked dependencies, checks for moderate-or-higher dependency vulnerabilities, and verifies the production build.

## Deploy

This is a static site; no application server is required. Configure your hosting provider with:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node.js version:** 20.19+ or 22.12+

Commit `package-lock.json` and use `npm ci` in CI or on the hosting provider to install the locked dependencies. The Vite configuration uses a relative asset base so the build can be served from a subpath as well as a domain root.
