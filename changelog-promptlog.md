# Money From The Future Changelog + Prompt Log

Purpose: keep a lightweight running history of what we changed, why we changed it, what counts as done, and what was verified. Update this file after each feature slice so the repo carries the project memory with it.

## How To Update This File

For every feature, add:

- Date
- User prompt or request summary
- Decision made
- Files changed
- Acceptance criteria
- Verification performed
- Known limits or next work

## Current Project Direction

- Source of truth is `/Users/m/Code/moneyfromthefuture.com`.
- The root `index.html` is the main catalog page.
- Individual product pages live in `investment-art/`.
- The site is a Jekyll-powered static site for GitHub Pages.
- GitHub Pages deployment uses `.github/workflows/pages.yml`.
- Artwork/product data lives in `_artworks/*.md`.
- Jekyll generates individual product pages into `/investment-art/*.html`.
- Current public target URL is `https://planetarycouncil.github.io/moneyfromthefuture.com/`.
- One artwork family equals one buyer-facing product page.
- Buyer-facing catalog avoids variants to reduce decision fatigue.
- Canvas prints use a `USD 100` baseline by default, with hardcoded `EUR 90` and `GBP 80` display/checkout conversions.
- Basket state uses `localStorage`, not cookies, `sessionStorage`, or backend sessions.
- Catalog tiles use `preview_image` (`WEB`) while product pages use `image` (`THIS`).

## Global Acceptance Criteria

- Root catalog at `/index.html` shows all artwork families and links to product pages.
- Each individual artwork page lives under `/investment-art/`.
- Each artwork page shows one selected image for that family.
- Each artwork page can add its canvas print to the basket.
- Basket supports multiple different designs.
- Basket supports multiple quantities of the same design.
- Basket persists while navigating between pages and after refresh.
- Basket checkout calculates the selected-currency total from the USD baseline.
- PayPal checkout reflects the selected currency and full basket total.
- Forward-order email includes artwork titles, quantities, subtotals, total, buyer email, and address.
- Product pages include previous / catalog / next navigation for browsing.
- Generated product pages remain maintainable through Jekyll layouts and `_artworks/*.md`.
- No rounded corners in the shop UI unless explicitly reintroduced.

## Changelog

### 2026-12-02 - 1 BTC Experiment Title and Auction Refresh

Request summary:
User asked for the experiment title to exactly match the name printed on the auction listing, for the listing image to be centered, and for the confusing sats-price commentary to be removed.

Decision:
Use `I Could Be Yours for 1 Night, the Price Is 1 BTC` as the consistent title across page metadata, hero, auction details, and footer data. Simplify the auction section to a centered listing image with factual auction copy and no sats commentary.

Files changed:
- `experiments/i-could-be-yours-for-1-night/index.html`
- `_data/experiments.yml`
- `tests/experiments.test.mjs`
- `changelog-promptlog.md`

Acceptance criteria:
- The title matches the text printed on the auction listing.
- The listing image is centered.
- The page no longer says `Priced In Bitcoin, Offered In Sats` or describes offers in sats.

Verification:
- Ran `node --test tests/experiments.test.mjs`: 5 tests passed.
- Ran `npm run build`: Jekyll production build passed.

### 2026-12-02 - Astral Pirate Paragraph Link

Request summary:
User asked for the `Astral Pirate Hacker Ninja` author text on artwork 09 to link to its Paragraph post.

Decision:
Use the existing Markdown-rendered author description to add one direct external link without changing the product title or catalog data.

Files changed:
- `_artworks/09-astral-pirate.md`
- `tests/content-artworks.test.mjs`
- `changelog-promptlog.md`

Acceptance criteria:
- The Astral Pirate author description links to the supplied Paragraph post.
- Artwork title, product URL, and basket data remain unchanged.

Verification:
- Ran the focused Astral Pirate content regression test successfully.
- Full `npm test` is currently blocked by a separate uncommitted artwork 46 preview-image rename: its record references the deleted `46-iceland-eclipse-v3-1000-v2-SUPER-GOOD-WEB.png` while an untracked `.jpg` replacement exists.

### 2026-11-26 - Experiments: I Could Be Yours For 1 Night, The Price Is 1 BTC

Request summary:
Add the performative artwork "I could be yours for 1 night, the price is 1 BTC" as the second experiment. Link the short film (YouTube), the Scarce City auction (Pepe.X at Bitfest) and the terms repo (`PlanetaryCouncil/terms-and-conditions`). Use the auction page screenshot, trimmed to the listing only, as a JPG.

Decision:
Standalone page at `/experiments/i-could-be-yours-for-1-night/` in the same palette as the first experiment, with styles scoped under `.icb`. The page is built around three doors (film, auction, terms). The YouTube embed uses `youtube-nocookie.com` with a plain fallback link. The terms are summarised file by file from the repo's v0.11 draft, and the page links to the repo rather than restating it. The photos were converted from WebP to JPG (max 1400–1600px). The auction screenshot was cropped above "More from Pepe.X at Bitfest" and kept at its native 385px width. The social/thumbnail image is a 1200x630 crop in `images/`.

Files changed:
- `experiments/i-could-be-yours-for-1-night/index.html`
- `experiments/i-could-be-yours-for-1-night/*.jpg` (artwork, three details, bottom-edge detail, auction listing)
- `images/i-could-be-yours-WEB.jpg`
- `_data/experiments.yml`
- `tests/experiments.test.mjs`
- `tests/smoke/build.test.mjs`
- `changelog-promptlog.md`

Acceptance criteria:
- The footer and `/experiments/` list both experiments, newest first.
- The page links the auction, the terms repo and the video, and embeds the video.
- Every local image referenced by an experiment page exists.

Verification:
- `npm run verify` and a local preview (see the session notes for this change).

Known limits / next work:
- The auction screenshot is a point-in-time capture (November 2026) and will drift from the live listing.
- The terms summary reflects draft v0.11. Update it if the repo changes materially.

### 2026-11-24 - Experiments: Self-Signed Artwork

Request summary:
Publish the self-signed artwork write-up (a painting whose SHA-256 starts with the hex number painted on it, and which is also a ZIP of its own source) on Money From The Future at `/experiments/self-signed-artwork/`, in the shop's palette, and add an "Explore the experiments" section near the bottom of every page.

Decision:
Experiments are listed in `_data/experiments.yml` (newest first). The shared footer shows up to three of them between the social links and the footer bar, and the footer nav links to a new `/experiments/` index. The write-up is a standalone page with its styles scoped under `.ssa`; its scripts sit in `{% raw %}` blocks so Liquid leaves them alone. The signed PNG is served from the page's folder as a static file. Its bytes are the artwork, so it must never be re-encoded, resized or optimised; the social/thumbnail image is a separate JPEG in `images/`.

