// NusaStats — router, charts and controls. All charts are drawn by hand
// on Canvas 2D; no library, no network. Data comes from data.js (DATA).
"use strict";

/* ---------- tiny helpers ---------- */
const $ = (id) => document.getElementById(id);
const fmt = (n, dp) => Number(n).toLocaleString("en-US", {
  minimumFractionDigits: dp, maximumFractionDigits: dp,
});
const dash = "—";

/* ---------- canvas setup ---------- */
function fitCanvas(cv) {
  const dpr = window.devicePixelRatio || 1;
  const w = cv.clientWidth;
  const h = parseInt(cv.getAttribute("height"), 10) || 220;
  cv.width = Math.max(1, Math.round(w * dpr));
  cv.height = Math.round(h * dpr);
  const ctx = cv.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

const COLORS = {
  ink: "#16232b", muted: "#5b6b73", grid: "#e7e0cd",
  teal: "#2a7f7a", amber: "#e8a33d", coral: "#d95d39",
  brand: "#0f3d3e", good: "#2e7d4f",
};

function drawAxes(ctx, pad, w, h, yMin, yMax, yTicks) {
  ctx.strokeStyle = COLORS.grid;
  ctx.fillStyle = COLORS.muted;
  ctx.font = "11px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 1;
  for (const t of yTicks) {
    const y = pad.t + (yMax - t) / (yMax - yMin) * (h - pad.t - pad.b);
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
    ctx.fillText(String(t), pad.l - 8, y);
  }
  ctx.strokeStyle = "#c9c2ae";
  ctx.beginPath(); ctx.moveTo(pad.l, h - pad.b); ctx.lineTo(w - pad.r, h - pad.b); ctx.stroke();
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const raw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const r = raw / mag;
  const step = r <= 1 ? mag : r <= 2 ? 2 * mag : r <= 5 ? 5 * mag : 10 * mag;
  const ticks = [];
  for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) ticks.push(Math.round(v * 100) / 100);
  return ticks.length ? ticks : [min, max];
}

