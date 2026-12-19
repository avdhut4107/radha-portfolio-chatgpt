# Radha Upadhaye

[Open the portfolio](https://radha-portfolio-production.up.railway.app) · [Download the résumé](https://radha-portfolio-production.up.railway.app/Radha-Upadhaye-Resume.pdf)

![Portfolio theme preview with the illustrated avatar](docs/preview.png)

This single-page portfolio presents Radha’s first year at MIT Academy of Engineering, her interest in UI/UX and her national-level badminton experience.

## Explore the site

- Select the floating code key to open a small terminal. Type `help`, `about`, `skills`, `projects`, `journey`, `contact`, `github`, `clear` or `exit`. Commands only read local portfolio data.
- Pick a skill key to explore what Radha is studying.
- Filter and run [Focus Fern](src/focus.jsx), [Rally Point](src/rally.jsx) and [Hue Garden](src/hue.jsx). All three are practice projects included in this repository.
- Use the moon or sun button to change themes. Pause motion using the button at the bottom right of the introduction. The page respects reduced-motion preferences and has a CSS fallback for WebGL.
- The contact form validates the visitor’s details and prepares a Gmail or email-app draft. The visitor chooses when to send. No contact form data is stored on the server.

The deployed site uses a portrait supplied separately. For a local portrait, place a WebP image at `art/radha-portrait.webp` before starting the build. Without this file, the project uses the illustrated avatar.

## Run locally

Use Node.js 22.12 or newer and npm. The project uses Vite, React and Three.js.

```sh
npm ci
npm run dev
```

## Build and verify

```sh
npm run build
npm test
node tests/check.mjs
npm start
```

The browser checks require an installed Chrome browser. Set `BROWSER_CHANNEL=msedge` to use Edge or `SITE_URL` to check a deployed build. By default the checks run their own local server. They exercise the demo controls, mobile menu, terminal, download and draft preparation. They do not send email.

The build converts original [artwork](docs/artwork.md) into WebP and creates Brotli-compressed JavaScript and CSS. The production server serves the `dist` directory, reads Railway’s `PORT` variable and responds to `/health`. Locally the default port is 3000.

## Update content

Edit the navigation, project information, skill descriptions and contact links in [src/data.js](src/data.js). The introduction, background and academic timeline live in [src/main.jsx](src/main.jsx). Replace [the PDF](public/Radha-Upadhaye-Resume.pdf) when the résumé changes.