Files changed:
- `experiments/index.html`
- `experiments/self-signed-artwork/index.html`
- `experiments/self-signed-artwork/singularity-studio.fdbf223d.png`
- `images/self-signed-artwork-WEB.jpg`
- `_data/experiments.yml`
- `_layouts/default.html`
- `shop.css`
- `tests/experiments.test.mjs`
- `tests/smoke/build.test.mjs`
- `changelog-promptlog.md`

Acceptance criteria:
- `/experiments/self-signed-artwork/` renders in the shop palette with square corners.
- The page downloads the PNG, hashes it in the browser and reports it valid (SHA-256 starts with `fdbf223d`).
- The in-page miner finds a self-describing sentence and the shown digest matches.
- Every page's footer shows "Explore the experiments" and the footer nav links to `/experiments/`.
- The built PNG is byte-identical to the source.

Verification:
- `npm run verify`: unit tests and Jekyll build smoke pass, including the new checks (PNG hash still starts with its Signature chunk, built PNG byte-identical, experiment pages emitted, og:image set).
- Local preview at `http://localhost:4000/experiments/self-signed-artwork/`: verifier reported valid; miner found a 5-digit match at about 13 MH/s; no horizontal scroll at 1024px or 375px; footer strip and `/experiments/` page checked visually.

Known limits / next work:
- The proof only holds for the exact bytes; a CDN or tool that recompresses PNGs would break it (the smoke test guards the Jekyll step only).

### 2026-11-19 - Bitfest In-Person Limited Series

Request summary:
User wants Bitfest to be sold in person in Manchester as a limited series of 42, with any remaining pieces offered on the website later. The page must not offer an add-to-basket action.

Decision:
Mark artwork 49 as an in-person release in its artwork data. The shared product layout replaces basket controls with the availability notice only for flagged releases, leaving checkout unchanged for every other artwork.

Files changed:
- `_artworks/49-bitfest.md`
- `_layouts/artwork.html`
- `shop.css`
- `tests/content-artworks.test.mjs`
- `tests/site-markup.test.mjs`
- `changelog-promptlog.md`

Acceptance criteria:
- Bitfest says it is a limited series of 42 sold in person in Manchester.
- Bitfest says remaining pieces will be offered on the website.
- Bitfest has no add-to-basket or view-basket controls.
- Other artwork pages retain normal basket controls.

Verification:
- Ran `npm run verify`: 84 Node tests passed, plus the Jekyll production build smoke test passed.

### 2026-08-19 - Purchased Order Summary After Payment

Request summary:
User wanted the post-payment basket area to summarize what was purchased instead of saying `Basket cleared after payment`, and to remove the unnecessary `Clear basket` action after checkout.

Decision:
When payment success is visible, render the saved success snapshot in the left basket panel as a purchased-order summary while keeping the live basket cleared. Keep the right checkout panel minimal with only the payment-success confirmation and order-status message.

Files changed:
- `investment-art/basket.html`
- `shop.js`
- `tests/site-markup.test.mjs`
- `changelog-promptlog.md`

Acceptance criteria:
- After successful checkout, the left basket panel shows the purchased item summary.
- The paid-order summary label uses `Paid` rather than `Purchased`.
- The right checkout panel does not duplicate the order lines and total.
- The post-payment view does not show `Basket cleared after payment`.
- The post-payment view hides the `Clear basket` button.
- The live basket count can remain zero because checkout has completed.

Verification:
- Ran `npm run verify`: 82 Node tests passed, plus the Jekyll production build smoke test passed.

### 2026-08-19 - PayPal Currency Switch Cache

Request summary:
User reported that the first currency selection works, but the second currency selection makes the PayPal checkout button show `PayPal button could not load.`

Decision:
Load the PayPal SDK once per currency with a currency-specific namespace, cache the loaded SDK promise, and reuse it on later currency switches instead of removing scripts and deleting namespaces.

Files changed:
- `shop.js`
- `tests/site-markup.test.mjs`
- `changelog-promptlog.md`

Acceptance criteria:
- Switching currency can reuse an already-loaded PayPal SDK instance for the selected currency.
- `USD`, `EUR`, and `GBP` do not fight over the same PayPal global namespace.
- PayPal scripts and namespaces are not deleted during ordinary currency switching.
- Basket totals and PayPal order creation continue using the selected currency.
- A regression test guards the cached currency-specific PayPal SDK namespace behavior.

Verification:
- Ran `npm run verify`: 82 Node tests passed, plus the Jekyll production build smoke test passed.

Follow-up:
The first cache implementation left a stray `paypalSdkCurrency` assignment after the variable was removed. Because `shop.js` is a JavaScript module, that undeclared assignment caused a runtime `ReferenceError` and prevented PayPal from rendering. Removed the stray assignment and added a regression assertion for it.

### 2026-08-19 - PayPal Card Form Contrast

Request summary:
User reported that text near the bottom of the PayPal debit/card checkout form was too dark against the green checkout background.

Decision:
Give the PayPal smart-button/card container a light paper-colored panel and light color scheme so embedded PayPal card-field text remains readable when the card form expands.

Files changed:
- `shop.css`
- `tests/site-markup.test.mjs`
- `changelog-promptlog.md`

Acceptance criteria:
- PayPal/card checkout text has readable contrast on the checkout page.
- The checkout card keeps the existing Money From The Future visual direction.
- No rounded corners are introduced.
- A regression test guards the readable PayPal panel styling.

Verification:
- Ran `npm run verify`: 81 Node tests passed, plus the Jekyll production build smoke test passed.

### 2026-08-18 - Artwork 46 Iceland Eclipse

Request summary:
User added artwork 46 with explicit source and preview filenames, title, and author description.

Decision:
Create a new Jekyll artwork record using the provided final source image and provided `WEB` preview image exactly as named.

Files changed:
- `_artworks/46-iceland-eclipse.md`
- `images/46-iceland-eclipse-v3-1000-v2-SUPER-GOOD.png`
- `images/46-iceland-eclipse-v3-1000-v2-SUPER-GOOD-WEB.png`
- `changelog-promptlog.md`

Acceptance criteria:
- Artwork 46 appears in the Jekyll artwork collection.
- The product page title is `Iceland Eclipse`.
- The author description is `Limited edition of 1000, that's why the number.`
- The page references the provided full source image and provided `WEB` preview image.
- The descriptions are based on the visible artwork and include investment-art language.

Verification:
- Ran `npm run verify`: 80 Node tests passed, plus the Jekyll production build smoke test passed.

### 2026-07-19 - Artwork 45 Palestine Auction

Request summary:
User added a new design numbered 45 and asked to add it to the site.

