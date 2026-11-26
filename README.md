# worldstats

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/LaomaiAI/worldstats/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/LaomaiAI/worldstats/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

WorldStats is a national statistics explorer: real 2023 figures from the World Bank and the United Nations for 12 major countries - population, GDP, GDP per capita, life expectancy, median age, urban share, internet use, CO2 per capita, unemployment and land area - with sortable rankings, side-by-side comparisons, full country profiles, and a sources-and-method page. The whole site is static files that run offline in any browser, desktop or phone.

## Run it

```sh
node main.ts
# copies app/ into ./out - serve ./out with any static server,
# or just open out/index.html (or app/index.html) in a browser.
```

## What is inside

- `main.ts` - entrypoint: copies `app/` into `$MAKEFUN_OUTPUT_DIR` (or `./out` locally). Node 22, no dependencies, no network, deterministic.
- `app/` - the site itself: `index.html` (home, charts, country cards), `rankings.html` (sortable, filterable table), `country.html` (profile for one country, `?c=USA`), `compare.html` (compare up to three countries), `indicators.html` (what each measure means), `methodology.html` (sources and rounding), `data.js` (the figures), `app.js` (formatting, SVG charts, tables), `styles.css` (the design).
- `screenshots/` - real renders: desktop home, rankings, country profile, comparison, and phone home.

## Figures

Population, median age and life expectancy: UN World Population Prospects 2024 (2023 estimates). GDP, GDP per capita, urban share, internet users, unemployment: World Bank World Development Indicators (2023). CO2 per capita: 2022. Land area: World Bank. Figures are rounded; see the methodology page in the site for the full notes.

---

Entered on [make.fun](https://make.fun/?ref=9q0y5c7w&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards
