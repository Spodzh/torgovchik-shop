# AGENTS.md

Static vanilla HTML/CSS/JS storefront ("Torgovchik", Russian-language vape shop). No build system, no package.json, no dependencies, no bundler. Deployed as-is to GitHub Pages (https://spodzh.github.io/torgovchik-shop/).

## Running & verifying

- No build/lint/typecheck step exists. Serve statically and open in a browser, e.g. `python -m http.server 8000` → http://localhost:8000. Don't rely on `file://` — pages fetch from the backend API.
- `node --check js/*.js app.js` is the only quick syntax check available; run it after touching any JS.
- Tests are a browser page, not a test runner: open `tests.html`. It exercises only the pure functions in `js/utils.js` (`window.Utils`). If you change or add pure logic there, add matching test cases in `tests.html` and re-check its pass/fail counters.

## Current structure

- `index.html` loads `js/utils.js` + `js/script.js`. `product.html` loads `js/utils.js` + `js/product.js`. `tests.html` loads `js/utils.js`. `app.html` (PWA helper) loads root `app.js` + `css/app.css`. `flappy.html` (secret game, reached by clicking the footer button 3×) is self-contained.
- Every JS file that exists is loaded by some page: `js/script.js`, `js/product.js`, `js/utils.js`, `app.js`. There are no orphan JS files left — a grep hit in `js/` always points to live code.
- `js/script.js` is a ~3500-line monolith: catalog, cart, favorites, promocodes, auth, profile, orders, modals, filters, categories, search, loyalty, tickets and the home carousel. `js/product.js` duplicates part of it (`WORKER_URL`, `showToast`, `initAgeGate`) — apply shared fixes to both.
- The backend is a Cloudflare Worker that is NOT in this repo. `WORKER_URL` is hardcoded in 4 places (`js/script.js:4`, `js/product.js:4`, `flappy.html:225`, `app.js:9`) — change all 4 together. `index.html` and `product.html` also carry `preconnect`/`dns-prefetch` hints for the same host. Endpoints in use: `products`, `promocodes`, `product-stats`, `announcement`, `user/<telegram>`, `tma-auth`, `update-avatar`, `update-banner`, and `POST /` for order submission.
- Product data (ids, prices, images, brands) comes entirely from the worker API at runtime; there is no local product list. Product images are ImgBB URLs from the API — do not re-optimize or replace them locally.
- `bridge.js` is a local helper listed in `.gitignore`; it is not loaded by any page. Do not commit or delete it.
- Assets live in `assets/`. Local images are kept as `*-hd` (desktop) and `*-mobile` (≤768px) pairs: hero (`newyear-hero-hd.jpg` / `newyear-hero-mobile.jpg`), long background (`newyear-long-bg-hd.jpg` / `newyear-long-bg-mobile.jpg`), carousel backgrounds (`bonus-bg`, `telegram-bg`, `flappy-bg`, `loyalty-bg`, `rating-bg`), avatars, category icons and the UI logo (`logo-newyear-hd.png` / `logo-newyear-mobile.png`). `assets/logo.png`, `assets/favicon.png`, `assets/apple-touch-icon.png`, `assets/placeholder.svg`, `assets/icon-192.png` and `assets/flappy/*` remain single files because they are used by meta tags, manifest, fallbacks or the self-contained game.

## Key features

- Home carousel `.tickets-promo`: 5 slides (бонусная программа, Telegram, Flappy, уровни лояльности, оценка магазина). Width is capped at 1200px; cards stay compact (`min-height: 108px`). Desktop (≥769px) shows previous/next arrows; mobile (≤768px) uses swipe. Dots stay visible on both and synchronize with arrow clicks. Backgrounds come from the `*-bg-hd.jpg` / `*-bg-mobile.jpg` pairs via CSS media queries.
- Profile "Cyber Underground": Telegram Mini App auth only (`#authOverlay` blocks unauthenticated users on `index.html` and `product.html`; no password form), avatars and CSS banners, badges (creator/pepsi/boss), settings, order history, tickets, announcement modal and shop rating. The 18+ gate protects every public page.
- Native TMA UI (`js/script.js`, `js/product.js`): `setMainButton`, `setBackButton`, `refreshTmaButtons` / `refreshProductTmaButtons`, plus `cloudGet` / `cloudSet` / `cloudRemove` syncing cart, favorites, recently viewed and snow setting with `Telegram.WebApp.CloudStorage` (chunked keys `*_count` / `*_0` for values >3800 chars). All Telegram API calls are gated by non-empty `initData`.
- Loyalty levels (Bronze / Silver / Gold) are computed from the total order amount; progress is shown in the profile. "Билетики" are earned from purchases and shown in the header/profile.
- Catalog search, favorites, cart with quantity controls, promocodes, recently viewed and manual retry for failed product loads are all driven by `js/script.js`.
- `<picture>` with `<source media="(max-width: 768px)" srcset="...-mobile...">` is used for the header logo, category icons and avatars; CSS-background images switch inside `@media (max-width: 768px)`. Keep both variants in sync when changing an image.

## Gotchas

- Catalog/cart/profile DOM is generated from template literals; generated buttons call globals via inline `onclick=` (`addToCart`, `changeQuantity`, `removeFromCart`, `manualRetry` in `script.js`). These functions must stay on the global scope — don't wrap `script.js` in an IIFE or ES module.
- Categories (`liquids`, `coils`, `snus`, `disposables`) are hardcoded in `index.html` (desktop nav + mobile menu) and in `switchCategory()` in `script.js` (liquids/snus get brand-filter UI; coils/disposables render a plain grid). Adding a category requires edits in both places.
- localStorage keys are cross-page contracts — don't rename: `torgovchik_cart`, `torgovchik_favorites`, `torgovchik_recently_viewed`, `torgovchik_promo`, `torgovchik_age_verified`, `torgovchik_user_cache`, `user_telegram`, `referralCode`, `torgovchik_level_seen`, `torgovchik_snow_disabled`, `torgovchik_rated`, `announcement_seen_<version>`.
- The 18+ age gate must remain on every public page (legal requirement for this shop).
- For modals, use the helpers in `script.js`: `setupModal(modalId, onClose)` wires Esc/backdrop close, focus trap and body scroll lock; `showModal`/`hideModal` toggle visibility via `open`/`show` classes, not inline styles.

## Conventions

- All user-facing text and code comments are in Russian.
- BEM-style class names (`block__element--modifier`). CSS is split by component in `css/`: `base.css`, `header.css`, `catalog.css`, `cart.css`, `modal.css`, `toast.css`, `extras.css`, `product.css`, `app.css`. `index.html` loads them in a fixed order with `responsive.css` last — keep new styles in the matching file and keep `responsive.css` last.
- Every file must stay UTF-8 **without BOM**. Do not use recoding scripts or re-save files through tools that add a BOM; edit in place and preserve Russian text (especially in `js/script.js`).
- Public pages are indexed in `sitemap.xml`; `robots.txt` only disallows `tests.html`. Keep them aligned when adding or removing pages.