Decision:
Use the new PNG as the full-resolution artwork source, generate a compressed `WEB` JPG for catalog/social use, and create artwork 45 with image-based descriptions.

Files changed:
- `_artworks/45-palestine-auction.md`
- `images/45-palestine-auction.png`
- `images/45-palestine-auction-WEB.jpg`
- `changelog-promptlog.md`

Acceptance criteria:
- Artwork 45 appears in the Jekyll artwork collection.
- The product page references the full source PNG.
- The catalog/homepage can use the lighter `WEB` preview image.
- The descriptions are based on the visible artwork and include investment-art language.

Verification:
- Ran `npm run verify`: 80 Node tests passed, plus the Jekyll production build smoke test passed.

### 2026-07-10 - Artwork 44 Artizen Season 6 Thank You

Request summary:
User added a new design and asked for the usual product data, description and web version.

Decision:
Use the new PNG as the full-resolution artwork source, generate a compressed `WEB` JPG for catalog/social use, and create artwork 44 with image-based descriptions.

Files changed:
- `_artworks/44-artizen-season-6-thank-you.md`
- `images/44-artizen-season-6-thank-you.png`
- `images/44-artizen-season-6-thank-you-WEB.jpg`
- `changelog-promptlog.md`

Acceptance criteria:
- Artwork 44 appears in the Jekyll artwork collection.
- The product page references the full source PNG.
- The catalog/homepage can use the lighter `WEB` preview image.
- The descriptions are based on the visible artwork and include investment-art language.

Verification:
- Ran `npm run verify`: 80 Node tests passed, plus the Jekyll production build smoke test passed.

### 2026-07-09 - Disable Full-Resolution Download Link

Request summary:
User wants product pages focused on purchasing the canvas rather than opening the full-resolution source artwork.

Decision:
Wrap the source-link block in a Jekyll Liquid comment. This prevents the link and URL from being emitted into public HTML while keeping the implementation easy to restore later.

Files changed:
- `_layouts/artwork.html`
- `tests/site-markup.test.mjs`
- `changelog-promptlog.md`

Acceptance criteria:
- No full-resolution source link is visible on artwork pages.
- The disabled link is not emitted into the generated HTML.
- The 3D viewer can continue using the high-resolution texture internally.
- A regression test guards the intentionally disabled state.

Verification:
- Ran `npm run verify`: 80 Node tests passed, plus the Jekyll production build smoke test passed.
- Confirmed the generated artwork HTML contains neither the source-link text nor its CSS class.

### 2026-07-09 - Energy Consultant 42 and Treegens Migration

Request summary:
User added Energy Consultant as artwork 42 and migrated Treegens from 42 to 43.

Decision:
Create a new image-grounded product record and `WEB` preview for Modern Energy Consultant. Preserve the Treegens descriptions while moving its artwork identity, full-resolution image, preview image and public slug consistently to 43.

Files changed:
- `_artworks/42-energy-consultant.md`
- `_artworks/43-treegens.md`
- `images/42-energy-consultant-WEB.jpg`
- `images/43-treegens-WEB.jpg`
- `changelog-promptlog.md`

Acceptance criteria:
- Artwork 42 is Modern Energy Consultant and references matching `42` image files.
- Artwork 43 is Treegens and references matching `43` image files.
- Artwork ordering remains unique and contiguous from 1 through 43.
- Both new product URLs build successfully with lightweight previews and full-resolution sources.

Verification:
- Ran `npm run verify`: 80 Node tests passed, plus the Jekyll production build smoke test passed.

### 2026-07-09 - Artworks 41 and 42

Request summary:
User supplied two new artwork files and asked for product pages with basic search-friendly descriptions based on the actual images.

Decision:
Add both artworks directly to the Jekyll collection with concise artist copy and richer three-paragraph descriptions. Create lightweight 2:1 `WEB` previews while preserving the supplied `THIS` files as full-resolution sources.

Files changed:
- `_artworks/41-magic-people-collective.md`
- `_artworks/42-treegens.md`
- `images/41-magic-people-collective-WEB.jpg`
- `images/42-treegens-WEB.jpg`
- `changelog-promptlog.md`

Acceptance criteria:
- The catalog contains 42 artwork families in contiguous order.
- `/investment-art/41-magic-people-collective.html` and `/investment-art/42-treegens.html` build successfully.
- Catalog and social previews use the lightweight `WEB` files.
- Individual product pages use the full-resolution `THIS` files.
- Both artwork pages contain descriptions grounded in their visible imagery.

Verification:
- Ran `npm run verify`: 80 Node tests passed, plus the Jekyll production build smoke test passed.

### 2026-07-06 - Full-Resolution Source Links

Request summary:
User asked whether each artwork page should offer a way to open or download the full-resolution file, while avoiding cannibalizing canvas print sales.

Decision:
Add a quiet text link below the product specs rather than a prominent CTA. The purchase box remains focused on buying the canvas print, while the full-resolution source image is still available for collectors, transparency, and practical workflows.

Files changed:
- `_layouts/artwork.html`
- `shop.css`
- `tests/site-markup.test.mjs`
- `changelog-promptlog.md`

Acceptance criteria:
- Each artwork page links to the full-resolution `image` file.
- The link opens in a new tab.
- The link is visually secondary to the basket / purchase actions.
- Tests guard that the source link remains wired to `texture_url`.

Verification:
- Ran `npm run verify`: 80 Node tests passed, plus the Jekyll production build smoke test passed.

### 2026-07-01 - Social Preview Cards

Request summary:
User asked to enable preview images for artwork pages and the homepage using modern Open Graph and Twitter card tags, with preview text including investment-art language.

Decision:
Add social preview metadata in the shared Jekyll default layout so every page inherits canonical URLs, Open Graph tags, and Twitter `summary_large_image` cards. Artwork pages use their own `preview_image` first, while non-art pages fall back to a site-level preview image.

Files changed:
- `_config.yml`
- `_layouts/default.html`
- `tests/site-markup.test.mjs`
- `tests/smoke/build.test.mjs`
- `changelog-promptlog.md`

Acceptance criteria:
- Homepage has a concrete social preview image.
- Artwork pages use their artwork `preview_image` for social sharing.
- Social descriptions include the added higherdimensional / investment-art sentence.
- Twitter card metadata is present with site and creator handles.
- Build smoke tests fail if the homepage social image falls back to an empty `/images/` URL.

Verification:
- Ran `npm run verify`: 79 Node tests passed, plus the Jekyll production build smoke test passed.

### 2026-07-01 - Linked Author Descriptions

Request summary:
User asked to allow links inside `description_author`, for example a CNN source link in the author/context note.

