// Deal Verdict — one job: turn deal data into HTML. No fetching, no state.
import { deals, discount, saved, sourceName, CHECKED_LABEL, VERDICTS } from "./data.js";

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

export function verdictClass(v) {
  return v === "NEW LOW" ? "new-low" : v === "STRONG" ? "strong" : "routine";
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function cardHTML(d) {
  return `<article class="card">
    <span class="verdict ${verdictClass(d.verdict)}">${esc(d.verdict)}</span>
    <h3><a href="#/deal/${esc(d.id)}">${esc(d.title)}</a></h3>
    <div class="meta"><span class="store">${esc(d.store)}</span><span>${esc(d.category)}</span></div>
    <div class="price-row"><span class="price">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="off">-${discount(d)}%</span></div>
    <div class="save">You save ${money(saved(d))}</div>
    <p class="evidence">${esc(d.evidence)}</p>
    <p class="checked">Checked ${CHECKED_LABEL} · ${esc(sourceName(d.source))}</p>
    <a class="cta" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
  </article>`;
}

export function gridHTML(list) {
  if (list.length === 0) {
    return `<div class="empty"><p><strong>No deals match those filters.</strong></p><p>Try widening the discount, clearing the search, or picking another category or store.</p></div>`;
  }
  return `<div class="grid">${list.map(cardHTML).join("")}</div>`;
}

export function detailHTML(d) {
  const others = deals.filter((x) => x.title === d.title && x.id !== d.id);
  const compare = others.length
    ? `<section class="compare"><h2>Same product, another store</h2><ul>${others
        .map((o) => `<li><strong>${esc(o.store)} — ${money(o.price)}</strong> (was ${money(o.was)}, -${discount(o)}%) · ${esc(o.verdict)} · <a href="${esc(o.url)}" target="_blank" rel="noopener">view at ${esc(o.store)} ↗</a></li>`)
        .join("")}</ul><p class="checked">The cheaper of the two is the one to buy — the difference here is ${money(Math.abs(d.price - others[0].price))}.</p></section>`
    : "";
  return `<section class="detail">
    <a class="back" href="#/">← All deals</a>
    <h1>${esc(d.title)}</h1>
    <div class="meta"><span class="store">${esc(d.store)}</span><span>${esc(d.category)}</span></div>
    <div class="price-row"><span class="price">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="off">-${discount(d)}%</span></div>
    <div class="save">You save ${money(saved(d))}</div>
    <div class="verdict-box"><h2>Verdict: ${esc(d.verdict)}</h2><p>${esc(VERDICTS[d.verdict])}</p><p>${esc(d.evidence)}</p></div>
    <p class="checked">Price checked ${CHECKED_LABEL}. Source: ${esc(sourceName(d.source))}. Discount computed from the two prices above.</p>
    <p><a class="cta" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a></p>
    ${compare}
  </section>`;
}
