// WorldStats dataset.
// Figures are rounded 2023 values from the World Bank World Development
// Indicators and the UN World Population Prospects 2024, as published in
// 2024. Population in millions; GDP in current US$ billions; GDP per
// capita in current US$; life expectancy in years; median age in years;
// urban and internet users as % of population; CO2 as tonnes per capita
// (2022); unemployment as % of labour force; area in thousands of sq km.
// Density is computed from population and area. See methodology.html.
window.COUNTRY_DATA = [
  { code: "USA", name: "United States", capital: "Washington, D.C.", region: "North America",
    population: 335.0, gdp: 27361, gdppc: 81695, life: 78.4, medage: 38.5,
    urban: 83, internet: 92, co2: 14.0, unemp: 3.6, area: 9834,
    blurb: "The world's largest economy, with the highest GDP per capita of any large country." },
  { code: "CHN", name: "China", capital: "Beijing", region: "East Asia",
    population: 1411.0, gdp: 17795, gdppc: 12614, life: 78.2, medage: 39.0,
    urban: 64, internet: 77, co2: 7.9, unemp: 5.2, area: 9597,
    blurb: "The world's second-largest economy and its largest manufacturer and exporter." },
  { code: "IND", name: "India", capital: "New Delhi", region: "South Asia",
    population: 1429.0, gdp: 3550, gdppc: 2485, life: 67.7, medage: 28.2,
    urban: 36, internet: 46, co2: 1.9, unemp: 8.0, area: 3287,
    blurb: "The world's most populous country, with the youngest large workforce." },
  { code: "JPN", name: "Japan", capital: "Tokyo", region: "East Asia",
    population: 125.1, gdp: 4213, gdppc: 33669, life: 84.0, medage: 48.6,
    urban: 92, internet: 84, co2: 8.6, unemp: 2.6, area: 378,
    blurb: "The longest-lived large population on earth, and the oldest median age." },
  { code: "DEU", name: "Germany", capital: "Berlin", region: "Europe",
    population: 84.7, gdp: 4456, gdppc: 52646, life: 81.0, medage: 46.3,
    urban: 77, internet: 92, co2: 7.7, unemp: 3.0, area: 357,
    blurb: "Europe's largest economy, built on manufacturing and exports." },
  { code: "GBR", name: "United Kingdom", capital: "London", region: "Europe",
    population: 68.4, gdp: 3340, gdppc: 48867, life: 81.3, medage: 40.6,
    urban: 84, internet: 97, co2: 5.2, unemp: 4.0, area: 244,
    blurb: "A services-led economy with the highest internet use in this set." },
  { code: "FRA", name: "France", capital: "Paris", region: "Europe",
    population: 68.2, gdp: 3031, gdppc: 44403, life: 83.3, medage: 42.3,
    urban: 81, internet: 93, co2: 4.6, unemp: 7.3, area: 551,
    blurb: "Western Europe's second-largest economy, with low-carbon electricity." },
  { code: "BRA", name: "Brazil", capital: "Brasilia", region: "South America",
    population: 216.4, gdp: 2174, gdppc: 10044, life: 75.9, medage: 33.5,
    urban: 87, internet: 84, co2: 2.2, unemp: 8.0, area: 8515,
    blurb: "South America's largest country and economy, home to most of the Amazon." },
  { code: "MEX", name: "Mexico", capital: "Mexico City", region: "North America",
    population: 129.7, gdp: 1793, gdppc: 13827, life: 75.4, medage: 29.5,
    urban: 81, internet: 80, co2: 3.5, unemp: 2.8, area: 1964,
    blurb: "The United States' largest trading partner, with a young workforce." },
  { code: "IDN", name: "Indonesia", capital: "Jakarta", region: "Southeast Asia",
    population: 277.5, gdp: 1371, gdppc: 4941, life: 71.3, medage: 29.6,
    urban: 58, internet: 66, co2: 2.5, unemp: 3.3, area: 1905,
    blurb: "The world's largest archipelago and fourth most populous country." },
  { code: "NGA", name: "Nigeria", capital: "Abuja", region: "Africa",
    population: 223.8, gdp: 363, gdppc: 1622, life: 54.6, medage: 18.1,
    urban: 54, internet: 42, co2: 0.6, unemp: 5.4, area: 924,
    blurb: "Africa's most populous country, with the youngest median age in this set." },
  { code: "EGY", name: "Egypt", capital: "Cairo", region: "Africa",
    population: 112.7, gdp: 396, gdppc: 3513, life: 71.6, medage: 24.5,
    urban: 43, internet: 72, co2: 2.3, unemp: 7.0, area: 1001,
    blurb: "The Arab world's most populous country, centred on the Nile." }
];

// World aggregates for the same year, for the "vs world" comparisons.
window.WORLD_DATA = {
  population: 8020, gdp: 105400, gdppc: 13140, life: 71.4, medage: 30.4,
  urban: 57, internet: 67, co2: 4.6, unemp: 5.8, area: 148940
};

// Indicator metadata: label, unit, formatting, and whether higher is better.
window.INDICATORS = [
  { key: "population", label: "Population", unit: "million", decimals: 1, higherBetter: null },
  { key: "gdp", label: "GDP", unit: "US$ bn", decimals: 0, higherBetter: null },
  { key: "gdppc", label: "GDP per capita", unit: "US$", decimals: 0, higherBetter: true },
  { key: "life", label: "Life expectancy", unit: "years", decimals: 1, higherBetter: true },
  { key: "medage", label: "Median age", unit: "years", decimals: 1, higherBetter: null },
  { key: "urban", label: "Urban population", unit: "%", decimals: 0, higherBetter: null },
  { key: "internet", label: "Internet users", unit: "% of pop.", decimals: 0, higherBetter: true },
  { key: "co2", label: "CO2 per capita", unit: "tonnes", decimals: 1, higherBetter: false },
  { key: "unemp", label: "Unemployment", unit: "% of labour", decimals: 1, higherBetter: false },
  { key: "area", label: "Land area", unit: "1,000 km2", decimals: 0, higherBetter: null }
];

window.DENSITY = function (c) {
  return Math.round(c.population * 1000 / c.area);
};