Decision:
Render `description_author` through Jekyll `markdownify` on artwork pages, so Markdown links in front matter become clickable links while the source content stays easy to edit.

Files changed:
- `_layouts/artwork.html`
- `shop.css`
- `tests/site-markup.test.mjs`
- `changelog-promptlog.md`

Acceptance criteria:
- `description_author` supports Markdown links.
- Existing plain-text author descriptions still render normally.
- Links inherit the current visual style and have readable underlines.
- Tests guard that the artwork layout keeps Markdown rendering enabled for author descriptions.

Verification:
- Ran `npm test`: 78 Node tests passed.

### 2026-07-01 - Dual Artwork Descriptions

Request summary:
User asked to display both artwork descriptions one underneath another for more visible page content and SEO value.

Decision:
Render `description_ai_v2` first, then the original `description_ai` below it with a subtle divider. Keep meta descriptions preferring `description_ai_v2` to avoid bloated duplicate meta copy.

Files changed:
- `_layouts/artwork.html`
- `shop.css`
- `tests/site-markup.test.mjs`
- `changelog-promptlog.md`

Acceptance criteria:
- Artwork pages show both descriptions when both fields exist.
- The original description appears below the v2 description.
- The second block is visually separated but still part of the same artwork story section.
- Tests guard both markdown-rendered fields.

Verification:
- Ran `npm run verify`: 77 Node tests passed, plus the Jekyll production build smoke test passed.

### 2026-07-01 - Artwork V2 Copy Default + Footer Spacing

Request summary:
User asked to make the new artwork descriptions appear on artwork pages by default and improve the footer/social area with better margins.

Decision:
Keep artwork pages and meta descriptions preferring `description_ai_v2` with fallback to the original `description_ai`. Restore the intended newsletter wrapper in the footer and add more spacing between newsletter, social cards, and footer navigation.

Files changed:
- `_layouts/default.html`
- `shop.css`
- `tests/site-markup.test.mjs`
- `changelog-promptlog.md`

Acceptance criteria:
- Artwork pages render `description_ai_v2` by default when present.
- Page meta descriptions prefer `description_ai_v2`.
- Footer newsletter and social sections have visible breathing room.
- Footer structure is covered by markup tests.

Verification:
- Ran `npm run verify`: 77 Node tests passed, plus the Jekyll production build smoke test passed.

### 2026-06-30 - Artwork Description AI v2

Request summary:
User asked to open the artwork images one by one and add longer, image-based descriptions named `description_ai_v2`, with a natural "investment art" angle and the project's ultra-art, unique, bizarre genre voice.

Decision:
Keep the existing `description_ai` fields untouched and add a new additive `description_ai_v2` block to every artwork file. Each v2 description has three paragraphs, is based on the actual image content, and includes "investment art" naturally without making financial-return claims.

Files changed:
- `_artworks/*.md`
- `tests/content-artworks.test.mjs`
- `changelog-promptlog.md`

Acceptance criteria:
- All 40 artwork markdown files include `description_ai_v2`.
- Each `description_ai_v2` has exactly three paragraphs.
- Each `description_ai_v2` is image-specific and mentions "investment art".
- Existing `description_ai` copy remains available for rollback or comparison.

Verification:
- Opened the 40 high-resolution `THIS` artwork images in batches and wrote v2 copy from the visible artwork.
- Updated content tests to validate both `description_ai` and `description_ai_v2` independently.

### 2026-06-28 - USD Baseline + Currency Selector

Request summary:
User asked whether the shop should replace EUR with USD for a more international default, plus a simple dropdown to switch between USD, EUR, and GBP using hardcoded rates. User also asked for a subtle red basket indicator when items are present.

Decision:
Use `USD 100` as the baseline print price. Keep item prices stored as baseline numbers, then convert client-side to `USD`, `EUR`, or `GBP` for display, basket totals, PayPal order creation, and Formspree order summaries.

Files changed:
- `shop-state.mjs`
- `shop.js`
- `_layouts/default.html`
- `_layouts/artwork.html`
- `index.html`
- `investment-art/basket.html`
- `test-purchase.html`
- `shop.css`
- `tests/shop-state.test.mjs`
- `tests/checkout-critical-path.test.mjs`
- `tests/site-markup.test.mjs`
- `readme-developer.md`
- `changelog-promptlog.md`

Acceptance criteria:
- Default visible price is `USD 100`.
- Visitor can switch currency between `USD`, `EUR`, and `GBP`.
- Hardcoded conversion is `USD 100`, `EUR 90`, `GBP 80`.
- Basket totals, success summary, Formspree message, and PayPal order use the selected currency.
- Currency preference persists in `localStorage`.
- Header cart shows a subtle red pulsing dot only when the basket has items.

Verification:
- Ran `npm run verify`: 75 Node tests passed, plus the Jekyll production build smoke test passed.

Known limits:
- Exchange rates are intentionally hardcoded, not live market rates.

### 2026-06-22 / 06-27 - Launch prep: proper footer, custom domain, newsletter, critical-path test

Request summary:
Final polish before going public: update the footer release banner to "Initial public release" pointing at the deployed commit, make the footer "proper" with social always visible, add a newsletter signup that doubles as a contact form, switch to the custom domain, and lock in the money path with a critical-path test. (Logged after the fact — work was committed across these dates but the log entry was missed before credits ran out.)

Decision:
- Replace "PUBLIC BETA. Bitcoin Film Festival preview." with **"Initial public release"** linking to the exact deployed commit. The commit SHA is auto-injected at build time by a new Pages workflow step (`printf 'release_commit: ...' >> _config.yml` from `GITHUB_SHA`), so `site.release_commit` is always accurate on deploy and falls back to `/commits/main` locally.
- Proper footer baseline bar: `MFTF` mark + `© {year} {title}` + nav (About/Policies/Blog) + release link. The five social cards stay in `_layouts/default.html`, so social is on every page.
- **Newsletter / contact form** in the footer: required email + optional message, submitted to Formspree over `fetch` (`initNewsletter()`), inline success/error, `_gotcha` honeypot, tagged `source=newsletter`. Reuses the order form `mzdqwgby` for now via `site.newsletter_form_url`.
- **Custom domain switch**: `_config.yml` `url` → `https://moneyfromthefuture.com`, `baseurl` → `""`; added `CNAME` (`moneyfromthefuture.com`) and `repo_url`. Local preview unaffected (`_config.local.yml` already sets `baseurl: ""`).
- **Critical-path test** (`tests/checkout-critical-path.test.mjs`): walks catalog add → basket → PayPal-charged total → capture extraction → Formspree payload using the real pure functions (later made currency-aware in the 2026-06-28 session).
- Catalog add-to-basket `data-image` now uses the light `preview_image` (WEB), so the basket thumbnail no longer pulls a multi-MB full-res file.

