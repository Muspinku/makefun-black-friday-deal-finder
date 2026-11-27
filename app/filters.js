// Filtering and sorting for the deal list. Pure functions over the deals in
// data.js: no DOM here, so the rules are easy to test and to read.

import { DEALS, VERDICTS, discountPct, savingUsd } from './data.js';

export const SORTS = {
  best: 'Best deals first',
  discount: 'Biggest discount %',
  saving: 'Biggest saving ($)',
  price: 'Lowest price',
  name: 'Name A–Z',
};

export function blankState() {
  return { q: '', category: '', store: '', minDiscount: 0, sort: 'best' };
}

export function stateFromUrl() {
  const s = blankState();
  const params = new URLSearchParams(location.search);
  if (params.get('q')) s.q = params.get('q');
  if (params.get('category')) s.category = params.get('category');
  if (params.get('store')) s.store = params.get('store');
  const min = Number(params.get('minDiscount'));
  if (Number.isFinite(min) && min > 0) s.minDiscount = min;
  if (params.get('sort') && SORTS[params.get('sort')]) s.sort = params.get('sort');
  return s;
}

export function filterDeals(state) {
  const q = state.q.trim().toLowerCase();
  return DEALS.filter((d) => {
    if (q && `${d.title} ${d.store} ${d.category}`.toLowerCase().indexOf(q) === -1) return false;
    if (state.category && d.category !== state.category) return false;
    if (state.store && d.store !== state.store) return false;
    if (state.minDiscount && discountPct(d) < state.minDiscount) return false;
    return true;
  });
}

function verdictRank(d) {
  return VERDICTS[d.verdict].rank;
}

export function sortDeals(deals, sort) {
  const list = deals.slice();
  if (sort === 'discount') list.sort((a, b) => discountPct(b) - discountPct(a));
  else if (sort === 'saving') list.sort((a, b) => savingUsd(b) - savingUsd(a));
  else if (sort === 'price') list.sort((a, b) => a.price - b.price);
  else if (sort === 'name') list.sort((a, b) => a.title.localeCompare(b.title));
  else list.sort((a, b) => verdictRank(a) - verdictRank(b) || discountPct(b) - discountPct(a));
  return list;
}

export function applyState(state) {
  return sortDeals(filterDeals(state), state.sort);
}
