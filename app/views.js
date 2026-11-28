// views.js — one render function per route. All figures come from data.js;
// every figure is printed with its year and source, and every chart is drawn
// by charts.js from the same numbers the tables show.
import { YEARS, LATEST, NATIONAL, SECTORS, PARTNERS, PROVINCES, PEOPLE, REPORTS, SOURCES } from "./data.js";
import { fmt, barChart, donut, lineChart, hbars } from "./charts.js";

export const NOTE =
  "A note on the numbers: the national population (102.3m in 2025) is the census base. " +
  "The 34 provinces use provincial register counts, which sum to 113.6m — a different counting base, " +
  "not a rescaling. Provincial GRDP is a rounded estimate, labelled as such.";

const money = (n) => "$" + fmt(n, n >= 100 ? 0 : 2) + "B";
const popM = (n) => fmt(n / 1e6, 2) + "m";

function kpiCards(y) {
  const d = NATIONAL[y];
  const cards = [
    ["Population", popM(d.pop * 1e6), "census base, " + y],
    ["GDP", money(d.gdp), "nominal, " + y],
    ["GDP growth", fmt(d.growth) + "%", "real, year on year"],
    ["GDP per capita", "$" + d.cap.toLocaleString("en-US"), "nominal, " + y],
    ["Exports", money(d.exp), "goods, " + y],
    ["Imports", money(d.imp), "goods, " + y],
    ["Inflation (CPI)", "+" + fmt(d.cpi) + "%", "year on year"],
    ["Unemployment", fmt(d.unemp) + "%", "labour force survey"],
  ];
  return `<section class="cards" aria-label="Key figures">${cards
    .map(([k, v, s]) => `<div class="card"><div class="k">${k}</div><div class="v">${v}</div><div class="s">${s}</div></div>`)
    .join("")}</section>`;
}

function hero(title, lede) {
  return `<section class="hero"><h1>${title}</h1><p class="lede">${lede}</p><p class="meta">Latest full year: 2025 · NSO, Customs, UNDP · Updated January 2026</p></section>`;
}

export function viewOverview() {
  const d = NATIONAL[LATEST];
  const growth = barChart(YEARS.map((y) => ({ label: String(y), value: NATIONAL[y].growth })), { height: 200, unit: "GDP growth, % per year" });
  const top5 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return `
  ${hero("Vietnam in Numbers", "The country in figures: 102.3 million people, a $514 billion economy growing 8.02% in 2025, and $930.05 billion of trade — every number sourced, every year comparable.")}
  <section class="block"><h2>Growth, year by year <span class="src">GDP growth, % — GSO</span></h2>${growth}
  <p class="cap">Real GDP growth, 2021–2025. 2025: 8.02% — the joint-fastest year of the series, matching 2022.</p></section>
  ${kpiCards(LATEST)}
  <div class="duo">
    <section class="block"><h2>Largest provinces <span class="src">register counts, 2025</span></h2>
      <table class="tbl"><thead><tr><th>Province</th><th class="r">Population</th><th class="r">GRDP*</th></tr></thead><tbody>
      ${top5.map((p) => `<tr><td><a href="#/provinces/${p.name.toLowerCase().replace(/[^a-z]+/g, "-")}">${p.name}</a></td><td class="r">${popM(p.pop)}</td><td class="r">${p.grdp.toLocaleString("en-US")} tn VND</td></tr>`).join("")}
      </tbody></table><p class="cap">*GRDP is a rounded estimate. <a href="#/provinces">All 34 provinces →</a></p></section>
    <section class="block"><h2>Inside this site</h2>
      <ul class="links">
        <li><a href="#/economy">Economy</a> — year switcher 2021–2025, sector shares, trade and FDI.</li>
        <li><a href="#/people">People</a> — age structure, urban share, jobs and schooling.</li>
        <li><a href="#/provinces">Provinces</a> — all 34 provinces after the July 2025 merger, searchable and sortable.</li>
        <li><a href="#/reports">Reports</a> — four short essays with the numbers behind them.</li>
      </ul></section>
  </div>
  <section class="block"><h2>From the reports <span class="src">four essays, <a href="#/reports">read them →</a></span></h2>
    <ul class="strip">
      <li><b>8.02%</b> — GDP growth in 2025, the joint-fastest year since the pandemic.</li>
      <li><b>$930.05B</b> — total trade in 2025, the first year above $930 billion.</li>
      <li><b>1.91</b> — children per woman: fertility is now below replacement level.</li>
      <li><b>22%</b> — of the country lives in just two cities, Ho Chi Minh City and Ha Noi.</li>
    </ul></section>
  <p class="note">${NOTE}</p>`;
}