Files changed:
- `_layouts/default.html`
- `_config.yml`
- `CNAME`
- `.github/workflows/pages.yml`
- `shop.js`
- `shop.css`
- `index.html`
- `readme-developer.md`
- `tests/checkout-critical-path.test.mjs`
- `tests/site-markup.test.mjs`

Acceptance criteria:
- Footer shows "Initial public release" linking to the deployed commit; social cards visible on every page; proper bottom bar with brand, copyright, nav, release link.
- Newsletter signup works over AJAX with inline confirmation and doubles as a contact form via the optional message.
- Production build emits root-relative paths (`baseurl: ""`) and copies `CNAME` into `_site`.
- Critical-path test guards the catalog→basket→PayPal→Formspree money pipeline.

Verification:
- `npm run verify` green (76 Node tests + Jekyll build smoke). Critical path also walked live in-browser (catalog add → basket total → PayPal render → simulated capture → Formspree payload), `fetch` stubbed.

Known limits / next:
- Domain go-live is manual/user-side: set the custom domain in GitHub Settings → Pages and add apex `A` records to GitHub Pages IPs (`185.199.108–111.153`), then enforce HTTPS.
- Newsletter reuses the order Formspree form (tagged); a dedicated form is recommended (free tier caps ~50 submissions/month).
- Open: confirm Twitter handle `@moneyFromThe`; per-product Open Graph images; decide whether to delete the unlinked `social.md`.

### 2026-06-05 - Basket Success-State Hardening + Local Regression Suite

Request summary:
User reported that the basket success UI kept appearing by default even after clearing storage, and asked for a more serious hardening pass with automated tests and an explicit fast path for working without tests.

Decision:
Move basket state rules into a pure shared module, make the success UI render only from an explicit success state via a dormant HTML template, and add a local no-network regression suite using Node's built-in test runner.

Files changed:
- `shop-state.mjs`
- `shop.js`
- `investment-art/basket.html`
- `_layouts/default.html`
- `package.json`
- `tests/shop-state.test.mjs`
- `tests/template-regressions.test.mjs`
- `readme-developer.md`

Acceptance criteria:
- Basket page must not show success UI by default.
- Success UI renders only after real PayPal capture or explicit `ddd` simulation.
- Simulated success is one-shot and not sticky across later normal page loads.
- Real PayPal success clears the live basket and shows a snapshot summary.
- Hidden Formspree fields use the active checkout snapshot, not an empty basket, after payment success.
- Local regression suite runs without browser downloads, external APIs, or token usage.
- Repo documents a fast path that skips tests and a full verification path that runs them.

Verification:
- Ran `node --check shop.js`.
- Added `25` local automated tests across basket math, success gating, and template regressions with `node --test`.

Known limits:
- The automated suite is currently state-logic and template focused rather than full browser E2E.
- Browser-level checkout automation can be added later if we want end-to-end UI coverage on top of the local fast suite.

### 2026-06-03 - One Euro Test Purchase Page

Request summary:
User wanted a super simple `test-purchase` page for 1 euro to test real PayPal purchases.

Decision:
Add a dedicated `/test-purchase.html` page and upgrade basket math so each basket item can carry its own price instead of assuming every item costs `EUR 100`.

Files changed:
- `test-purchase.html`
- `shop.js`
- `_layouts/artwork.html`

Acceptance criteria:
- `/test-purchase.html` exists.
- The page adds a dummy item priced at `EUR 1`.
- Basket totals respect item-level prices.
- PayPal order creation uses the real basket total and per-item unit amounts.

Verification:
- Ran `bundle exec jekyll build`.
- Ran `node --check shop.js`.

Known limits:
- Test item is intentionally plain and should not be linked prominently in the main customer flow.

### 2026-06-03 - PayPal Smart Button Integration

Request summary:
User asked to integrate a PayPal button from the PayPal payment links and buttons flow.

Decision:
Add PayPal JavaScript SDK smart-button support to the basket page, driven by the current basket total. Keep the PayPal.me link as a fallback until the live PayPal client ID is configured.

Files changed:
- `_config.yml`
- `investment-art/basket.html`
- `shop.js`
- `shop.css`
- `readme-developer.md`

Acceptance criteria:
- Basket page has a PayPal SDK button container.
- PayPal SDK loads only when `paypal_client_id` is present.
- PayPal order amount uses `EUR 100 x total print quantity`.
- PayPal order includes basket line items.
- If the SDK is not configured or fails to load, the PayPal.me fallback remains available.
- Developer docs explain where to paste the PayPal client ID.

Verification:
- Ran `bundle exec jekyll build`.
- Ran `node --check shop.js`.

Known limits:
- The static-site integration uses client-side PayPal order creation and capture.
- For full server-side payment verification later, add a backend or serverless function.

### 2026-06-03 - Restore Basket Behavior After Jekyll Cleanup

Request summary:
User reported that adding to basket was broken.

Decision:
Restore the `localStorage` basket behavior in the root `shop.js` used by the Jekyll site.

Files changed:
- `shop.js`
- `shop.css`

Acceptance criteria:
- Product page `Add To Basket` button adds the current artwork.
- Adding the same artwork more than once increments quantity.
- Header basket count updates immediately.
- Basket page renders selected items, quantities, and totals.
- PayPal link reflects the full basket total.
- Forward-order email includes the order lines, buyer email, address, and total.

Verification:
- Ran `bundle exec jekyll build`.
- Ran `node --check shop.js`.
- Started local Jekyll with `_config.local.yml`.
- Added `The Boss` twice from `/investment-art/01-the-boss.html`.
- Confirmed basket shows `2 x EUR 100`, `2 prints in basket`, `EUR 200`, and `Pay EUR 200 With PayPal`.

Known limits:
- Basket row quantity controls are not yet inline editable; repeated clicks increment quantity.

### 2026-06-02 - Initial Static Canvas Shop

Request summary:
User wanted to turn `moneyfromthefuture.com` into a print-on-demand / merch shop, then simplified the first commercial strategy to canvas prints only at `EUR 100` each.

Decision:
Start with a static canvas shop instead of a full ecommerce backend. Keep the commercial offer simple and direct.

Files changed:
- `index.html`

Acceptance criteria:
- Present the site as a canvas-print shop.
- Show selected artworks.
- Use `EUR 100` pricing.
- Keep the UI visually direct and sharp.

Verification:
- Previewed locally in browser.

Known limits:
- Checkout was initially manual and not backend-verified.

### 2026-06-02 - Existing Repo Becomes Source Of Truth

Request summary:
User asked to move work into `/Users/m/Code/moneyfromthefuture.com` and stop treating the Codex scratch folder as the working source.

