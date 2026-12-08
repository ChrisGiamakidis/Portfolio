<div align="center">

# `~/portfolio $` Christos Giamakidis Kiosses

**A terminal-style developer portfolio. Type commands to explore my projects, skills and experience.**

[![Live Demo](https://img.shields.io/badge/live%20demo-giamakidis--portfolio.vercel.app-00ff9c?style=for-the-badge&logo=vercel&logoColor=white&labelColor=050505)](https://giamakidis-portfolio.vercel.app/)

![Preview](public/screenshot.png)

</div>

---

## About

Most portfolios are a scroll of cards. This one is a shell.

Instead of navigating menus, visitors type commands into an interactive terminal to learn about me: who I am, what I have built, the technologies I work with and where I have worked. It is a static single-page app with no backend, so it loads fast and is simple to host anywhere.

> Not sure where to start? Open the [live site](https://giamakidis-portfolio.vercel.app/) and type `help`.

## Features

- **Interactive terminal UI** with a command prompt, command output and a familiar shell feel
- **Explore my background by command**: projects, skills, experience and contact info
- **Responsive**, usable on desktop and mobile
- **Static and lightweight**: no backend, no database, no API keys
- **Self-hosted fonts** (IBM Plex Mono via `@fontsource`), so there are no external font requests
- **Zero platform lock-in**: a standard Vite project that deploys anywhere that serves static files

## Tech Stack

| Area | Tools |
| --- | --- |
| Framework | [React](https://react.dev/) |
| Build tool | [Vite](https://vitejs.dev/) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) + PostCSS |
| Typography | [IBM Plex Mono](https://fontsource.org/fonts/ibm-plex-mono) via `@fontsource` |
| Hosting | [Vercel](https://vercel.com/) |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm (bundled with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/ChrisGiamakidis/Portfolio.git
cd Portfolio

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Then open the local URL Vite prints in your terminal (usually `http://localhost:5173`).

### Available Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Creates an optimized production build in `dist/` |
| `npm run preview` | Serves the production build locally for a final check |

## Project Structure

```text
Portfolio/
├── public/              # Static assets (e.g. profile.jpg)
├── src/                 # React components, styles and portfolio content
├── index.html           # App entry point
├── tailwind.config.js   # Tailwind configuration
├── postcss.config.js    # PostCSS configuration
├── vite.config.js       # Vite configuration
└── package.json
```

## Connect

[![GitHub](https://img.shields.io/badge/GitHub-ChrisGiamakidis-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/ChrisGiamakidis)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Christos_Giamakidis_Kiosses-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/christos-giamakidis-kiosses)

## License

Released under the [MIT License](LICENSE). Feel free to fork it and make it your own. A credit link back is appreciated but not required.

---

<div align="center">

Built with React, Vite and a lot of `npm run dev`.

</div>