// HTML for the deal finder. Every value from the data is escaped before it
// reaches the page, so a product name can never break the markup.

import { CHECKED_LABEL, DEALS, VERDICTS, discountPct, savingUsd } from './data.js';
import { SORTS } from './filters.js';

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const usd = (n) =>
  `$${n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;

function verdictBadge(d) {
  return `<span class="verdict verdict-${d.verdict}">${VERDICTS[d.verdict].label}</span>`;
}

export function dealCard(d) {
  const pct = discountPct(d);
  return `<article class="card">
  <div class="card-top">
    <span class="store">${escape(d.store)}</span>
    <span class="category">${escape(d.category)}</span>
  </div>
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <p class="prices"><span class="now">${usd(d.price)}</span> <s>${usd(d.was)}</s>
    <span class="off">${pct}% off</span></p>
  <p class="save">You save ${usd(savingUsd(d))}</p>
  <p class="verdict-row">${verdictBadge(d)}</p>
  <p class="checked">Checked ${CHECKED_LABEL}</p>
  <p class="actions"><a class="go" href="${escape(d.url)}" rel="noopener" target="_blank">See it at ${escape(d.store)} &rarr;</a></p>
</article>`;
}

export function dealRows(deals) {
  if (deals.length === 0) {
    return '<li class="empty">No deal matches. Try a different search or clear a filter.</li>';
  }
  return deals.map((d) => `<li>${dealCard(d)}</li>`).join('');
}

export function controls(state, categories, stores) {
  const option = (value, label, current) =>
    `<option value="${escape(value)}"${value === current ? ' selected' : ''}>${escape(label)}</option>`;
  return `<form id="controls" onsubmit="return false">
  <label class="search">Search deals
    <input type="search" id="q" value="${escape(state.q)}" placeholder="Try “headphones”, “TV”, “Dyson”…">
  </label>
  <label>Category
    <select id="category">
      ${option('', 'All categories', state.category)}
      ${categories.map((c) => option(c, c, state.category)).join('')}
    </select>
  </label>
  <label>Store
    <select id="store">
      ${option('', 'All stores', state.store)}
      ${stores.map((s) => option(s, s, state.store)).join('')}
    </select>
  </label>
  <label>Discount
    <select id="minDiscount">
      ${option('0', 'Any discount', String(state.minDiscount))}
      ${option('20', '20% off or more', String(state.minDiscount))}
      ${option('40', '40% off or more', String(state.minDiscount))}
      ${option('50', '50% off or more', String(state.minDiscount))}
    </select>
  </label>
  <label>Sort
    <select id="sort">
      ${Object.entries(SORTS)
        .map(([value, label]) => option(value, label, state.sort))
        .join('')}
    </select>
  </label>
</form>`;
}

export function listPage(state, deals) {
  const totalSaving = DEALS.reduce((sum, d) => sum + savingUsd(d), 0);
  return `<section class="hero">
  <p class="kicker">Black Friday &amp; Cyber Monday &middot; 27&ndash;30 Nov 2026</p>
  <h1>Real deals, checked today.</h1>
  <p class="lede">${DEALS.length} Black Friday deals, each read at its store or in a deals
  source that names the store — with the price, the usual price, and an honest
  verdict on whether it is really a deal. Total saving across the list:
  <strong>${usd(Math.round(totalSaving))}</strong>.</p>
</section>
${controls(state, [...new Set(DEALS.map((d) => d.category))].sort(), [...new Set(DEALS.map((d) => d.store))].sort())}
<p class="count" id="count">Showing ${deals.length} of ${DEALS.length} deals</p>
<ul class="grid" id="deals">${dealRows(deals)}</ul>
<section class="how">
  <h2>How we checked</h2>
  <p>Every price on this page was read on <strong>${CHECKED_LABEL}</strong> from the
  store itself or from a deals roundup that names the store — TechSpot, Benzinga,
  Mashable, MacObserver, Popular Science, 9to5Toys and DealNews — and each deal
  card names its source. Prices move during Black Friday, so always confirm the
  price at checkout before you buy. We never list a product, price or link no
  source showed us.</p>
  <p>Verdicts: <strong>NEW LOW</strong> is the lowest price tracked for that
  product; <strong>STRONG DEAL</strong> is a deep cut on something worth buying;
  <strong>FAIR PRICE</strong> is a real saving on a product that has sold for less
  before; <strong>MODEST CUT</strong> is a small discount — only worth it if you
  were buying it anyway.</p>
</section>`;
}

export function dealPage(d) {
  const pct = discountPct(d);
  const others = DEALS.filter((x) => x.category === d.category && x.id !== d.id).slice(0, 3);
  return `<p class="back"><a href="#/">&larr; All ${DEALS.length} deals</a></p>
<article class="detail">
  <div class="card-top">
    <span class="store">${escape(d.store)}</span>
    <span class="category">${escape(d.category)}</span>
  </div>
  <h1>${escape(d.title)}</h1>
  <p class="prices big"><span class="now">${usd(d.price)}</span> <s>${usd(d.was)}</s>
    <span class="off">${pct}% off</span></p>
  <p class="save">You save ${usd(savingUsd(d))} (${pct}% off the usual price)</p>
  <p class="verdict-row">${verdictBadge(d)}</p>
  <p class="verdict-note">${escape(d.verdictNote)}</p>
  ${d.alsoAt ? `<p class="also">Comparison: ${escape(d.alsoAt)}.</p>` : ''}
  <dl class="facts">
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Checked</dt><dd>${CHECKED_LABEL}</dd>
    <dt>Price read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p class="actions"><a class="go big" href="${escape(d.url)}" rel="noopener" target="_blank">See it at ${escape(d.store)} &rarr;</a></p>
  <p class="fine">Prices change during Black Friday — confirm the price at checkout. The link opens the product at ${escape(d.store)}.</p>
</article>
${others.length ? `<section class="more"><h2>More in ${escape(d.category)}</h2><ul class="grid">${others.map((o) => `<li>${dealCard(o)}</li>`).join('')}</ul></section>` : ''}`;
}

export function missingPage() {
  return `<h1>Deal not found</h1>
<p>There is no deal at this address. <a href="#/">See all ${DEALS.length} deals</a>.</p>`;
}
