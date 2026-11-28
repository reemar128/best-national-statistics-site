// NusaStats data — every figure verified against its named source.
// Figures are shown with their year on the site; nothing here is estimated
// by the site itself. Sources: BPS (Statistics Indonesia), World Bank,
// UNDP, UNESCO, Bank Indonesia, Dukcapil (Ministry of Home Affairs).
"use strict";

const DATA = {
  meta: {
    country: "Indonesia",
    updated: "28 November 2026",
    currency: "Indonesian rupiah (IDR)",
  },

  // --- Overview key indicators (latest verified value of each) ---
  kpi: [
    { id: "population", label: "Population", value: 284.44, unit: "million", year: 2025, note: "BPS mid-year projection", format: "1dp" },
    { id: "gdp", label: "Nominal GDP", value: 23821.1, unit: "Rp trillion", year: 2025, note: "BPS, current prices", format: "1dp" },
    { id: "growth", label: "GDP growth", value: 5.11, unit: "% yoy", year: 2025, note: "BPS, full year", format: "2dp" },
    { id: "inflation", label: "Inflation (CPI)", value: 2.86, unit: "% yoy", year: 2025, note: "BPS, October 2025", format: "2dp" },
    { id: "unemployment", label: "Unemployment", value: 4.85, unit: "%", year: 2025, note: "BPS Sakernas, August 2025", format: "2dp" },
    { id: "poverty", label: "Poverty rate", value: 8.47, unit: "%", year: 2025, note: "BPS, March 2025", format: "2dp" },
  ],

  // --- Year in review: one row per year, only verified values ---
  years: {
    2020: { growth: -2.07, inflation: 1.68, unemployment: null, poverty: null, population: 270.20 },
    2021: { growth: 3.70, inflation: 1.87, unemployment: null, poverty: null, population: null },
    2022: { growth: 5.31, inflation: 5.51, unemployment: 5.86, poverty: null, population: null },
    2023: { growth: 5.05, inflation: 3.61, unemployment: 5.32, poverty: null, population: null },
    2024: { growth: 5.03, inflation: 1.57, unemployment: 4.91, poverty: 9.03, population: 281.60 },
    2025: { growth: 5.11, inflation: 2.90, unemployment: 4.85, poverty: 8.47, population: 284.44 },
  },
  yearNotes: {
    inflation2025: "December 2025, year-on-year (BPS)",
    poverty2024: "March 2024 (BPS)",
    poverty2025: "March 2025 (BPS)",
    unemployment: "August of each year (BPS Sakernas)",
  },

  // --- Population ---
  populationTrend: [
    { year: 2010, value: 237.64, kind: "Census" },
    { year: 2020, value: 270.20, kind: "Census" },
    { year: 2024, value: 281.60, kind: "Projection" },
    { year: 2025, value: 284.44, kind: "Projection" },
  ],
  populationFacts: [
    { label: "Fertility rate", value: "2.13 births per woman", year: 2025, source: "BPS SUPAS 2025" },
    { label: "Share living on Java", value: "55.6%", year: 2025, source: "Dukcapil, Semester II 2025" },
    { label: "Urban population", value: "59.2%", year: 2024, source: "World Bank" },
    { label: "Working-age share (15–64)", value: "69.0%", year: 2025, source: "Dukcapil, Semester II 2025" },
    { label: "Median age", value: "about 31 years", year: 2025, source: "BPS / UN WPP 2024" },
  ],
  ageGroups: [
    { group: "0–14 years", share: 24.2 },
    { group: "15–64 years", share: 68.3 },
    { group: "65+ years", share: 7.5 },
  ],
  provinces: [
    { name: "West Java", island: "Java", population: 50.76, density: 1370, capital: "Bandung" },
    { name: "East Java", island: "Java", population: 42.09, density: 876, capital: "Surabaya" },
    { name: "Central Java", island: "Java", population: 38.23, density: 1113, capital: "Semarang" },
    { name: "North Sumatra", island: "Sumatra", population: 15.79, density: 218, capital: "Medan" },
    { name: "Banten", island: "Java", population: 12.54, density: 1341, capital: "Serang" },
    { name: "Jakarta", island: "Java", population: 10.68, density: 16155, capital: "Jakarta" },
    { name: "Riau", island: "Sumatra", population: 6.81, density: 76, capital: "Pekanbaru" },
    { name: "West Sumatra", island: "Sumatra", population: 5.91, density: 140, capital: "Padang" },
    { name: "Aceh", island: "Sumatra", population: 5.63, density: 99, capital: "Banda Aceh" },
    { name: "Yogyakarta", island: "Java", population: 3.78, density: 1193, capital: "Yogyakarta" },
  ],
  islands: [
    { name: "Java", population: 158.08 },
    { name: "Sumatra", population: 62.26 },
    { name: "Kalimantan", population: 17.95 },
    { name: "Nusa Tenggara", population: 15.94 },
    { name: "Papua", population: 5.82 },
  ],

  // --- Economy ---
  gdpGrowth: [
    { year: 2020, value: -2.07 },
    { year: 2021, value: 3.70 },
    { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
    { year: 2025, value: 5.11 },
  ],
  nominalGdp: [
    { year: 2022, value: 19588.1 },
    { year: 2023, value: 20892.4 },
    { year: 2024, value: 22139.0 },
    { year: 2025, value: 23821.1 },
  ],
  gdpPerCapita: [
    { year: 2024, idr: 78.62, usd: 4960 },
    { year: 2025, idr: 83.70, usd: 5083 },
  ],
  sectors: {
    2024: [
      { name: "Manufacturing", share: 18.98, growth: 4.43 },
      { name: "Wholesale & retail trade", share: 13.07, growth: 4.86 },
      { name: "Agriculture, forestry & fishing", share: 12.61, growth: 0.67 },
      { name: "Construction", share: 10.09, growth: 7.02 },
      { name: "Mining & quarrying", share: 9.15, growth: 4.90 },
      { name: "Transport & storage", share: 6.13, growth: 8.69 },
      { name: "Information & communication", share: 4.34, growth: null },
      { name: "Accommodation & food service", share: 2.64, growth: 8.56 },
      { name: "All other industries", share: 22.99, growth: null },
    ],
    2025: [
      { name: "Manufacturing", share: 19.10, growth: 5.29 },
      { name: "Wholesale & retail trade", share: 13.20, growth: 5.49 },
      { name: "Agriculture, forestry & fishing", share: 13.10, growth: 5.56 },
      { name: "Construction", share: 9.80, growth: 3.81 },
      { name: "Mining & quarrying", share: 8.80, growth: -0.62 },
      { name: "Transport & storage", share: 6.20, growth: null },
      { name: "Information & communication", share: 4.40, growth: null },
      { name: "Accommodation & food service", share: 2.70, growth: null },
      { name: "All other industries", share: 22.70, growth: null },
    ],
  },
  expenditure: [
    { name: "Household consumption", share2024: 54.04, share2025: 53.90 },
  ],

  // --- Prices ---
  inflationAnnual: [
    { year: 2020, value: 1.68 },
    { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 },
    { year: 2023, value: 3.61 },
    { year: 2024, value: 1.57 },
  ],
  inflationMonthly2025: [
    { month: "Mar", value: 1.0 },
    { month: "Apr", value: 2.0 },
    { month: "May", value: 1.6 },
    { month: "Jun", value: 1.9 },
    { month: "Jul", value: 2.4 },
    { month: "Aug", value: 2.3 },
    { month: "Sep", value: 2.7 },
    { month: "Oct", value: 2.9 },
    { month: "Nov", value: 2.7 },
    { month: "Dec", value: 2.9 },
  ],
  inflationComponents: [
    { name: "Core inflation", value: 2.36, note: "excludes volatile food and administered prices" },
    { name: "Volatile food", value: 6.59, note: "led by gold jewellery, red chillies, eggs" },
    { name: "Administered prices", value: 1.45, note: "government-set prices" },
  ],
  inflationTarget: "Bank Indonesia target range: 1.5–3.5% (2025)",

  // --- Labour ---
  unemployment: [
    { year: 2022, value: 5.86 },
    { year: 2023, value: 5.32 },
    { year: 2024, value: 4.91 },
    { year: 2025, value: 4.85 },
  ],
  labourFacts: [
    { label: "Unemployed people", value: "7.46 million", year: 2025, source: "BPS Sakernas, August 2025" },
    { label: "Average monthly wage", value: "Rp 3.33 million", year: 2025, source: "BPS, August 2025 (+1.94% yoy)" },
    { label: "Informal employment", value: "57.8% of workers", year: 2025, source: "BPS Sakernas" },
    { label: "Working-age population", value: "199.0 million", year: 2025, source: "Dukcapil, Semester II 2025" },
  ],

  // --- Poverty ---
  poverty: [
    { period: "Mar 2024", value: 9.03, people: 25.22 },
    { period: "Sep 2024", value: 8.57, people: 24.06 },
    { period: "Mar 2025", value: 8.47, people: 23.85 },
    { period: "Sep 2025", value: 8.25, people: 23.36 },
  ],
  povertyLine: "Rp 609,160 per person per month (March 2025, BPS)",
  gini: [
    { period: "Mar 2025", value: 0.375 },
    { period: "Sep 2025", value: 0.363 },
  ],

  // --- Health & education ---
  human: [
    { label: "Life expectancy at birth", value: "71.3 years", year: 2024, source: "World Bank" },
    { label: "Life expectancy, women", value: "73.4 years", year: 2024, source: "World Bank" },
    { label: "Life expectancy, men", value: "69.2 years", year: 2024, source: "World Bank" },
    { label: "Human Development Index", value: "0.728 (rank 113 of 193)", year: 2023, source: "UNDP Human Development Report 2025" },
    { label: "Mean years of schooling", value: "8.7 years", year: 2023, source: "UNDP" },
    { label: "Expected years of schooling", value: "13.3 years", year: 2023, source: "UNDP" },
    { label: "Adult literacy rate", value: "96%", year: 2020, source: "UNESCO / World Bank" },
    { label: "Primary school completion", value: "98.1%", year: 2023, source: "World Bank" },
    { label: "Infant mortality", value: "15.2 per 1,000 live births", year: 2024, source: "World Bank" },
    { label: "Under-5 mortality", value: "17.7 per 1,000 live births", year: 2024, source: "World Bank" },
    { label: "Internet users", value: "72.8% of population", year: 2024, source: "World Bank" },
    { label: "Population density", value: "149.8 people per km²", year: 2024, source: "World Bank" },
  ],

  // --- Sources (shown on the Data page) ---
  sources: [
    { name: "BPS — Statistics Indonesia", what: "Population projections and census; GDP and growth; CPI inflation; Sakernas labour force survey; poverty and Gini (Susenas); Statistical Yearbook of Indonesia 2025", years: "2020–2025" },
    { name: "BPS Intercensal Population Survey (SUPAS) 2025", what: "Fertility rate 2.13; population growth 2020–2025", years: "2025" },
    { name: "Dukcapil, Ministry of Home Affairs", what: "Registered population by province and island; working-age share", years: "Semester II 2025" },
    { name: "World Bank — World Development Indicators", what: "Life expectancy; infant and under-5 mortality; literacy; school completion; internet users; urban share; population density", years: "2020–2024" },
    { name: "UNDP — Human Development Report 2025", what: "Human Development Index 0.728, rank 113 of 193; mean and expected years of schooling", years: "2023 data" },
    { name: "Bank Indonesia", what: "Inflation target range 1.5–3.5%; foreign exchange reserves (context)", years: "2025" },
  ],
  methods: [
    "Population 2025 is BPS's mid-year projection from the 2020 census; Dukcapil's registered count (288.3 million, Semester II 2025) is a different measure and is shown separately where used.",
    "GDP growth is year-on-year at constant 2010 prices; nominal GDP is at current market prices.",
    "Inflation is the year-on-year change in the consumer price index (base year 2022 = 100).",
    "Unemployment is the open unemployment rate from Sakernas, measured each August and February.",
    "Poverty uses BPS's national poverty line (cost of minimum food plus minimum non-food needs), measured each March and September.",
    "A dash (—) means the figure is not in the published series used here, not zero.",
  ],
};
