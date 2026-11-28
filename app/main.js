// main.js — router + page state. Hash routes: #/ #/economy #/people
// #/provinces[/<slug>] #/reports. The economy year switcher re-renders every
// figure on that page; the provinces page searches, sorts and selects rows.
import { YEARS, LATEST } from "./data.js";
import { viewOverview, viewEconomy, viewPeople, viewProvinces, viewReports } from "./views.js";

const view = document.getElementById("view");
let econYear = LATEST;
let provState = { q: "", sort: "pop", slug: "ha-noi" };

function slugOf(name) {
  return name.toLowerCase().replace(/[^a-z]+/g, "-");
}

function route() {
  const parts = (location.hash || "#/").replace(/^#\/?/, "").split("/").filter(Boolean);
  const page = parts[0] || "overview";
  document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("on", a.dataset.nav === page));
  if (page === "economy") view.innerHTML = viewEconomy(econYear);
  else if (page === "people") view.innerHTML = viewPeople();
  else if (page === "provinces") {
    if (parts[1]) provState.slug = parts[1];
    view.innerHTML = viewProvinces(provState);
    wireProvinces();
  } else if (page === "reports") view.innerHTML = viewReports();
  else view.innerHTML = viewOverview();
  window.__shotReady = true;
  window.__vnState = { route: page, year: econYear, province: provState.slug };
  window.scrollTo(0, 0);
}

function wireProvinces() {
  const q = document.getElementById("q");
  const sort = document.getElementById("sort");
  if (q) q.addEventListener("input", () => { provState.q = q.value; const pos = q.selectionStart; view.innerHTML = viewProvinces(provState); wireProvinces(); const nq = document.getElementById("q"); nq.focus(); nq.setSelectionRange(pos, pos); });
  if (sort) sort.addEventListener("change", () => { provState.sort = sort.value; view.innerHTML = viewProvinces(provState); wireProvinces(); });
  view.querySelectorAll("tr[data-slug]").forEach((tr) => tr.addEventListener("click", () => { location.hash = "#/provinces/" + tr.dataset.slug; }));
}

view.addEventListener("click", (ev) => {
  const btn = ev.target.closest("button[data-year]");
  if (!btn) return;
  econYear = Number(btn.dataset.year);
  view.innerHTML = viewEconomy(econYear);
  window.__vnState = { route: "economy", year: econYear, province: provState.slug };
});

window.addEventListener("hashchange", route);
route();
