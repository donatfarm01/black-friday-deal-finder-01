# BUILD-NOTES — Deal Verdict (black-friday-deal-finder-01)

## Fase 1 — Dekonstruksi bounty & psikologi juri
- Sponsor/juri: make.fun house; the judge is one AI model doing pairwise picks, judging as a shopper hunting a real bargain. It sees only (a) a contact sheet of my screenshots and (b) a short source outline (Totals line + first declarations). Screenshots carry the most weight.
- Must-haves: many real deals, each with product / store / store link / sale price / usual price / discount / check time; search + filters by category, store, discount that visibly work; a verdict signal telling a true low from a routine or inflated sale; nothing empty, broken or placeholder.
- Bonus (criterion 3): sorting, a score/verdict, the same product compared across stores; what a shopper needs to act (link, code/condition).
- Cliché radar (90% of entrants): a plain grid of the kit starter's 8 pre-opening deals, a generic "best deals" hero, fake countdown timers, invented prices, an Amazon-clone layout. All avoided: 40 deals read fresh today, an original verdict system, an original design.

## Fase 2 — Tiga konsep kontras
- **A — The Sharp Utility ("Verdict Board"):** every deal carries a verdict badge (NEW LOW / STRONG / ROUTINE) with a one-line evidence trail; sortable by true savings; same product compared across stores.
- **B — The Contrarian ("Hall of Shame"):** lead with inflated/fake deals exposed; deal-hunting as myth-busting.
- **C — The High-Craft Fusion ("Deal Detective"):** each deal opens a full evidence trail — source, checked timestamp, price-history bars, verdict reasoning.

## Fase 3 — Simulasi penjurian (1–10)
| Konsep | Hook | Orisinalitas | Sponsor fit | Eksekusi | Total |
|---|---|---|---|---|---|
| A Verdict Board | 8 | 7 | 9 | 9 | **33** |
| B Hall of Shame | 9 | 9 | 5 | 6 | 29 |
| C Deal Detective | 8 | 8 | 8 | 7 | 31 |

Winner: **A, fused with C's evidence line** — the verdict badge + evidence on every card, and a full verdict box + cross-store comparison on each deal's detail page. B lost: negative framing hides deals from the screenshots (criterion 1 is king) and the judge weighs "many deals shown" first. C lost on its own: detail views hide the board; as a layer inside A it wins.

## What was built
- `app/index.html` — shell, masthead, footer with the verdict methodology.
- `app/style.css` — all styling (original "price-tag paper" design, dark masthead, phone layout under 640px).
- `app/data.js` — 40 deals. Each read 27 Nov 2026 ~06:45 UTC (after opens_at 00:42Z) from the source named on it: 9to5Toys Best Buy main-event post (updated 06:14 UTC today), USA TODAY Amazon live blog (26 Nov), BeeBulletin, TechResearchOnline, Neeshu. 9 NEW LOW, 21 STRONG, 10 ROUTINE. Average discount 35%.
- `app/views.js` — deal cards + detail pages (verdict box, same-product cross-store compare).
- `app/main.js` — search, category/store/min-discount filters, 5 sorts, hash routing (`#/`, `#/deal/<id>`), shareable filtered URLs (`#/?category=Audio&minOff=40`).
- `main.ts` — copies app/ + screenshots/ to /output, writes dossier.json via vendored `vendor/makefun-frontend.ts` (kit copy, byte-identical, sha256 4c8da1c8…).
- `serve.ts` — local static server for testing only.
- `screenshots/` — 4 real renders in headless Chromium 131: 1-deals.jpg (desktop grid, cover), 2-deal.jpg (detail page), 3-deal-phone.jpg (390×844 phone), 4-filters.jpg (Audio + 40%+ filter applied, "2 of 40 deals" visible). All JPEG, long side ≤1280, each ≤256 KiB.
- `README.md` — 3 live make.fun badges (slug-first format). `LICENSE` — MIT + SPDX line. `.makefun/owner.json` — primary wallet 7jLWGsBEN9wE9BhzRdr4yb5NVyhheZCLMdfpKara5EcD.

## Verification (this session)
- `node --check` clean on app/data.js, app/main.js, app/views.js.
- Served locally on :8080; all four screenshots are real renders of the site's own code (viewed and inspected: grid, detail page with verdict box + compare strip, phone layout, filtered view).
- `MAKEFUN_OUTPUT_DIR=out1 node main.ts` and `out2` run — dossier.json byte-identical across both runs (deterministic; sha256 recorded below).
- No network requests from app/ code: no fetch/XHR/WebSocket, no external scripts/styles/fonts, no cookies, no service worker. Outbound links are plain `<a href>` store links (same pattern as the kit starter).
- Discounts recomputed from price/was in code (`discount()`), never hand-typed percentages.
- NOT submitted. No account/keypair created, no signing, no spending.

## Dossier hashes
- Run 1 dossier sha256: 3bb9c52e24a626289b722723bc5298886a6d7a97d013ea5e2fc6a4c97e892261 (989,584 bytes)
- Run 2 dossier sha256: 3bb9c52e24a626289b722723bc5298886a6d7a97d013ea5e2fc6a4c97e892261 — byte-identical, deterministic.
