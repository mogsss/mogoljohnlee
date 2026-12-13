# John Lee Mogol — Portfolio

A responsive React portfolio with a navy and mint theme, self-hosted Poppins typography, original profile photography, selected web and mobile work, project filters, and accessible project dialogs.

## Local development

```sh
npm ci
npm run dev
```

Open `http://localhost:5173/mogoljohnlee/`. In PowerShell with script execution disabled, use `npm.cmd` instead of `npm`.

## Validate

```sh
npm run lint
npm run build
npm test
```

Browser tests run against the production preview server. Windows uses installed Microsoft Edge. Elsewhere, install Chromium with `npx playwright install chromium`. Override the browser channel with `PLAYWRIGHT_BROWSER_CHANNEL` if needed.

## Content

- `src/Portfolio.jsx`: home, about, work, contact, and shared sections.
- `src/projects.js`: curated project descriptions, technology tags, and repository links.
- `src/index.css`: responsive layout and design tokens.
- `src/assets/john-lee.jpg`: optimized original profile photograph.

DiskarTech frontend and backend are featured as the latest work verified in December 2026. Earlier projects retain their original previews. Contact links open the existing Facebook profile or GitHub profile.

## Publish

```sh
npm run deploy
```

The deployment script builds the site and publishes `dist` to the `gh-pages` branch. GitHub Pages serves it at `https://mogsss.github.io/mogoljohnlee/`. The Vite base path and BrowserRouter basename match this repository. `public/404.html` restores direct page URLs through a same-origin redirect.
