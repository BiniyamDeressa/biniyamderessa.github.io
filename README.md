# Biniyam Deressa · Academic website

[Visit the website](https://biniyamderessa.github.io/) · [Publications](https://biniyamderessa.github.io/publications/) · [Interactive matrix example](https://biniyamderessa.github.io/insights/#matrix)

Research in trustworthy AI, applied and post-quantum cryptography, and verifiable computing at the University of Waterloo.

The site uses Astro with local fonts, three intersecting orbits drawn in SVG, KaTeX and a searchable bibliography. The interactive examples illustrate private averages and checking a matrix product with visible inputs. They do not implement cryptographic protocols.

## Deployment

The source lives on `main`. GitHub Pages serves the tested static files from the root of `gh-pages`. Pushing source alone leaves the live site unchanged.

To publish a revision from the repository root, use Node.js 24 and Git with the repository owner's sign-in. Run these commands in order, stopping on any error.

```sh
npm ci
npm run build
npm test
node tests/browser.mjs
git push https://BiniyamDeressa@github.com/BiniyamDeressa/biniyamderessa.github.io.git main
node tests/publish.mjs
```

The publish command requires a clean source checkout matching the remote main branch. It creates a commit containing the contents of `dist` and pushes it to `gh-pages` without force. Check the [Pages deployment](https://github.com/BiniyamDeressa/biniyamderessa.github.io/actions) and verify the live site after publishing.

The optional manual workflow is for a future switch to GitHub Actions as the Pages source. Leave it unused while publishing from the branch.

## Local preview

Use Node.js 24 LTS and npm. Run `npm ci`, then `npm run dev` and open the address printed in the terminal. For a production preview run `npm run build`, `npm test` and `npm run preview`. The site uses root-relative paths and needs an HTTP server. After building, `node tests/browser.mjs` runs the interaction checks with Microsoft Edge installed. Use BROWSER_CHANNEL=chrome for Chrome.

## Editing

- Edit src/data.js to change profile links, research directions, ideas and papers. Include only public records. Add optional `code` and `pdf` URL fields to a paper to show links on both Projects and Publications. Put any authorized local article files in public/papers/ and use URLs beginning with /papers/. Keep IDs unique and stable. The publication list and selected CV entries update from the same data.
- The CV is a short public record. The download button serves public/Biniyam-Deressa-CV.pdf. After changing the CV or hero, run `npm run build`, `node tests/assets.mjs`, then `npm run build` again. Inspect public/share.png and the PDF before committing. Add further credentials only after verification.
- To publish an essay, add a page in src/pages/insights/, import Frame from '../../Frame.astro' and Formula from '../../Math.astro', then use `<Frame page="Insights"><h1>Title</h1><Formula tex="C = AB" display /></Frame>`. Add a record with title, date (YYYY-MM-DD) and path (e.g. /insights/my-essay/) to articles in src/data.js. Remove its idea from the forthcoming list. Published records appear in Insights, RSS and the sitemap. The current ideas have no article URLs.
- The homepage is src/pages/index.astro. Shared layout and colors are in src/Frame.astro and src/site.css. Keep the canonical site URL in astro.config.mjs in sync with tests/check.mjs if changing domains.

## Profiles and testing

Replace src/portrait.png to update the homepage portrait. Astro generates a WebP version for the site. The Google Scholar link runs a search for the author and coauthor. Once a personal profile is confirmed, replace the search URL and update the search labels on Home, Publications and Contact.

The site uses a production build for automated tests. Run `npm test` after building. The browser suite checks navigation, keyboard behavior, theme persistence and filters at five widths and runs axe on all seven pages in both themes at desktop and mobile widths. GitHub Actions installs Chromium and runs these checks before deploying. Automated checks cover only a subset of accessibility requirements.

## Records used

[IBET Momentum Fellow biography](https://ibetphd.ca/stories/biniyam-deressa/) provides the earlier degrees, network engineering background and fellowship.


[ORCID](https://orcid.org/0000-0002-9612-8695) · [Waterloo dissertation](https://hdl.handle.net/10012/23667) · [Waterloo contact notice](https://uwaterloo.ca/electrical-computer-engineering/events/phd-defence-notice-towards-trustworthy-federated-learning) · [zkExp](https://doi.org/10.62056/ahsg893y6) · [zkMaP](https://doi.org/10.62056/angy11fgx) · [TrustBandit](https://doi.org/10.1109/INFOCOMWKSHPS61880.2024.10620802).

The summaries are original descriptions of public work. No confidential results, private files, analytics or credentials are needed.
