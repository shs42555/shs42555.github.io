# Hansoo Seo's homepage

Personal homepage for SWE2021, with English and Korean text.

Live site: https://shs42555.github.io/

## Run locally

Open `index.html` in a browser. For an HTTP preview with Python 3:

```sh
python -m http.server 8000
```

Then open http://localhost:8000. No packages or build step are required.

## Edit

- `index.html`: page structure, English text, and contact details.
- `script.js`: Korean translations, language switching, navigation, and email copying.
- `styles.css`: layout and appearance.
- `assets/connections.svg` and `assets/connections-ko.svg`: English and Korean interest diagrams.
- `404.html`: missing-page screen.

Keep the translations and diagram alternative text in sync when changing content.
Email copying uses the browser clipboard API; if it is unavailable, the page asks visitors to copy the visible address manually.

## Deploy

Push changes to `main`. GitHub Pages publishes the site automatically.
Check the `pages build and deployment` run in the repository's Actions tab after pushing.