Decision:
Work only in the existing GitHub repo. Add a repo-native generator so the generated shop can be maintained from the repo itself.

Files changed:
- `generate-investment-art.mjs`
- `index.html`
- `investment-art/`

Acceptance criteria:
- Root `index.html` remains in the repo root.
- Individual generated artwork pages live in `investment-art/`.
- No duplicate source structure in the Codex folder.
- Future generation happens from repo-local script.

Verification:
- Confirmed repo-local generator exists.
- Confirmed generated files are inside the existing repo.

Known limits:
- The generator currently contains the artwork manifest inline.

### 2026-06-02 - One Product Page Per Artwork Family

Request summary:
User pointed out the `images/` folder contains many more artworks and clarified that there should be one design per family, not variant overload.

Decision:
Create one product page per numbered artwork family and select one representative image for each family.

Files changed:
- `generate-investment-art.mjs`
- `index.html`
- `investment-art/*.html`
- `investment-art/shop.css`
- `investment-art/shop.js`

Acceptance criteria:
- Generate 40 individual artwork pages.
- Avoid showing variants in the buyer flow.
- Keep the homepage as the full catalog.
- Link each catalog card to the relevant artwork page.

Verification:
- Confirmed 40 numbered artwork families.
- Generated 40 product pages.

Known limits:
- Representative image choices may still need human taste review.

### 2026-06-02 - Multi-Design Basket With Local Storage

Request summary:
User wanted people to navigate multiple product pages, add designs to a basket, and checkout multiple designs.

Decision:
Use `localStorage` for a simple static-site basket. This survives page navigation and refreshes without requiring a backend.

Files changed:
- `generate-investment-art.mjs`
- `investment-art/shop.js`
- `investment-art/shop.css`
- `investment-art/basket.html`
- `investment-art/*.html`
- `index.html`

Acceptance criteria:
- Header shows basket count.
- Product pages can add a design to basket.
- Basket persists across navigation.
- Basket page shows selected designs.
- Basket checkout totals `EUR 100 x selected designs`.
- PayPal link updates with total amount.
- Forward-order email includes selected designs, buyer email, address, and total.

Verification:
- Added `The Boss`.
- Added `Peace Planetary Council`.
- Confirmed basket showed `2 designs`.
- Confirmed PayPal URL used `200EUR`.
- Confirmed mailto body included both designs plus typed email and address.
- Cleared test basket after verification.

Known limits:
- Basket is local to one browser/device.
- PayPal payment is not automatically verified by the static site.

### 2026-06-02 - Quantity Support + Product Browsing

Request summary:
User wanted to add multiple canvas prints of the same design, make the main image bigger, and add navigation to the next artwork page for easy browsing.

Decision:
Change the basket from unique-design count to print quantity count. Keep one row per artwork in the basket, with quantity controls.

Files changed:
- `generate-investment-art.mjs`
- `investment-art/shop.js`
- `investment-art/shop.css`
- `investment-art/*.html`

Acceptance criteria:
- Clicking `Add To Basket` repeatedly increments quantity for the same artwork.
- Header basket count shows total print quantity.
- Basket row shows unit price and quantity.
- Basket has `-` and `+` quantity controls.
- Decreasing quantity from `1` removes the row.
- Checkout total reflects total print quantity.
- PayPal link reflects total print amount.
- Order email includes quantities and subtotals.
- Product artwork image is larger on individual pages.
- Each product page has Previous / Catalog / Next navigation.

Verification:
- Added `The Boss` three times.
- Confirmed basket count showed `3`.
- Confirmed basket showed `EUR 100 x 3`.
- Confirmed total was `EUR 300`.
- Confirmed PayPal URL used `300EUR`.
- Used `+` to reach `4 / EUR 400`.
- Used `-` to return to `3 / EUR 300`.
- Confirmed next navigation from `01 The Boss` to `02 Peace Planetary Council`.
- Cleared test basket after verification.
- Switched the artwork manifests to `WEB` preview files where available, including `38-metacrisis` now that `38-metacrisis-UPSCALED-WEB.jpg` exists on disk.

Known limits:
- Quantity controls are currently button-based only; no direct numeric input yet.

### 2026-06-02 - Jekyll Migration For GitHub Pages

Request summary:
User decided the site will live on GitHub Pages and asked whether Jekyll is the right move to avoid maintaining 40 HTML files. User then asked to implement Jekyll and create developer instructions.

Decision:
Move from a custom Node generator to Jekyll. Keep root `index.html`, keep public product URLs under `/investment-art/*.html`, but move product source data into `_artworks/*.md`. Use a GitHub Actions Pages workflow with modern Jekyll because the older `github-pages` gem breaks against current Homebrew Ruby versions.

Files changed:
- `_config.yml`
- `Gemfile`
- `.ruby-version`
- `.gitignore`
- `.github/workflows/pages.yml`
- `Gemfile.lock`
- `_layouts/default.html`
- `_layouts/artwork.html`
- `_artworks/*.md`
- `index.html`
- `investment-art/basket.html`
- `readme-developer.md`
- `changelog-promptlog.md`
- Removed `generate-investment-art.mjs`
- Removed generated `investment-art/*.html` product source files

Acceptance criteria:
- GitHub Pages can deploy the Jekyll build through GitHub Actions.
- Root `/index.html` remains the main catalog source.
- Product pages are generated from `_artworks/*.md`.
- Public product URLs remain under `/investment-art/*.html`.
- Basket page remains under `/investment-art/basket.html`.
- No generated product HTML files need to be hand-maintained.
- Shared header/footer/head live in `_layouts/default.html`.
- Product page markup lives in `_layouts/artwork.html`.
- Developer setup and daily serve commands live in `readme-developer.md`.
- Ruby version managers can use `.ruby-version` for project-local Ruby switching.

Verification:
- Confirmed local machine has Ruby `2.6.10`.
- Confirmed `jekyll` is not installed locally yet.
- Confirmed no existing `Gemfile`, `_config.yml`, or `CNAME` existed before migration.
- Installed Homebrew Ruby `4.0.5`, then found the old `github-pages` gem stack is incompatible with Ruby 4.
- Installed Homebrew Ruby `3.3.11`, then found the old `github-pages` gem stack still fails on Liquid's removed `tainted?` call.
- Switched from `github-pages` gem to modern `jekyll` gem and GitHub Actions deployment.
- Added `.ruby-version` set to `3.3.11` so RVM/rbenv/asdf/mise can switch Ruby versions project-locally.
- Updated Liquid from `4.0.3` to `4.0.4`, which fixes the Ruby 3.3 `tainted?` crash.
- Confirmed `bundle exec jekyll build` passes with Ruby `3.3.11`.
- Started local Jekyll server at `http://127.0.0.1:4000/`.
- Verified homepage renders `40 Artwork Families`.
- Verified generated product page `/investment-art/01-the-boss.html`.
- Added `The Boss` twice and confirmed basket shows `2 prints`, `EUR 200`, and `Pay EUR 200 With PayPal`.
- Cleared test basket after verification.

