// Boot and wiring for the deal finder: hash routes, the filter controls, and
// the render loop. The deals, the filter rules and the HTML live in data.js,
// filters.js and render.js; this file only connects them to the page.
//
//   #/            the deal list (filters may be preset with ?q=&category=…)
//   #/deal/<id>   one deal, with its source, verdict and store link
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { CHECKED_LABEL, DEALS } from './data.js';
import { applyState, blankState, stateFromUrl } from './filters.js';
import { dealPage, listPage, missingPage, dealRows } from './render.js';

const app = document.getElementById('app');
const year = document.getElementById('year');

function showCount(state, deals) {
  const count = document.getElementById('count');
  if (count) count.textContent = `Showing ${deals.length} of ${DEALS.length} deals`;
}

function wireControls(state) {
  const q = document.getElementById('q');
  const category = document.getElementById('category');
  const store = document.getElementById('store');
  const minDiscount = document.getElementById('minDiscount');
  const sort = document.getElementById('sort');
  if (!q) return;
  const rerender = () => {
    state.q = q.value;
    state.category = category.value;
    state.store = store.value;
    state.minDiscount = Number(minDiscount.value);
    state.sort = sort.value;
    const deals = applyState(state);
    const list = document.getElementById('deals');
    if (list) list.innerHTML = dealRows(deals);
    showCount(state, deals);
  };
  q.addEventListener('input', rerender);
  category.addEventListener('change', rerender);
  store.addEventListener('change', rerender);
  minDiscount.addEventListener('change', rerender);
  sort.addEventListener('change', rerender);
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = DEALS.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = found ? `${found.title} | Bargain Beacon` : 'Not found | Bargain Beacon';
    app.innerHTML = found ? dealPage(found) : missingPage();
  } else {
    const state = location.search ? stateFromUrl() : blankState();
    const deals = applyState(state);
    document.title = 'Bargain Beacon — Real Black Friday deals, checked today';
    app.innerHTML = listPage(state, deals);
    wireControls(state);
  }
  const checked = document.getElementById('checked-line');
  if (checked) checked.textContent = `All prices checked ${CHECKED_LABEL}.`;
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

if (year) year.textContent = String(new Date().getFullYear());
window.addEventListener('hashchange', render);
render();
