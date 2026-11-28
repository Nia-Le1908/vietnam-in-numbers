# REVIEW.md — Vietnam in Numbers, round 3

## What changed in round 3 (recomposition, not new features)

Round 2 (55.6026%, rank 430/5,473) was diagnosed from its own screenshots:
the cover and economy shots showed heroes and stat cards but **no complete
chart** — the growth chart and the sector donut were both cut off at the fold.
Round 3 recomposes the first fold so a complete chart is visible in every shot:

- **Overview (`#/`):** compact hero (h1 32px, two-line lede), then the
  five-year growth chart *above* the stat cards — the cover now shows the
  complete 5-bar chart with value labels plus the first row of cards.
- **Economy (`#/economy`):** compact hero, year switcher directly under it,
  then the sector donut with its table *first*, then the exports line chart,
  then the cards. The donut is whole and legible in the shot.
- **Phone (`#/` at 390×844):** brand on one line, nav as a single scrolling
  row, badge hidden under 430px — header about 84px instead of ~30% of the
  viewport; hero plus at least four complete cards in the first fold.
- **Reports + People, without a fifth screenshot:** a "From the reports"
  strip on the overview carries the four essays' headline numbers
  (8.02% growth, $930.05B trade, 1.91 fertility, 22% in two cities), each
  linking to `#/reports`. The People page is linked from "Inside this site".
- No new routes, no new data, no new chart types, no new figures. All
  numbers were re-entered fresh from the same published sources; the
  headline figures and the provincial totals match round 2 exactly.

## Route tour (5 routes)

1. `#/` Overview — hero, growth bar chart 2021–2025, 8 key-figure cards
   (population 102.3m, GDP $514B, growth 8.02%, per capita $5,026,
   exports $475.05B, imports $455.00B, CPI +3.31%, unemployment 2.22%),
   top-5 provinces, site index, report takeaways.
2. `#/economy` — year switcher 2021–2025 re-renders every figure; sector
   donut + table (shares sum to exactly 100.00% every year), exports line
   chart, 8 cards, 6 trading partners, registered-FDI bar chart.
3. `#/people` — age bars, employment donut, urban/rural bars, 8 fact cards.
4. `#/provinces` — searchable/sortable table of all 34 provinces after the
   July 2025 merger; click a row (or `#/provinces/hanoi`) for a detail panel
   with population, area, density, GRDP and share of the provincial total.
5. `#/reports` — four essays (growth 8.02%; trade $930.05B; fertility 1.91;
   two cities 22%) plus a 2021–2025 summary table.

## Data period and sources

2021–2025. General Statistics Office (NSO); General Department of Vietnam
Customs; Ministry of Home Affairs (July 2025 merger); UNDP / World Bank;
UN World Population Prospects. Every figure on the site carries its year
and source; the footer and each page repeat the sources.

## The honest population note (on the site, not hidden)

The national population (102.3m in 2025) is the census base. The 34
provinces use provincial register counts, which sum to 113,572,156 — a
different counting base, not a rescaling, so the two totals are not forced
to match. Provincial GRDP is a rounded estimate (total 10,915 trillion VND)
and is labelled as such wherever it appears. Area sums to 331,303 km².
Trade balance is computed as exports − imports (2025: $475.05B − $455.00B
= +$20.05B). Sector shares sum to 100.00% in every year.

## Screenshot manifest

| File | Route | Viewport |
| --- | --- | --- |
| `1-overview.jpg` | `#/` | 1280×800 |
| `2-economy.jpg` | `#/economy` | 1280×800 |
| `3-provinces.jpg` | `#/provinces/hanoi` | 1280×800 |
| `4-phone.jpg` | `#/` | 390×844 |

All four are fresh headless-Chromium renders of this build's own code,
taken with a fresh browser profile per capture. See `shots.json`.

## Revision fixes after the first build (independent re-check, 28/11)

- Growth essay: the 2021–2025 average is **6.15%** a year (2.58+8.02+5.05+7.09+8.02 = 30.76 ÷ 5), not 6.35% as first written.
- Economy caption: "Services passed 43% in {year}" was false for years before 2025 (40.95% in 2021) — it now states the year's actual services share, and only claims "passed 43%" for 2025 (43.12%).
- Fertility essay: removed the unsourced "9.6 mean years" of schooling; the sentence now says "more years of schooling".
- Donut labels: at the left/right extremes the white % text spilled off the ring onto the white card (white-on-white: "43.1%" and "37.2%" each lost a glyph in the render). Labels now carry a dark halo (`paint-order="stroke"`), verified legible in a magnified crop of the re-captured economy shot. The `2-economy.jpg` in this repo is the re-capture after these fixes; the other three shots were re-rendered fresh and are byte-identical to the first captures.

## Verification rerun for round 3

- Interaction suite: every route and every control (year switcher 2021–2025
  re-renders every figure; province search/sort/row detail; all nav links);
  zero console errors on all five routes. (Counts in the build report.)
- Data checks: sector shares sum to 100% per year; province populations
  sum to 113,572,156; province areas sum to 331,303 km²; GRDP sums to
  10,915 trillion VND; chart values equal table values (spot-checked 2023).
- Packaging: `MAKEFUN_OUTPUT_DIR=out node main.ts` run twice, outputs
  byte-identical (`diff -r`). No external URL, fetch, XHR, WebSocket, eval
  or service worker anywhere in `app/`; system font stack only.
