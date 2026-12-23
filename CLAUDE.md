# Épicerie

A grocery list app (French, English, Spanish), sorted by category in the order of the store's
aisles. Vue 3 + Vite, plain JavaScript (no TypeScript), no back end: all data
lives in the browser's localStorage. Installable (PWA) and works offline.

- Live: https://epicerie.guybruneau.app (Cloudflare Workers static assets)
- Repo: https://github.com/gbruneau/Epicerie (public), branch `main`
- The owner works remotely from an Android phone: send screenshots of visible
  changes, and test at phone width (360–390 px) first.

## Commands

```bash
npm run dev        # dev server (the preview config uses port 5175)
npm run lint       # oxlint + eslint, both with --fix
npm run build      # production build into dist/
npm run preview    # serve dist/ (service worker only runs in a production build)
npx wrangler deploy   # publish dist/ to epicerie.guybruneau.app (run build first)
```

Always run `npm run lint` and `npm run build` before calling work done. There
is no unit test suite; changes are verified in a browser (headless Chrome).

## Workflow with the owner

- Ask before committing, pushing or publishing; the usual answer is "Yes, all
  three" = commit, `git push`, then `npm run build && npx wrangler deploy`.
- After deploying, check the live site actually serves the new version.
- Commit messages end with the Co-Authored-By line for Claude.
- `screenshots/` is git-ignored scratch space for those screenshots.

## Layout

| Path | What it is |
| --- | --- |
| `src/i18n.js` | Languages fr/en/es (same code as Grandeur's). `t(key, params)` for text, `tm(key)` for structured content (Help). Choice in Settings › Préférences (key `epicerie:lang`); automatic = device language, English for any other. Missing text falls back to English. French typography (no-break spaces before `: ; ? !` and inside « ») is added automatically. |
| `src/locales/` | `fr.js`, `en.js`, `es.js`: every user-facing text, same keys in each. Values may be functions of params (plurals). |
| `src/store.js` | The data: categories, products, list items, sort mode. Default categories and products carry a `key` (`dcat.*`, `dprod.*`): their names follow the language until the user renames them (`relabel`); old data gets keys by matching names in any language (`assignKeys`). `localName` shows a received default name in the reader's language. `addOne` (the + in Settings › Produits) adds a product or raises its quantity by 1 ("2 L" → "3 L"). Reactive, saved to localStorage key `epicerie:v1`. All mutations go through its exported functions. |
| `src/search.js` | Forgiving French matching: `fold()` drops case, accents, œ/æ, punctuation ("era" finds "Sirop d’érable"). Also used by `sameName` to detect duplicates. |
| `src/share.js` | Share links: list + optional message → JSON → deflate-raw → base64url in `#/partage?l=…`. Received lists are kept per link (`epicerie:partage:*`, last 10). |
| `src/filter.js` | Category filter of the list (toolbar funnel, `FilterDialog`), saved under `epicerie:filtre`; `'none'` is "Sans catégorie". A product added from the list joins the filter so it stays visible. Sharing applies the filter (only the categories shown are sent; the share dialog says so). |
| `src/toolbar.js` | Header toolbar state: each page calls `registerShare()` to say what the Share button shares. |
| `src/theme.js` | Light/dark toggle (`data-theme` on `<html>`, key `epicerie:theme`). `index.html` applies it before the app loads to avoid a flash. |
| `src/views/` | Pages: `ListView` (my list), `SharedView` (list received by link), `SettingsView` (tabs Produits / Catégories / Préférences / Sauvegarde; the tab row scrolls sideways on narrow phones), `InfoView` (Aide / À propos). |
| `src/components/` | `AppIcon` (the single icon set, Material Symbols paths), `ShareBox` and `NewProductDialog` (modal `<dialog>`s), the Settings editors, `HelpPanel`, `AboutPanel`. |
| `src/assets/main.css` | Colour variables (light + dark), shared classes (`.card`, `.dialog`, `button.secondary`…). |
| `public/` | Favicon (SVG cart), icons, `manifest.webmanifest`, `sw.js`, `_headers` (Cloudflare caching). |
| `wrangler.jsonc` | Cloudflare config: assets `./dist`, SPA fallback, custom domain. |

## Conventions

- **All user-facing text goes through `t()`** with its key in all three
  `src/locales` files; never write text directly in a component. French is
  Québec usage (« courriel », « yogourt ») with « … » and ’. Code comments are
  in English.
- Hash routing (`#/reglages/produits`) so it works on any static host. Every
  page is imported statically (no lazy chunks) so the app works offline.
- Icons: add new ones to `AppIcon.vue` (24-unit SVG paths); don't add an icon
  font or library. Help (`HelpPanel.vue`) shows the same icons as the buttons,
  so update Help when a feature or its icon changes.
- Colours come from the CSS variables only. The accent is turquoise
  (`#0b7f86` light, `#40d0d0` dark); keep text on it at WCAG AA contrast.
- Dialogs are native `<dialog>` opened with `showModal()`, styled by the
  shared `.dialog`, `.dialog__head`, `.dialog__x`, `.dialog__actions` classes.
- Text fields that react while typing (search, suggestions, duplicate checks,
  counters) use `:value` + `@input`, not `v-model`: Android keyboards keep the
  current word "in composition", and `v-model` only updates once the word is
  committed (space or keyboard closed).
- Product name comparisons go through `sameName` / `fold`, never `===`.
- Changing the stored data shape needs care: existing users have data in
  localStorage under `epicerie:v1`, and settings exports (JSON) must still import.
- Share links already sent must keep opening: keep `decodeList` able to read
  version `v: 1` links.

## Service worker

`public/sw.js` (cache `epicerie-v1`): page loads are network-first, other
same-origin files cache-first (Vite hashes their names). It is registered only
in production builds. If you change the caching strategy or the precached file
list, bump the cache name so old caches are deleted.
