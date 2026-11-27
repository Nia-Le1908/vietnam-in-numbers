# Vietnam in Numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Nia-Le1908/vietnam-in-numbers/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Nia-Le1908/vietnam-in-numbers/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

A national statistics site for Viet Nam — GDP, trade, investment, people,
and all 34 provinces and cities after the 1 July 2025 merger. Every figure
carries its year and its source, and the site works entirely offline:
static files, no network requests, no framework.

## What is inside

- **Overview** — 2025 at a glance (population 102.3M, GDP $514B, growth
  8.02%), the 2021–2025 growth chart, and the five largest provinces.
- **Economy** — a year switcher (2021–2025) driving every figure on the
  page: GDP, trade balance, FDI, CPI, unemployment, sector shares, the
  exports/imports chart, and the six biggest trading partners for 2024.
- **People** — age structure, urban/rural split, work, income and
  schooling for 2024, including the 1.91 fertility rate and the 48.4
  dependency ratio.
- **Provinces** — all 34 provinces and cities, searchable and sortable,
  with a detail card per place (population, area, density, GRDP).
- **Reports** — four short reads drawn from the numbers, plus a
  2021–2025 summary table.

## Sources

General Statistics Office / National Statistics Office (NSO) of Viet Nam
(annual releases 2021–2025, Q4 & 2025 report, January 2026), General
Department of Customs, GSO population and labour-force surveys 2024,
Ministry of Home Affairs (provincial counts published with the 2025
merger), UNDP / World Bank, UN World Population Prospects.

Two honest footnotes are carried on the site itself: the provincial
populations are administrative counts that sum to 113.6M against the
census-based national total of 101.3M (they count residents differently),
and provincial GRDP figures are rounded estimates, labelled as such.

## Run it

```sh
node serve.ts   # http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library
(`vendor/makefun-frontend.ts`, unchanged from the kit).

## License

MIT — see [LICENSE](LICENSE).
