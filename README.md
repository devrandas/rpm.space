# RPM.SPACE

A lightweight, responsive browser game portal.

## Features
- Five-column game grid on desktop; responsive two-column layout on mobile.
- Category filtering and game search.
- Light/dark theme with saved preference.
- Mobile hamburger navigation.
- Static HTML, CSS and JavaScript; no build step or backend required.

## Deploy
Deploy the repository root as a static site on Cloudflare Pages or any static hosting provider. No build command is required; output directory is the repository root.

## Add a game
Edit the `games` array in `app.js`. When a playable page is ready, set its status to empty/undefined and update the click handler to navigate to that game's path.
