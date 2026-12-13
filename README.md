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

The project showcase focuses on the DiskarTech mobile frontend and Laravel API, with direct repository links. Contact links open the existing Facebook profile or GitHub profile.

Technology logos are served locally from `src/assets/tech`, sourced from [Devicon](https://github.com/devicons/devicon). Its MIT license is preserved in `src/assets/tech/DEVICON-LICENSE.txt`. React Native uses the shared React atom logo alongside its label.

## Publish

The public footer counter uses a [Hits SVG badge](https://github.com/silentsoft/hits), keyed to `mogsss.github.io/mogoljohnlee`. It starts counting from installation, counts badge loads rather than unique people, and is shared across all portfolio routes. The image stays mounted during in-app navigation and theme changes. It only loads on `mogsss.github.io`, so localhost previews do not increase the tally. If Hits is unavailable, the footer displays “Visits unavailable” instead of inventing a number. This third-party service does not recover past traffic.

```sh
npm run deploy
```

The deployment script builds the site and publishes `dist` to the `gh-pages` branch. GitHub Pages serves it at `https://mogsss.github.io/mogoljohnlee/`. The Vite base path and BrowserRouter basename match this repository. `public/404.html` restores direct page URLs through a same-origin redirect.

Publishing uses `--add` to retain older hashed assets for visitors with an earlier page still open. The direct-page redirect requests a fresh app shell before restoring the requested URL. Keep `public/assets/hack4gov-team-C1_5iD0i.jpg` available for previously cached pages.
