# best-national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/reemar128/best-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/reemar128/best-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaStats — Indonesia in Numbers. A national statistics site for Indonesia, built as plain static files: population, economy, prices, labour, health, education and regions, with real figures that each carry their source and year.

## Run it

```sh
python3 -m http.server 8080 --directory app
# open http://localhost:8080
```

Or serve `app/` with any static HTTP server. The site works with no network request: all charts are hand-drawn on Canvas 2D, all data is local.

## What it does

- **Overview** — six headline indicators, GDP-growth and population charts, a year selector (2020–2025) and a year-in-review table.
- **Population** — age-structure and trend charts, population facts, largest provinces.
- **Economy** — GDP growth / nominal GDP switcher, GDP-by-industry chart with a 2024/2025 toggle, sector table.
- **Prices & inflation** — annual and monthly-2025 inflation views, component breakdown for October 2025.
- **Labour** — unemployment trend, formal vs informal donut, wages and facts.
- **Health & Education** — access chart and a full indicator table.
- **Regions** — searchable, sortable province table, a province picker with a detail card, population by island group.
- **Data & Sources** — every table as a downloadable CSV, named sources and methodology notes.

## Data sources

BPS — Statistics Indonesia (population, GDP, CPI, Sakernas, poverty), BPS SUPAS 2025, Dukcapil (Ministry of Home Affairs), World Bank World Development Indicators, UNDP Human Development Report 2025, UNESCO, Bank Indonesia. Every figure on the site shows its year; the full source list is on the Data & Sources page.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22+, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=arsk6sc9&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