Known limits:
- GitHub Pages settings must be configured to publish from GitHub Actions.
- If switching back to the custom domain later, restore `CNAME` and set `_config.yml` `baseurl` to `""`.

## Session: 2026-06-21 / 2026-06-22 — Product page, checkout rework, footer, test harness

Large slice toward public release. Worked one feature at a time with live browser verification.

### Individual artwork page rebuild
- **Decision:** Lead with the artwork. Replaced the cramped side-by-side hero with a full-width **3D canvas viewer** (Three.js r128) that hangs each piece on a wall — drag to rotate, scroll to zoom, pan up close, auto-drift when idle. Adapted from `DEMO-test-gallery.html` into a reusable `art-viewer.js` (reads texture URLs from `data-` attributes; aspect ratio auto-detected per image).
- **Progressive loading:** show the light `WEB` texture first (usually already cached from the catalog), then silently swap in the full-res `THIS` file in the background. Spinner shows until the first texture lands; graceful fallback if WebGL/THREE absent or load fails.
- Restructured the page: breadcrumb, full-width viewer, product panel (badge, specs, sticky buy box), long-form story section, prev/next.
- **Prev/next** moved from a bottom block to `‹ ›` arrows flanking the viewer (carousel style, `pointer-events` lets drag pass through the middle).
- Files: `_layouts/artwork.html`, `art-viewer.js`, `shop.css`, `.claude/launch.json`.

