# Hansoo Seo — Personal Homepage

A personal homepage for the SWE2021 assignment. English is the default, with an optional Korean view. It includes About, Education, Interests, Experience, and Contact sections, with a white minimal design and responsive navigation.

## Files

- `index.html`: all personal content, section headings, and contact links
- `styles.css`: layout, colors, typography, and mobile/print styles
- `script.js`: Korean translations, language preference, mobile navigation, and current-section indicator
- `assets/`: original SVG illustration, favicon, and 1200 × 630 Open Graph image
- `tools/generate_social_card.py`: optional social-card generator (requires Pillow); not needed to view or deploy the site
- `404.html`: custom page-not-found screen for GitHub Pages
- `.nojekyll`: serves the files as a plain static site

## Run locally

No package installation or build step is needed. Open `index.html` in a browser, or serve this directory:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Edit

Edit the visible text in `index.html`. Email addresses appear both in the `mailto:` link and in its displayed text; update both together. The visual theme is controlled by the variables at the top of `styles.css`.

English copy is in `index.html`. Korean copy is in the `korean` object in `script.js`; preserve the matching `data-i18n` keys when editing. Korean uses concise, locally adapted wording and its own heading/paragraph layout instead of copying English line breaks. The selected language is saved locally when browser storage is available, and the page still works in English with JavaScript or browser storage disabled.

The supplied copy describes interests and confirmed activities, without adding an unconfirmed degree, enrollment year, project outcome, or external repository link. Experience includes ICONIC (drumming, performance direction, schedule/team coordination, equipment needs, and on-site operations) and the student council secretariat (external relations, partnerships, sponsorship discussions, and communication/schedule coordination). These responsibilities were supplied by the owner. Coursework project examples have been omitted at the owner's request.

The confirmed contact email is `shs42555@skku.edu`.

## Social sharing

The page declares `assets/og-image.png` as a 1200 × 630 Open Graph/Twitter image. Its absolute URL and the canonical URL assume deployment at `https://shs42555.github.io/`. If you deploy elsewhere, update these URLs in `index.html`.

The image is bundled locally, but external messenger previews can only retrieve it after the homepage and image are publicly deployed. A local preview does not verify an external messenger's crawler or cache.

Reference: [The Open Graph protocol](https://ogp.me/).

## Publish on GitHub Pages

1. Create a **public** repository named exactly `shs42555.github.io` in the `shs42555` GitHub account.
2. Place the contents of this directory at the repository root, including `.nojekyll`. Do not upload the ZIP file itself or put all files inside another folder.
3. In **Settings → Pages**, select **Deploy from a branch**, branch **main**, directory **/(root)**, and save.
4. Wait for the Pages build/deployment in **Actions** to finish successfully.
5. Open `https://shs42555.github.io` and check desktop/mobile layout, section navigation, email, and GitHub links.
6. In **Settings → General → Features**, ensure **Issues** is enabled for the peer-contribution stage.
7. Submit `https://github.com/shs42555/shs42555.github.io` on iCampus before the Step 1 deadline.

No hand-written Actions workflow is required with this branch-based Pages setup; GitHub manages the Pages build and deployment. If you later choose a custom Actions workflow, update the Pages source accordingly.

Reference: [GitHub Docs — Configuring a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Credits and AI assistance

The page layout, SVG illustration, and favicon were created for this homepage. No third-party website template, external font service, image service, framework, or JavaScript package is used. Personal details and interest descriptions were supplied by Hansoo Seo.

OpenAI Codex assisted with layout, HTML/CSS/JavaScript implementation, and checking the draft. The course's AI policy still applies; disclose the actual scope of assistance in any required report.
