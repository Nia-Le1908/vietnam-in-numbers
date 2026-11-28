[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Nia-Le1908/vietnam-in-numbers/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Nia-Le1908/vietnam-in-numbers/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

# Vietnam in Numbers

Vietnam's national statistics in figures — population, GDP, trade, provinces and people, 2021–2025, every number sourced. A static site: open `app/index.html`, or serve `app/` with any static server.

## Routes

- `#/` Overview — 2025 at a glance, five-year growth chart, largest provinces, report takeaways
- `#/economy` Economy — year switcher 2021–2025, sector shares, exports, trading partners, FDI
- `#/people` People — age structure, urban share, employment, schooling
- `#/provinces` Provinces — all 34 provinces after the July 2025 merger; search, sort, click a row for its detail
- `#/reports` Reports — four short essays with the numbers behind them, plus a five-year summary table

## Sources

General Statistics Office (NSO) 2021–2025 · General Department of Vietnam Customs · Ministry of Home Affairs, July 2025 merger · UNDP / World Bank · UN World Population Prospects.

A note on the numbers: the national population (102.3m in 2025) is the census base. The 34 provinces use provincial register counts, which sum to 113.6m — a different counting base, not a rescaling. Provincial GRDP is a rounded estimate, labelled as such on the site.

## Build

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `output/dossier.json` with the vendored make.fun library:

```
MAKEFUN_OUTPUT_DIR=out node main.ts
```

See `REVIEW.md` for the round-3 review, route tour and screenshot manifest.