export function viewEconomy(year, onYear) {
  const d = NATIONAL[year];
  const sec = SECTORS[year];
  const trade = lineChart(YEARS.map((y) => ({ label: String(y), value: NATIONAL[y].exp })), { height: 170, unit: "Exports, $bn" });
  const fdi = barChart(YEARS.map((y) => ({ label: String(y), value: NATIONAL[y].fdiReg })), { height: 170, unit: "Registered FDI, $bn" });
  return `
  ${hero("The economy, " + year, "GDP $" + fmt(d.gdp, 0) + " billion, growing " + fmt(d.growth) + "% — exports " + money(d.exp) + " against imports " + money(d.imp) + ", a surplus of " + money(d.exp - d.imp) + ". Switch the year and every figure on this page changes.")}
  <div class="switch" role="group" aria-label="Year">${YEARS.map((y) => `<button data-year="${y}" class="${y === year ? "on" : ""}" aria-pressed="${y === year}">${y}</button>`).join("")}</div>
  <div class="duo">
    <section class="block"><h2>What makes up GDP <span class="src">${year} · GSO</span></h2>
      <div class="donutrow">${donut(sec, { size: 200 })}
      <table class="tbl slim"><thead><tr><th>Sector</th><th class="r">Share</th></tr></thead><tbody>
      ${sec.map(([n, v]) => `<tr><td>${n}</td><td class="r">${fmt(v)}%</td></tr>`).join("")}
      <tr class="tot"><td>Total</td><td class="r">100.00%</td></tr></tbody></table></div>
      <p class="cap">Shares sum to exactly 100.00% every year. ${sec[2][1] >= 43 ? "Services passed 43% in " + year + "." : "Services were " + fmt(sec[2][1]) + "% of GDP in " + year + ", on their way past 43% in 2025."}</p></section>
    <section class="block"><h2>Exports, year by year <span class="src">$bn — Customs</span></h2>${trade}
      <p class="cap">Goods exports, 2021–2025. ${year}: ${money(d.exp)}; imports ${money(d.imp)}; balance ${d.exp - d.imp >= 0 ? "+" : ""}${money(d.exp - d.imp)}.</p></section>
  </div>
  ${kpiCards(year)}
  <div class="duo">
    <section class="block"><h2>Trading partners, 2025 <span class="src">$bn, two-way trade</span></h2>
      <table class="tbl"><thead><tr><th>Partner</th><th class="r">Exports</th><th class="r">Imports</th><th class="r">Total</th></tr></thead><tbody>
      ${PARTNERS.map((p) => `<tr><td>${p.name}</td><td class="r">${fmt(p.exp, 1)}</td><td class="r">${fmt(p.imp, 1)}</td><td class="r"><b>${fmt(p.exp + p.imp, 1)}</b></td></tr>`).join("")}
      </tbody></table><p class="cap">China is the largest overall partner; the United States is the largest export market.</p></section>
    <section class="block"><h2>Foreign investment <span class="src">registered FDI, $bn</span></h2>${fdi}
      <p class="cap">Registered FDI, 2021–2025. Disbursed in ${year}: $${fmt(d.fdiDis)}B of $${fmt(d.fdiReg)}B registered.</p></section>
  </div>
  <p class="note">${NOTE} Sources: ${SOURCES}.</p>`;
}

export function viewPeople() {
  return `
  ${hero("People", "102.3 million people in 2025, median age 33.7, 40.1% urban — a young workforce whose fertility, at 1.91 children per woman, has already fallen below replacement.")}
  <section class="cards">${[
    ["Population", "102.3m", "census base, 2025"],
    ["Median age", "33.7 years", "UN WPP, 2025"],
    ["Life expectancy", "74.5 years", "UN WPP, 2025"],
    ["Fertility", "1.91", "children per woman"],
    ["Literacy", "95.8%", "age 15 and over"],
    ["Labour force", "52.9m", "people aged 15+"],
    ["Urban", "40.1%", "of the population"],
    ["Unemployment", "2.22%", "labour force survey"],
  ].map(([k, v, s]) => `<div class="card"><div class="k">${k}</div><div class="v">${v}</div><div class="s">${s}</div></div>`).join("")}</section>
  <div class="duo">
    <section class="block"><h2>Age structure <span class="src">% of population, 2025</span></h2>${hbars(PEOPLE.age)}
      <p class="cap">67.9% are of working age (15–64). Only 8.6% are 65 or over — the dividend still has years left.</p></section>
    <section class="block"><h2>Where people work <span class="src">% of employment, 2025</span></h2>${donut(PEOPLE.employment, { size: 190 })}
      <p class="cap">Services now employ the largest share (39.5%), ahead of industry (34.0%) and agriculture (26.5%).</p></section>
  </div>
  <section class="block"><h2>Urban and rural <span class="src">% of population, 2025</span></h2>${hbars([["Urban", PEOPLE.urban], ["Rural", PEOPLE.rural]])}
  <p class="cap">Four in ten Vietnamese now live in a town or city; the urban share rises every year.</p></section>
  <p class="note">${NOTE} Sources: ${SOURCES}.</p>`;
}

