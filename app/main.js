// Deal Verdict — one job: state, search, filters, sorting and hash routing.
import { deals, discount, CHECKED_LABEL, VERDICTS } from "./data.js";
import { gridHTML, detailHTML } from "./views.js";

const app = document.getElementById("app");

const state = { q: "", category: "All", store: "All", minOff: 0, sort: "saving-pct" };

const CATEGORIES = ["All", ...new Set(deals.map((d) => d.category))].sort();
const STORES = ["All", ...new Set(deals.map((d) => d.store))].sort();

function applyFilters() {
  const q = state.q.trim().toLowerCase();
  let list = deals.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discount(d) < state.minOff) return false;
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  const by = {
    "saving-pct": (a, b) => discount(b) - discount(a) || b.was - b.price - (a.was - a.price),
    "saving-usd": (a, b) => b.was - b.price - (a.was - a.price),
    "price-low": (a, b) => a.price - b.price,
    "price-high": (a, b) => b.price - a.price,
    verdict: (a, b) => rank(a.verdict) - rank(b.verdict) || discount(b) - discount(a),
  };
  list = [...list].sort(by[state.sort] || by["saving-pct"]);
  return list;
}

function rank(v) {
  return v === "NEW LOW" ? 0 : v === "STRONG" ? 1 : 2;
}

function option(value, current, label) {
  return `<option value="${value}"${value === current ? " selected" : ""}>${label || value}</option>`;
}

function statsHTML() {
  const lows = deals.filter((d) => d.verdict === "NEW LOW").length;
  const avg = Math.round(deals.reduce((s, d) => s + discount(d), 0) / deals.length);
  const biggest = deals.reduce((a, b) => (discount(b) > discount(a) ? b : a));
  return `<section class="stats" aria-label="Board summary">
    <div class="stat"><b>${deals.length}</b><span>verified deals</span></div>
    <div class="stat"><b class="hl">${lows} new lows</b><span>record-low prices</span></div>
    <div class="stat"><b>${avg}%</b><span>average discount</span></div>
    <div class="stat"><b>-${discount(biggest)}%</b><span>deepest cut: ${biggest.title}</span></div>
  </section>`;
}

function toolbarHTML() {
  return `<section class="toolbar" aria-label="Search and filters">
    <input type="search" id="q" placeholder="Search deals — try “airpods”, “tv”, “watch”…" value="${state.q.replace(/"/g, "&quot;")}" aria-label="Search deals">
    <label>Category <select id="category">${CATEGORIES.map((c) => option(c, state.category)).join("")}</select></label>
    <label>Store <select id="store">${STORES.map((s) => option(s, state.store)).join("")}</select></label>
    <label>Min. discount <select id="minOff">
      ${option(0, state.minOff, "Any discount")}${option(20, state.minOff, "20% or more")}${option(30, state.minOff, "30% or more")}${option(40, state.minOff, "40% or more")}${option(50, state.minOff, "50% or more")}
    </select></label>
    <label>Sort by <select id="sort">
      ${option("saving-pct", state.sort, "Biggest % saving")}${option("saving-usd", state.sort, "Biggest $ saving")}${option("verdict", state.sort, "Best verdict first")}${option("price-low", state.sort, "Lowest price")}${option("price-high", state.sort, "Highest price")}
    </select></label>
  </section>`;
}

function legendHTML() {
  return `<p class="legend">Verdicts:
    <span class="verdict new-low">NEW LOW</span> ${VERDICTS["NEW LOW"]}
    <span class="verdict strong">STRONG</span> ${VERDICTS.STRONG}
    <span class="verdict routine">ROUTINE</span> ${VERDICTS.ROUTINE}
  </p>`;
}

function renderHome() {
  const list = applyFilters();
  app.innerHTML =
    statsHTML() +
    `<p class="count"><b>${list.length} of ${deals.length} deals</b> · prices checked ${CHECKED_LABEL} · sale runs through Cyber Monday, 30 Nov 2026</p>` +
    toolbarHTML() +
    legendHTML() +
    gridHTML(list);
  document.getElementById("q").addEventListener("input", (e) => { state.q = e.target.value; renderHomeKeepFocus(); });
  document.getElementById("category").addEventListener("change", (e) => { state.category = e.target.value; renderHome(); });
  document.getElementById("store").addEventListener("change", (e) => { state.store = e.target.value; renderHome(); });
  document.getElementById("minOff").addEventListener("change", (e) => { state.minOff = Number(e.target.value); renderHome(); });
  document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; renderHome(); });
}

// Re-render without stealing the search box focus while typing.
function renderHomeKeepFocus() {
  const pos = document.getElementById("q").selectionStart;
  renderHome();
  const q = document.getElementById("q");
  q.focus();
  q.setSelectionRange(pos, pos);
}

function render() {
  const hash = location.hash || "#/";
  // Shareable filtered views: #/?category=Audio&minOff=40&sort=saving-pct
  // (also lets a screenshot show the filters actually working).
  const qm = hash.match(/^#\/\?(.+)$/);
  if (qm) {
    const p = new URLSearchParams(qm[1]);
    if (p.get("category")) state.category = p.get("category");
    if (p.get("store")) state.store = p.get("store");
    if (p.get("minOff")) state.minOff = Number(p.get("minOff")) || 0;
    if (p.get("sort")) state.sort = p.get("sort");
    if (p.get("q")) state.q = p.get("q");
  }
  const m = hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) {
    const d = deals.find((x) => x.id === m[1]);
    app.innerHTML = d ? detailHTML(d) : `<div class="empty"><p><strong>That deal is not on the board.</strong></p><p><a href="#/">Back to all deals</a></p></div>`;
    window.scrollTo(0, 0);
    return;
  }
  renderHome();
}

window.addEventListener("hashchange", render);
render();
