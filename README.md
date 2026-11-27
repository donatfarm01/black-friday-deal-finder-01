[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/donatfarm01/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/donatfarm01/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Deal Verdict — Black Friday deals, checked today

A static deal finder for Black Friday + Cyber Monday 2026. 40 real deals, each with its product, store, store link, sale price, usual price, discount, check time and source — plus an honest verdict on every one: **NEW LOW**, **STRONG**, or **ROUTINE**.

Every price was read on 27 Nov 2026 (after the competition opened) from the source named on its card: 9to5Toys' Best Buy main-event post, USA TODAY Shopping's Amazon live blog, BeeBulletin, TechResearchOnline and Neeshu. Discounts are computed from the two prices shown, never typed by hand. Where a big percentage is measured against a list price the maker raised earlier in 2026 (Echo, Fire TV, Kindle), the card says so — that's what the ROUTINE verdict is for.

## What it does

- Search + filters by category, store and minimum discount — all working, all shareable via the URL (`#/?category=Audio&minOff=40`)
- Sort by biggest % saving, biggest $ saving, best verdict, lowest/highest price
- A verdict + one-line evidence on every card, and a detail page per deal with the full verdict reasoning and a same-product cross-store comparison (AirPods Pro 3 at Amazon $149 vs Best Buy $149.99; MacBook Air M5 at Amazon $999 vs Best Buy $1,049)
- Phone layout (see `screenshots/3-deal-phone.jpg`)

## Run it

```sh
node serve.ts        # http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/dossier.json
```

Static files only: `app/` has no build step and makes no network request. `main.ts` copies `app/` + `screenshots/` and writes `dossier.json` with the vendored `vendor/makefun-frontend.ts` (kit copy, unchanged).