### Artwork descriptions split into two fields
- **Decision:** Drop the generic `description`. Each artwork now carries `description_author` (the artist's short voice; placeholder `"Lorem Ipsum"` until written) and `description_ai` (longer SEO body, rendered via `markdownify`).
- `<meta name="description">` now derives from `description_ai` (stripped + truncated to 160 chars), with fallback for non-artwork pages.
- All 40 `_artworks/*.md` migrated. The `description_ai` drafts are currently title/theme-based; user is replacing them with image-accurate copy via another tool.
- Files: all `_artworks/*.md`, `_layouts/artwork.html`, `_layouts/default.html`, `_config.yml`.

### Product specs + trust
- Spec grid: Dimensions `60 × 30 cm`, Material `Canvas Print`, Finish `Wooden frame, ready to hang`, Shipping `Manufactured locally, in your country` (shared defaults in the layout, per-artwork overridable).
- Buy box: removed internal-strategy banner and the `Pay with Bitcoin/Card` line; added **"Comes with certificate of authenticity"**. Kept the live `data-basket-status` hook (hidden when empty) for add-to-basket feedback.

### Basket page → lean checkout
- Stripped marketing fluff (full-screen hero, "Pay With PayPal" headline). Compact header + basket + checkout.
- **Per-line controls:** quantity steppers (−/+) and Remove on each basket line (delegated handler; `setItemQuantity`/`removeItemFromBasket` added to `shop-state.mjs`). Decrementing to 0 removes the line.
- Empty-basket copy simplified to one friendly line; PayPal explainer hidden until there's something to pay for.

### PayPal-first checkout (removes duplicate address entry)
- **Problem:** buyer filled our delivery form, then PayPal's card form asked for name/address again.
- **Decision:** capture payment first; pull name/email/shipping address from the PayPal capture (`extractDeliveryFromPayPal`, pure + unit-tested) and forward them. The 6 delivery fields are now hidden carriers populated from PayPal. (Also more correct — shipping to PayPal's address is what Seller Protection expects.)
- Order auto-forwards to Formspree over `fetch` on capture (no extra button), buyer stays on-page, success/failure shown inline. Success screen simplified + shows "Ships to …".
- **Formspree:** wired the real form `mzdqwgby` (was a placeholder `email@…`). First real submission needs the one-time Formspree form-confirmation email; confirmed working in prod. The hidden `ddd` UI shortcut now exercises the full extract→forward path for free testing.
- Files: `investment-art/basket.html`, `shop.js`, `shop-state.mjs`, `shop.css`.

### Navigation + footer
- Moved `About / Policies / Blog` from the header to the footer (header keeps only the cart).
- **Social as first-class** in the footer: Twitter `@moneyFromThe`, Telegram `@moneyFTF`, Instagram `@moneyfromthefuture`, TikTok `@marsrobertson`, Nostr (Primal) — each with an inline monochrome brand SVG (Nostr uses the ostrich). Dropped the standalone Social page from navigation (file still exists, unlinked).
- Files: `_layouts/default.html`, `shop.css`.

### Test harness (release-readiness)
- Grew from ~36 to **66 tests** across `npm test` (65 fast) + `npm run test:build` (1 build smoke). `npm run verify` = both, the pre-publish gate.
- New: `tests/content-artworks.test.mjs` (front matter validity, unique/contiguous orders, **referenced image files exist on disk**, non-empty `description_ai`), `tests/site-markup.test.mjs` (header/footer/artwork/basket markup locked in, incl. real Formspree form id), `tests/smoke/build.test.mjs` (real Jekyll build to temp dir, asserts no Liquid errors + all 40 artwork pages emit; skips if Ruby absent).
- Extended `tests/shop-state.test.mjs` with quantity/remove and PayPal-extraction cases.
- Added `package.json` scripts: `test:build`, `build`; `verify` now chains test + build smoke.

### Known limits / next
- `description_ai` copy is title-based until image-accurate copy lands.
- Twitter handle `@moneyFromThe` used verbatim — confirm it resolves.
- Open Graph / social-share images per product still TODO.
- A manual launch-day smoke (real €1 PayPal, Formspree delivery, mobile) is still wise on top of the automated build smoke.

## Prompt Log

### Conversation Summary

- User had `https://moneyfromthefuture.com/` and wanted to make money with print-on-demand merch.
- First implementation was a standalone static storefront in a Codex scratch folder.
- User asked to add git repo; a temporary repo was initialized in the scratch folder.
- User then pointed to the real repo: `/Users/m/Code/moneyfromthefuture.com`.
- Work was moved into the real repo.
- Strategy was simplified to canvas prints only, `EUR 100` each.
- User asked for no rounded corners, `2:1` horizontal tiles, PayPal checkout, email, single address textarea, and deep links.
- User clarified that the `images/` folder contains many artworks.
- We agreed to one product page per artwork family, not one page per variant.
- User asked generated product pages to live in `investment-art/` while root `index.html` remains the main catalog.
- User asked to stop maintaining parallel Codex/repo structures; generator was moved into the real repo.
- User committed the generated work.
- User requested basket persistence for navigating multiple files; `localStorage` was chosen.
- User requested support for multiple prints of the same artwork, larger product images, and previous/next navigation.
- User decided GitHub Pages hosting is the right target and asked for a Jekyll migration.
- User asked for developer instructions in `readme-developer.md`.
- User asked to keep the `THIS` file available in `images/` but make the preview use the `WEB` version for `The Boss`.
- User later renamed the artwork image set so preview assets should use `WEB` versions across the board.
- User then clarified the final rule: use `WEB` images on the index/catalog pages and `THIS` images on individual product pages.

### Current User Working Style

- Work one feature at a time.
- Keep the repo self-contained.
- Prefer simple static-site mechanisms until a backend is truly needed.
- Maintain this file as project memory.

## Open Questions / Future Feature Candidates

Done (2026-06-22 → 06-29):
- ~~Replace PayPal.me link with a more formal PayPal checkout flow~~ → PayPal smart button + auto-forward to Formspree, capture-first.
- ~~Add direct quantity input for basket rows~~ → per-line −/+ steppers and Remove.
- ~~Add product metadata per artwork (size, material, shipping)~~ → spec grid + certificate line.
- ~~Add explicit product size/material/shipping terms~~ → 60×30 cm, wooden frame, made locally.
- ~~Multi-currency~~ → USD baseline + USD/EUR/GBP selector (hardcoded rates), persisted.
- ~~Newsletter / contact signup~~ → footer form, AJAX to Formspree, doubles as contact.
- ~~Custom domain~~ → `_config.yml` switched, `CNAME` added (DNS/Pages settings still user-side).
- ~~Release banner~~ → "Initial public release" linking to the auto-injected deployed commit.

Still open:
- Replace title-based `description_ai` with image-accurate copy (in progress, external tool).
- Write real `description_author` per artwork (currently "Lorem Ipsum").
- Add Open Graph / social-share image per product page (meta description already wired).
- Add sitemap entries for `/investment-art/*.html`.
- Review representative image choices for all 40 artwork families.
- Confirm Twitter handle `@moneyFromThe` resolves; decide whether to delete the unlinked `social.md`.
- Move newsletter to a dedicated Formspree form (currently shares the order form, tagged `source=newsletter`).
- Live exchange rates (currently hardcoded USD/EUR/GBP).


## 2026-11-16 — Artworks 49–55

- Added Bitfest, Higherdimensional Shapeshifter, Infiltrating Reality, Thames Water, One Ticket To Mars, Unknown Bill, and London Decompression to `_artworks/`.
- Selected each artwork’s existing `THIS` original for the full-resolution viewer. Created matching progressive `WEB.jpg` previews at 800 × 400 pixels for the catalog, basket, initial texture, and social cards. The seven previews total 0.92 MB versus 22.6 MB of source PNGs (95.9% smaller); originals are unchanged.
- Added image-based draft descriptions in `description_ai` and `description_ai_v2`. Left `description_author` empty for the artist’s incoming copy. Normalized obvious title typos to Bitfest, Infiltrating Reality, and Unknown Bill; source filenames remain unchanged.
- Made the initial carousel count reflect `artworks.size` instead of a hardcoded 40.
- Acceptance: 55 catalog entries and generated product pages; new entries use their paired THIS/WEB files, inherited USD 100 pricing, and sequential navigation wrapping from 55 to 01.
- Verification: production Jekyll smoke build passes; generated HTML confirms all seven catalog links, viewer textures, basket data, social images, and wraparound navigation. All previews are valid progressive JPEGs below 200 KB with the source aspect ratio. The existing fast suite has three pre-existing failures caused by missing AI descriptions on artworks 47–48; these were reproduced before this work. No deployment performed.


## 2026-11-16 — Artist copy and SEO review for artworks 49–55

- Inserted all seven artist descriptions as supplied, preserving wording and paragraph breaks. Converted the three supplied URLs to Markdown autolinks so they render as clickable links.
- Completed one adversarial editorial pass against the artwork images. Replaced uncertain species and object labels, removed an unsupported distance-readability claim, kept the Unknown Bill probability premise attributed to the artwork, and avoided treating depicted prices, edition labels, or debt figures as current product or financial facts.
- Retained three reviewed image-description paragraphs per artwork, revised each short overview, and added three further contextual SEO paragraphs per artwork (21 additional paragraphs). Used distinct subjects and natural language rather than keyword lists, unverified affiliations, or claims of financial returns. Source attribution to Maria Kreyn remains the artist’s account; Instagram could not be fetched. Checked the supplied Bitfest and Independent Tribunal links without importing additional financial allegations or statistics.
- Detected that the Bitfest original was renamed during this work to `49-bitfest-manchester-almost-THIS.png`; updated the product reference and regenerated `49-bitfest-manchester-almost-WEB.jpg` from it.
- Verification: production Jekyll smoke build and generated-page checks cover author wording, rendered links, seven About paragraphs per artwork, metadata, and referenced assets. The three pre-existing AI-description test failures for artworks 47–48 remain outside this change. No deployment performed.


## 2026-11-16 — Resolve content checks and prepare full push

- User requested the remaining test failures be investigated, then asked to regenerate `49-bitfest-manchester-almost-THIS.png` as a WEB preview and push all current changes.
- Completed missing `description_ai` and `description_ai_v2` content on artworks 47 and 48 from their actual images; artist descriptions are unchanged. Added progressive 800 × 400 WEB previews for both, reducing their catalog and social preview sizes to approximately 119 KB and 132 KB.
- Regenerated `49-bitfest-manchester-almost-WEB.jpg` from the latest THIS original (800 × 400, approximately 133 KB), retaining the current product filenames. Confirmed the JPEG matches a fresh export from the current source.
- Verification: `npm run verify` passes all 82 fast tests and the production Jekyll build test. Generated pages 47–55 reference existing source and preview files and render their About sections. `git diff --check` passes. Prior three content failures are resolved without changing their tests.
- Full push scope includes all current source and image additions plus the existing checkout success-summary changes and their regression assertions, as explicitly requested. GitHub Pages deploys automatically on pushes to main.


## 2026-11-16 — Pages workflow syntax repair

- After pushing `a8b305f`, the branch-based GitHub Pages build and deployment succeeded. A separate existing custom workflow failed validation before any jobs ran.
- GitHub reported invalid YAML at `.github/workflows/pages.yml` line 32. The shell command contained a colon followed by a space in a plain YAML scalar. Changed `run` to a literal block, preserving the release-commit command.
- Verification: Ruby YAML parser accepts the complete workflow and the release command is preserved. This repair does not change the active Pages publishing settings.