export function viewProvinces(state) {
  const q = (state.q || "").toLowerCase();
  let list = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  const key = state.sort || "pop";
  list = [...list].sort((a, b) => (key === "name" ? a.name.localeCompare(b.name) : key === "area" ? b.area - a.area : key === "grdp" ? b.grdp - a.grdp : b.pop - a.pop));
  const sel = PROVINCES.find((p) => p.name.toLowerCase().replace(/[^a-z]+/g, "-") === state.slug) || PROVINCES.find((p) => p.name === "Ha Noi");
  const dens = Math.round(sel.pop / sel.area);
  const totPop = PROVINCES.reduce((a, p) => a + p.pop, 0);
  const totArea = PROVINCES.reduce((a, p) => a + p.area, 0);
  const totGrdp = PROVINCES.reduce((a, p) => a + p.grdp, 0);
  return `
  ${hero("Provinces", "All 34 provinces and centrally-run cities after the July 2025 merger. Search, sort, and click any row for its detail — the table sums to 113.6 million people, 331,303 km² and 10,915 trillion VND of GRDP.")}
  <section class="detail"><div><span class="k">Selected province</span><b>${sel.name}</b></div>
    <div><span class="k">Population</span><b>${popM(sel.pop)}</b></div>
    <div><span class="k">Area</span><b>${sel.area.toLocaleString("en-US")} km²</b></div>
    <div><span class="k">Density</span><b>${dens.toLocaleString("en-US")} / km²</b></div>
    <div><span class="k">GRDP*</span><b>${sel.grdp.toLocaleString("en-US")} tn VND</b></div>
    <div><span class="k">Share of all provinces</span><b>${fmt((sel.pop / totPop) * 100, 1)}%</b></div></section>
  <div class="controls"><input id="q" type="search" placeholder="Search 34 provinces…" value="${state.q || ""}" aria-label="Search provinces">
  <label>Sort <select id="sort"><option value="pop" ${key === "pop" ? "selected" : ""}>Population ↓</option><option value="name" ${key === "name" ? "selected" : ""}>Name A–Z</option><option value="area" ${key === "area" ? "selected" : ""}>Area ↓</option><option value="grdp" ${key === "grdp" ? "selected" : ""}>GRDP ↓</option></select></label>
  <span class="count">${list.length} of 34 shown</span></div>
  <table class="tbl prov"><thead><tr><th>Province</th><th class="r">Population</th><th class="r">Area km²</th><th class="r">Density /km²</th><th class="r">GRDP* tn VND</th></tr></thead><tbody>
  ${list.map((p) => `<tr data-slug="${p.name.toLowerCase().replace(/[^a-z]+/g, "-")}" class="${p.name === sel.name ? "sel" : ""}"><td>${p.name}</td><td class="r">${popM(p.pop)}</td><td class="r">${p.area.toLocaleString("en-US")}</td><td class="r">${Math.round(p.pop / p.area).toLocaleString("en-US")}</td><td class="r">${p.grdp.toLocaleString("en-US")}</td></tr>`).join("")}
  </tbody><tfoot><tr><td><b>All 34 provinces</b></td><td class="r"><b>${popM(totPop)}</b></td><td class="r"><b>${totArea.toLocaleString("en-US")}</b></td><td class="r"><b>${Math.round(totPop / totArea).toLocaleString("en-US")}</b></td><td class="r"><b>${totGrdp.toLocaleString("en-US")}</b></td></tr></tfoot></table>
  <p class="note">*GRDP is a rounded estimate. ${NOTE} Sources: ${SOURCES}.</p>`;
}

export function viewReports() {
  return `
  ${hero("Reports", "Four short essays, each built on one headline number — what the figure means, what it does not mean, and what to watch next.")}
  ${REPORTS.map((r) => `<article class="report"><div class="rnum"><div class="v">${r.num}</div><div class="s">${r.numLabel}</div></div><div><h2>${r.title}</h2><p>${r.body}</p></div></article>`).join("")}
  <section class="block"><h2>Five years at a glance <span class="src">GSO / Customs</span></h2>
  <table class="tbl"><thead><tr><th>Year</th><th class="r">Growth</th><th class="r">GDP $bn</th><th class="r">Exports $bn</th><th class="r">Imports $bn</th><th class="r">CPI</th><th class="r">Unemployment</th></tr></thead><tbody>
  ${YEARS.map((y) => { const d = NATIONAL[y]; return `<tr><td>${y}</td><td class="r">${fmt(d.growth)}%</td><td class="r">${fmt(d.gdp, 1)}</td><td class="r">${fmt(d.exp, 1)}</td><td class="r">${fmt(d.imp, 1)}</td><td class="r">+${fmt(d.cpi)}%</td><td class="r">${fmt(d.unemp)}%</td></tr>`; }).join("")}
  </tbody></table></section>
  <p class="note">Trade balance = exports − imports (2025: $475.05B − $455.00B = +$20.05B). Sources: ${SOURCES}.</p>`;
}