/* ---------- line chart ---------- */
function drawLine(cv, labels, values, opts) {
  const { ctx, w, h } = fitCanvas(cv);
  const pad = { t: 14, r: 12, b: 26, l: 46 };
  let lo = Math.min(...values), hi = Math.max(...values);
  if (opts && opts.floor !== undefined) lo = Math.min(lo, opts.floor);
  if (opts && opts.zeroLine) { lo = Math.min(lo, 0); hi = Math.max(hi, 0); }
  const span = (hi - lo) || 1;
  lo -= span * 0.12; hi += span * 0.12;
  const ticks = niceTicks(lo, hi, 4);
  drawAxes(ctx, pad, w, h, lo, hi, ticks);
  const x = (i) => pad.l + i * (w - pad.l - pad.r) / Math.max(1, labels.length - 1);
  const y = (v) => pad.t + (hi - v) / (hi - lo) * (h - pad.t - pad.b);
  if (opts && opts.zeroLine) {
    ctx.strokeStyle = "#b9ac8d"; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(pad.l, y(0)); ctx.lineTo(w - pad.r, y(0)); ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.strokeStyle = (opts && opts.color) || COLORS.teal;
  ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.lineCap = "round";
  ctx.beginPath();
  values.forEach((v, i) => { i === 0 ? ctx.moveTo(x(i), y(v)) : ctx.lineTo(x(i), y(v)); });
  ctx.stroke();
  ctx.font = "600 11px system-ui, sans-serif";
  values.forEach((v, i) => {
    ctx.fillStyle = (opts && opts.color) || COLORS.teal;
    ctx.beginPath(); ctx.arc(x(i), y(v), 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = COLORS.ink; ctx.textAlign = "center"; ctx.textBaseline = "bottom";
    ctx.fillText(fmt(v, opts && opts.dp !== undefined ? opts.dp : 2), Math.min(Math.max(x(i), pad.l + 18), w - pad.r - 18), y(v) - 7);
  });
  ctx.fillStyle = COLORS.muted; ctx.font = "11px system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "top";
  labels.forEach((lb, i) => ctx.fillText(lb, x(i), h - pad.b + 6));
}

/* ---------- vertical bar chart ---------- */
function drawBars(cv, labels, values, opts) {
  const { ctx, w, h } = fitCanvas(cv);
  const pad = { t: 22, r: 12, b: 26, l: 46 };
  const lo = 0, hi = Math.max(...values) * 1.15;
  const ticks = niceTicks(lo, hi, 4);
  drawAxes(ctx, pad, w, h, lo, hi, ticks);
  const slot = (w - pad.l - pad.r) / labels.length;
  const bw = Math.min(46, slot * 0.62);
  const y = (v) => pad.t + (hi - v) / (hi - lo) * (h - pad.t - pad.b);
  const color = (opts && opts.color) || COLORS.teal;
  values.forEach((v, i) => {
    const cx = pad.l + slot * i + slot / 2;
    ctx.fillStyle = Array.isArray(color) ? color[i % color.length] : color;
    ctx.fillRect(cx - bw / 2, y(v), bw, h - pad.b - y(v));
    ctx.fillStyle = COLORS.ink; ctx.font = "600 11px system-ui, sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "bottom";
    ctx.fillText(fmt(v, opts && opts.dp !== undefined ? opts.dp : 1), cx, y(v) - 5);
  });
  ctx.fillStyle = COLORS.muted; ctx.font = "11px system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "top";
  labels.forEach((lb, i) => ctx.fillText(lb, pad.l + slot * i + slot / 2, h - pad.b + 6));
}

/* ---------- horizontal bar chart ---------- */
function drawHBars(cv, labels, values, opts) {
  const { ctx, w, h } = fitCanvas(cv);
  const pad = { t: 8, r: 56, b: 8, l: 8 };
  const maxV = Math.max(...values);
  const rowH = (h - pad.t - pad.b) / labels.length;
  const barH = Math.min(26, rowH * 0.55);
  ctx.font = "12px system-ui, sans-serif";
  const widest = Math.max(...labels.map((lb) => ctx.measureText(lb).width));
  const labelW = Math.min(widest + 8, w * 0.45);
  const x0 = pad.l + labelW;
  const x1 = w - pad.r;
  const color = (opts && opts.color) || COLORS.teal;
  labels.forEach((lb, i) => {
    const cy = pad.t + rowH * i + rowH / 2;
    ctx.fillStyle = COLORS.ink; ctx.font = "12px system-ui, sans-serif";
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText(lb, x0 - 8, cy);
    const bw = (values[i] / maxV) * (x1 - x0);
    ctx.fillStyle = Array.isArray(color) ? color[i % color.length] : color;
    ctx.fillRect(x0, cy - barH / 2, bw, barH);
    ctx.fillStyle = COLORS.ink; ctx.font = "600 12px system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(fmt(values[i], opts && opts.dp !== undefined ? opts.dp : 2) + (opts && opts.suffix ? opts.suffix : ""), x0 + bw + 6, cy);
  });
}

/* ---------- donut chart ---------- */
function drawDonut(cv, parts) {
  const { ctx, w, h } = fitCanvas(cv);
  const cx = w / 2 - 40, cy = h / 2, r = Math.min(84, h / 2 - 14), inner = r * 0.58;
  let a0 = -Math.PI / 2;
  for (const p of parts) {
    const a1 = a0 + (p.value / 100) * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, a0, a1); ctx.closePath();
    ctx.fillStyle = p.color; ctx.fill();
    a0 = a1;
  }
  ctx.beginPath(); ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = "#fff"; ctx.fill();
  ctx.fillStyle = COLORS.brand; ctx.font = "700 17px Georgia, serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(parts[0].value + "%", cx, cy - 8);
  ctx.font = "11px system-ui, sans-serif"; ctx.fillStyle = COLORS.muted;
  ctx.fillText(parts[0].label, cx, cy + 12);
  let ly = 26;
  ctx.textAlign = "left"; ctx.textBaseline = "middle";
  for (const p of parts) {
    ctx.fillStyle = p.color; ctx.fillRect(w - 118, ly - 6, 12, 12);
    ctx.fillStyle = COLORS.ink; ctx.font = "12px system-ui, sans-serif";
    ctx.fillText(p.label + " " + p.value + "%", w - 100, ly);
    ly += 24;
  }
}

/* ---------- router ---------- */
const PAGES = ["overview", "population", "economy", "prices", "labour", "health", "regions", "data"];
let currentPage = "overview";

function route() {
  const hash = location.hash.replace(/^#\/?/, "") || "overview";
  const page = PAGES.includes(hash) ? hash : "overview";
  currentPage = page;
  for (const p of PAGES) {
    const el = $("page-" + p);
    if (el) el.hidden = (p !== page);
  }
  document.querySelectorAll("[data-nav]").forEach((a) => {
    a.classList.toggle("active", a.dataset.nav === page);
  });
  drawPage(page);
  window.scrollTo(0, 0);
}

function drawPage(page) {
  if (page === "overview") { drawOverviewCharts(); }
  if (page === "population") { drawPopulationCharts(); }
  if (page === "economy") { drawEconomyCharts(); }
  if (page === "prices") { drawPricesChart(); }
  if (page === "labour") { drawLabourCharts(); }
  if (page === "health") { drawHealthChart(); }
  if (page === "regions") { drawIslandsChart(); }
}

/* ---------- overview ---------- */
function renderKpis() {
  const wrap = $("kpiCards");
  wrap.innerHTML = DATA.kpi.map((k) =>
    '<div class="kpi"><div class="kpi-label">' + k.label + '</div>' +
    '<div class="kpi-value">' + fmt(k.value, k.format === "2dp" ? 2 : 1) +
    ' <small>' + k.unit + '</small></div>' +
    '<p class="kpi-note">' + k.year + ' · ' + k.note + '</p></div>'
  ).join("");
}

function renderYearTable(year) {
  const y = DATA.years[year];
  const rows = [
    ["GDP growth", y.growth === null ? dash : fmt(y.growth, 2) + " % yoy", year, "BPS"],
    ["Inflation (CPI)", y.inflation === null ? dash : fmt(y.inflation, 2) + " % yoy", year, year === 2025 ? "BPS, December (yoy)" : "BPS, annual average"],
    ["Unemployment", y.unemployment === null ? dash : fmt(y.unemployment, 2) + " %", year, "BPS Sakernas, August"],
    ["Poverty rate", y.poverty === null ? dash : fmt(y.poverty, 2) + " %", year, year === 2024 ? "BPS, March 2024" : "BPS, March 2025"],
    ["Population", y.population === null ? dash : fmt(y.population, 2) + " million", year, "BPS"],
  ];
  $("yearTable").querySelector("tbody").innerHTML = rows.map((r) =>
    "<tr><td>" + r[0] + "</td><td>" + r[1] + "</td><td>" + r[2] + "</td><td>" + r[3] + "</td></tr>"
  ).join("");
  $("yearHint").textContent = year === 2025
    ? "Inflation shown is December 2025, year-on-year; poverty is March 2025."
    : "A dash means the figure is not in the published series used here.";
}

function drawOverviewCharts() {
  drawLine($("chartGrowth"),
    DATA.gdpGrowth.map((d) => String(d.year)),
    DATA.gdpGrowth.map((d) => d.value),
    { zeroLine: true, color: COLORS.teal, dp: 2 });
  drawBars($("chartPop"),
    DATA.populationTrend.map((d) => String(d.year)),
    DATA.populationTrend.map((d) => d.value),
    { color: COLORS.amber, dp: 1 });
}

/* ---------- population ---------- */
function drawPopulationCharts() {
  drawHBars($("chartAge"),
    DATA.ageGroups.map((d) => d.group),
    DATA.ageGroups.map((d) => d.share),
    { color: [COLORS.teal, COLORS.amber, COLORS.coral], suffix: "%", dp: 1 });
  drawBars($("chartPop2"),
    DATA.populationTrend.map((d) => String(d.year)),
    DATA.populationTrend.map((d) => d.value),
    { color: COLORS.teal, dp: 1 });
}

function renderPopFacts() {
  $("popFacts").innerHTML = DATA.populationFacts.map((f) =>
    '<div class="fact-item"><dt>' + f.label + '</dt><dd>' + f.value + ' · ' + f.year + ' — ' + f.source + '</dd></div>'
  ).join("");
  $("popProvTable").querySelector("tbody").innerHTML = DATA.provinces.slice(0, 5).map((p) =>
    "<tr><td>" + p.name + "</td><td>" + p.island + "</td><td>" + fmt(p.population, 2) + "</td><td>" + fmt(p.density, 0) + "</td></tr>"
  ).join("");
}

/* ---------- economy ---------- */
function drawEconomyCharts() {
  const metric = $("econMetric").value;
  if (metric === "growth") {
    $("econChartTitle").textContent = "GDP growth, 2020–2025";
    $("econChartNote").textContent = "Real GDP growth, % year-on-year. Source: BPS.";
    drawLine($("chartEcon"),
      DATA.gdpGrowth.map((d) => String(d.year)),
      DATA.gdpGrowth.map((d) => d.value),
      { zeroLine: true, color: COLORS.teal, dp: 2 });
  } else {
    $("econChartTitle").textContent = "Nominal GDP, 2022–2025";
    $("econChartNote").textContent = "GDP at current market prices, Rp trillion. Source: BPS.";
    drawLine($("chartEcon"),
      DATA.nominalGdp.map((d) => String(d.year)),
      DATA.nominalGdp.map((d) => d.value),
      { color: COLORS.amber, dp: 0 });
  }
  const sy = $("sectorYear").value;
  drawHBars($("chartSectors"),
    DATA.sectors[sy].map((d) => d.name),
    DATA.sectors[sy].map((d) => d.share),
    { color: [COLORS.teal, COLORS.amber, COLORS.coral, "#7a9e7e", "#4a6fa5", "#8a6fb8", "#c98a3d", "#5b8c8a", "#9aa5a1"], suffix: "%", dp: 2 });
  renderSectorTable(sy);
}

function renderSectorTable(year) {
  $("sectorTable").querySelector("tbody").innerHTML = DATA.sectors[year].map((s) =>
    "<tr><td>" + s.name + "</td><td>" + fmt(s.share, 2) + "</td><td>" +
    (s.growth === null ? dash : fmt(s.growth, 2)) + "</td></tr>"
  ).join("");
  $("sectorTableNote").textContent = year + ". Source: BPS" +
    (year === "2024" ? ", Economic Growth Q4-2024 release." : ", 2025 annual figures.");
}

/* ---------- prices ---------- */
function drawPricesChart() {
  const mode = $("priceMetric").value;
  if (mode === "annual") {
    $("priceChartTitle").textContent = "Annual inflation, 2020–2024";
    $("priceChartNote").textContent = "CPI inflation, % year-on-year, annual average. Source: BPS.";
    drawLine($("chartPrices"),
      DATA.inflationAnnual.map((d) => String(d.year)),
      DATA.inflationAnnual.map((d) => d.value),
      { color: COLORS.coral, dp: 2 });
  } else {
    $("priceChartTitle").textContent = "Monthly inflation, 2025";
    $("priceChartNote").textContent = "CPI inflation, % year-on-year, March–December 2025. Source: BPS.";
    drawBars($("chartPrices"),
      DATA.inflationMonthly2025.map((d) => d.month),
      DATA.inflationMonthly2025.map((d) => d.value),
      { color: COLORS.coral, dp: 1 });
  }
}

function renderComponents() {
  $("compTable").innerHTML = DATA.inflationComponents.map((c) =>
    "<tr><td>" + c.name + "</td><td>" + fmt(c.value, 2) + "</td><td>" + c.note + "</td></tr>"
  ).join("");
}

/* ---------- labour ---------- */
function drawLabourCharts() {
  drawLine($("chartUnemp"),
    DATA.unemployment.map((d) => String(d.year)),
    DATA.unemployment.map((d) => d.value),
    { color: COLORS.teal, dp: 2 });
  drawDonut($("chartInformal"), [
    { label: "Informal", value: 57.8, color: COLORS.amber },
    { label: "Formal", value: 42.2, color: COLORS.teal },
  ]);
}

function renderLabourFacts() {
  $("labourFacts").innerHTML = DATA.labourFacts.map((f) =>
    '<div class="fact-item"><dt>' + f.label + '</dt><dd>' + f.value + ' · ' + f.year + ' — ' + f.source + '</dd></div>'
  ).join("");
}

/* ---------- health ---------- */
function drawHealthChart() {
  drawHBars($("chartAccess"),
    ["Primary completion", "Adult literacy", "Internet users", "Urban population"],
    [98.1, 96.0, 72.8, 59.2],
    { color: COLORS.teal, suffix: "%", dp: 1 });
}

function renderHumanTable() {
  $("humanTable").innerHTML = DATA.human.map((h) =>
    "<tr><td>" + h.label + "</td><td>" + h.value + "</td><td>" + h.year + "</td><td>" + h.source + "</td></tr>"
  ).join("");
}

/* ---------- regions ---------- */
function filteredProvinces() {
  const q = $("provSearch").value.trim().toLowerCase();
  const sort = $("provSort").value;
  let list = DATA.provinces.filter((p) => !q || p.name.toLowerCase().includes(q) || p.island.toLowerCase().includes(q));
  if (sort === "population") list.sort((a, b) => b.population - a.population);
  if (sort === "density") list.sort((a, b) => b.density - a.density);
  if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function renderProvTable() {
  const list = filteredProvinces();
  $("provTable").querySelector("tbody").innerHTML = list.length ? list.map((p) =>
    "<tr><td>" + p.name + "</td><td>" + p.island + "</td><td>" + p.capital + "</td><td>" +
    fmt(p.population, 2) + "</td><td>" + fmt(p.density, 0) + "</td></tr>"
  ).join("") : '<tr><td colspan="5">No province matches that search.</td></tr>';
  $("provCount").textContent = "Showing " + list.length + " of " + DATA.provinces.length +
    " provinces in this table (the ten largest). Source: BPS, mid-2025.";
}

function renderProvPicker() {
  const sel = $("provPicker");
  sel.innerHTML = DATA.provinces.map((p) => '<option value="' + p.name + '">' + p.name + "</option>").join("");
  renderProvDetail();
}

function renderProvDetail() {
  const p = DATA.provinces.find((x) => x.name === $("provPicker").value) || DATA.provinces[0];
  const share = (p.population / 284.44 * 100).toFixed(1);
  $("provDetail").innerHTML =
    '<div><dt>Province</dt><dd>' + p.name + ' (' + p.island + ')</dd></div>' +
    '<div><dt>Capital</dt><dd>' + p.capital + '</dd></div>' +
    '<div><dt>Population, mid-2025</dt><dd>' + fmt(p.population, 2) + ' million</dd></div>' +
    '<div><dt>Share of Indonesia</dt><dd>' + share + '%</dd></div>' +
    '<div><dt>Density</dt><dd>' + fmt(p.density, 0) + ' people per km²</dd></div>' +
    '<div><dt>Source</dt><dd>BPS, mid-2025 provincial figures</dd></div>';
}

function drawIslandsChart() {
  drawHBars($("chartIslands"),
    DATA.islands.map((d) => d.name),
    DATA.islands.map((d) => d.population),
    { color: [COLORS.teal, COLORS.amber, COLORS.coral, "#7a9e7e", "#4a6fa5"], suffix: "m", dp: 2 });
}

/* ---------- data tables & CSV ---------- */
function csvCell(v) {
  const s = String(v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function downloadCsv(name, header, rows) {
  const text = [header, ...rows].map((r) => r.map(csvCell).join(",")).join("\n") + "\n";
  const blob = new Blob([text], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

const CSV_BUILDERS = {
  population: () => ({
    name: "nusastats-population.csv",
    header: ["Year", "Population (million)", "Measure", "Source"],
    rows: DATA.populationTrend.map((d) => [d.year, d.value, d.kind, "BPS"]),
  }),
  gdp: () => {
    const byYear = {};
    DATA.gdpGrowth.forEach((d) => { byYear[d.year] = { growth: d.value }; });
    DATA.nominalGdp.forEach((d) => { byYear[d.year] = byYear[d.year] || {}; byYear[d.year].nominal = d.value; });
    return {
      name: "nusastats-gdp.csv",
      header: ["Year", "Real growth (% yoy)", "Nominal GDP (Rp trillion)", "Source"],
      rows: Object.keys(byYear).sort().map((y) => [
        y, byYear[y].growth, byYear[y].nominal === undefined ? "" : byYear[y].nominal, "BPS",
      ]),
    };
  },
  inflation: () => ({
    name: "nusastats-inflation.csv",
    header: ["Period", "CPI inflation (% yoy)", "Source"],
    rows: [
      ...DATA.inflationAnnual.map((d) => [d.year, d.value, "BPS annual average"]),
      ...DATA.inflationMonthly2025.map((d) => [d.month + " 2025", d.value, "BPS monthly"]),
    ],
  }),
  poverty: () => {
    const gini = { "Mar 2025": 0.375, "Sep 2025": 0.363 };
    return {
      name: "nusastats-poverty.csv",
      header: ["Period", "Poverty rate (%)", "Poor people (million)", "Gini ratio", "Source"],
      rows: DATA.poverty.map((d) => [d.period, d.value, d.people, gini[d.period] === undefined ? "" : gini[d.period], "BPS"]),
    };
  },
  provinces: () => ({
    name: "nusastats-provinces.csv",
    header: ["Province", "Island", "Capital", "Population mid-2025 (million)", "Density (per km2)", "Source"],
    rows: DATA.provinces.map((p) => [p.name, p.island, p.capital, p.population, p.density, "BPS"]),
  }),
};

function renderDataTables() {
  $("dataPop").querySelector("tbody").innerHTML = DATA.populationTrend.map((d) =>
    "<tr><td>" + d.year + "</td><td>" + fmt(d.value, 2) + "</td><td>" + d.kind + "</td></tr>"
  ).join("");
  const byYear = {};
  DATA.gdpGrowth.forEach((d) => { byYear[d.year] = { growth: d.value }; });
  DATA.nominalGdp.forEach((d) => { (byYear[d.year] = byYear[d.year] || {}).nominal = d.value; });
  $("dataGdp").querySelector("tbody").innerHTML = Object.keys(byYear).sort().map((y) =>
    "<tr><td>" + y + "</td><td>" + fmt(byYear[y].growth, 2) + "</td><td>" +
    (byYear[y].nominal === undefined ? dash : fmt(byYear[y].nominal, 1)) + "</td></tr>"
  ).join("");
  $("dataInfl").querySelector("tbody").innerHTML = [
    ...DATA.inflationAnnual.map((d) => "<tr><td>" + d.year + " (annual)</td><td>" + fmt(d.value, 2) + "</td></tr>"),
    ...DATA.inflationMonthly2025.map((d) => "<tr><td>" + d.month + " 2025</td><td>" + fmt(d.value, 1) + "</td></tr>"),
  ].join("");
  const gini = { "Mar 2025": "0.375", "Sep 2025": "0.363" };
  $("dataPov").querySelector("tbody").innerHTML = DATA.poverty.map((d) =>
    "<tr><td>" + d.period + "</td><td>" + fmt(d.value, 2) + "</td><td>" + fmt(d.people, 2) +
    "</td><td>" + (gini[d.period] || dash) + "</td></tr>"
  ).join("");
  $("dataProv").querySelector("tbody").innerHTML = DATA.provinces.map((p) =>
    "<tr><td>" + p.name + "</td><td>" + p.island + "</td><td>" + p.capital + "</td><td>" +
    fmt(p.population, 2) + "</td><td>" + fmt(p.density, 0) + "</td></tr>"
  ).join("");
  $("sourceList").innerHTML = DATA.sources.map((s) =>
    "<li><strong>" + s.name + "</strong> (" + s.years + ") — " + s.what + ".</li>"
  ).join("");
  $("methodList").innerHTML = DATA.methods.map((m) => "<li>" + m + "</li>").join("");
}

/* ---------- wire up ---------- */
function init() {
  renderKpis();
  renderYearTable(2025);
  renderPopFacts();
  renderComponents();
  renderLabourFacts();
  renderHumanTable();
  renderProvTable();
  renderProvPicker();
  renderDataTables();

  $("yearSelect").addEventListener("change", (e) => renderYearTable(Number(e.target.value)));
  $("econMetric").addEventListener("change", drawEconomyCharts);
  $("sectorYear").addEventListener("change", drawEconomyCharts);
  $("priceMetric").addEventListener("change", drawPricesChart);
  $("provSearch").addEventListener("input", renderProvTable);
  $("provSort").addEventListener("change", renderProvTable);
  $("provPicker").addEventListener("change", renderProvDetail);
  document.querySelectorAll("[data-csv]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const spec = CSV_BUILDERS[btn.dataset.csv]();
      downloadCsv(spec.name, spec.header, spec.rows);
    });
  });

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => drawPage(currentPage), 150);
  });
  window.addEventListener("hashchange", route);
  route();
}

document.addEventListener("DOMContentLoaded", init);
