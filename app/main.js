import { ROUTES, buildCsv, searchSections, provinceDetail } from './views.js';
import * as D from './data.js';
import { lineChart, barChart } from './charts.js';

export const state = {
  year: 2024,
  chartType: 'line',
  provQuery: '',
  provRegion: 'Semua',
  provSort: 'p',
  provDir: -1,
  pubCat: 'Semua',
  pubQuery: '',
  builder: { indicator: 'pdbGrowth', from: 2019, to: 2024, type: 'line' }
};

const isBrowser = typeof window !== 'undefined' && typeof document !== 'undefined';
const ROUTE_LABELS = Object.fromEntries(
  D.PAGES.map((page) => [page.route.replace(/^#\/?/, '').replace(/\/$/, ''), page.label])
);
let lastRoute = null;
let initialized = false;

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

function currentRoute(hash = isBrowser ? window.location.hash : '') {
  const raw = String(hash || '').replace(/^#/, '');
  const splitAt = raw.indexOf('#');
  const pathPart = splitAt >= 0 ? raw.slice(0, splitAt) : raw;
  const anchorPart = splitAt >= 0 ? raw.slice(splitAt + 1) : '';
  let route = pathPart.replace(/^\/+/, '').replace(/\/+$/, '');
  try { route = decodeURIComponent(route); } catch {}
  let anchor = anchorPart;
  try { anchor = decodeURIComponent(anchor); } catch {}
  return { route, anchor };
}

function viewStateFor(route) {
  const base = { ...state, chart: state.chartType };
  if (route === 'jelajah') {
    return {
      ...base,
      indicator: state.builder.indicator,
      from: state.builder.from,
      to: state.builder.to,
      chart: state.builder.type
    };
  }
  return base;
}

function updateNav(route) {
  const nav = document.getElementById('primary-nav');
  if (!nav) return;
  nav.querySelectorAll('a[href]').forEach((link) => {
    const linkRoute = currentRoute(link.getAttribute('href') || '').route;
    const active = linkRoute === route || (route === '' && linkRoute === '');
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function closeNav() {
  const nav = document.getElementById('primary-nav');
  const toggle = document.getElementById('nav-toggle');
  if (nav) nav.classList.remove('nav-open');
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
}

function closeSearchResults() {
  const results = document.getElementById('search-results');
  if (results) {
    results.hidden = true;
    results.innerHTML = '';
  }
}

function csvState() {
  return {
    ...state,
    indicator: state.builder.indicator,
    from: state.builder.from,
    to: state.builder.to,
    chart: state.builder.type
  };
}

export function downloadCsv(filenameOrResult, text) {
  if (!isBrowser) return null;
  let result = filenameOrResult;
  if (typeof filenameOrResult === 'string' && text == null) result = buildCsv(filenameOrResult, csvState());
  if (!result || typeof result !== 'object') return null;
  const filename = result.filename || 'nusastat.csv';
  const content = String(result.text ?? '');
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
  return result;
}

export function render(options = {}) {
  if (!isBrowser) return '';
  const mount = document.getElementById('app');
  if (!mount) return '';
  const info = currentRoute();
  const routeChanged = lastRoute !== info.route;
  lastRoute = info.route;
  const renderer = ROUTES[info.route] || ROUTES[''];
  mount.innerHTML = renderer(viewStateFor(info.route));

  document.title = `${ROUTE_LABELS[info.route] || 'Beranda'} — NusaStat`;
  updateNav(info.route);
  restoreRouteInputs(info.route);

  if (info.route === 'provinsi') applyProvinceFilters();
  if (info.route === 'publikasi') applyPublicationFilters();
  if (info.route === 'jelajah') syncChartToggles(state.builder.type);

  if (options.scroll !== false && routeChanged) {
    if (info.anchor) {
      const anchor = document.getElementById(info.anchor);
      if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }
  return mount.innerHTML;
}

function restoreRouteInputs(route) {
  if (route !== 'provinsi' && route !== 'publikasi') return;
  const input = document.querySelector('#app [data-q]');
  if (!input) return;
  input.value = route === 'provinsi' ? state.provQuery : state.pubQuery;
}

function provinceForKey(slug) {
  return D.PROVINCES.find((province) => province.s === slug);
}

function provinceSortValue(province, key) {
  if (!province) return 0;
  if (key === 'n') return province.n;
  if (key === 'p') return Number(province.p);
  if (key === 'pov') return Number(province.pov);
  if (key === 'ipm') return Number(province.ipm);
  if (key === 'area') return Number(province.area);
  return Number(province.p);
}

export function applyProvinceFilters() {
  if (!isBrowser) return;
  const table = document.querySelector('.province-table');
  if (!table) return;
  const tbody = table.querySelector('tbody');
  if (!tbody) return;
  const rows = Array.from(tbody.querySelectorAll('tr[data-prov]'));
  const query = state.provQuery.trim().toLowerCase();
  const sortKey = ['n', 'p', 'pov', 'ipm', 'area'].includes(state.provSort) ? state.provSort : 'p';
  const direction = state.provDir < 0 ? -1 : 1;

  rows.sort((a, b) => {
    const provinceA = provinceForKey(a.dataset.prov);
    const provinceB = provinceForKey(b.dataset.prov);
    const valueA = provinceSortValue(provinceA, sortKey);
    const valueB = provinceSortValue(provinceB, sortKey);
    if (typeof valueA === 'string' || typeof valueB === 'string') {
      return String(valueA).localeCompare(String(valueB), 'id') * direction;
    }
    return (valueA - valueB) * direction;
  });

  let visible = 0;
  rows.forEach((row) => {
    const matchesRegion = state.provRegion === 'Semua' || row.dataset.region === state.provRegion;
    const haystack = row.dataset.search || row.textContent.toLowerCase();
    const matchesQuery = !query || haystack.includes(query);
    const show = matchesRegion && matchesQuery;
    row.style.display = show ? '' : 'none';
    if (show) visible += 1;
    tbody.appendChild(row);
  });

  const count = table.closest('.table-wrap')?.parentElement?.querySelector('.results-count')
    || document.querySelector('.results-count');
  if (count) count.textContent = `${visible} dari ${rows.length} provinsi`;
  const empty = document.querySelector('.table-wrap .empty') || document.querySelector('.empty');
  if (empty) empty.hidden = visible !== 0;

  document.querySelectorAll('.chips .chip[data-cat]').forEach((chip) => {
    chip.classList.toggle('is-active', chip.dataset.cat === state.provRegion);
  });

  table.querySelectorAll('th[data-sort]').forEach((th) => {
    const indicator = th.querySelector('.sort-ind');
    const active = th.dataset.sort === sortKey;
    if (indicator) indicator.textContent = active ? (direction === 1 ? '↑' : '↓') : '↕';
    th.setAttribute('aria-sort', active ? (direction === 1 ? 'ascending' : 'descending') : 'none');
  });
}

export function applyPublicationFilters() {
  if (!isBrowser) return;
  const grid = document.querySelector('.pub-grid');
  if (!grid) return;
  const cards = Array.from(grid.querySelectorAll('.pub-card'));
  const query = state.pubQuery.trim().toLowerCase();
  let visible = 0;
  cards.forEach((card) => {
    const matchesCategory = state.pubCat === 'Semua' || card.dataset.cat === state.pubCat;
    const haystack = (card.dataset.search || card.textContent).toLowerCase();
    const matchesQuery = !query || haystack.includes(query);
    const show = matchesCategory && matchesQuery;
    card.hidden = !show;
    card.style.display = show ? '' : 'none';
    if (show) visible += 1;
  });
  const count = document.querySelector('.results-count');
  if (count) count.textContent = `${visible} dari ${cards.length} publikasi`;
  const empty = document.querySelector('.pub-grid ~ .empty') || document.querySelector('.empty');
  if (empty) empty.hidden = visible !== 0;
  document.querySelectorAll('.chips .chip[data-cat]').forEach((chip) => {
    chip.classList.toggle('is-active', chip.dataset.cat === state.pubCat);
  });
}

function syncChartToggles(type) {
  document.querySelectorAll('[data-chart]').forEach((button) => {
    const active = button.dataset.chart === type;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

export function updateBuilderPreview() {
  if (!isBrowser) return;
  const preview = document.getElementById('builder-preview');
  if (!preview) return;
  const info = D.INDICATORS.find((item) => item.key === state.builder.indicator) || D.INDICATORS[0];
  const from = Math.min(state.builder.from, state.builder.to);
  const to = Math.max(state.builder.from, state.builder.to);
  const labels = D.YEARS.filter((year) => year >= from && year <= to);
  const values = labels.map((year) => D.atYear(D.NATIONAL[info.key], year));
  const type = state.builder.type === 'bar' ? 'bar' : 'line';
  const chart = type === 'bar'
    ? barChart(labels.map((label, index) => ({ label: String(label), value: values[index], color: '#0e7c7b' })), {
      title: info.label, labels, unit: info.unit, dec: info.dec
    })
    : lineChart([{ label: info.label, values, color: '#0e7c7b' }], {
      title: info.label, labels, unit: info.unit, dec: info.dec
    });
  preview.innerHTML = chart;
  state.chartType = type;
  syncChartToggles(type);
}

function updateHeaderSearch(input) {
  const results = document.getElementById('search-results');
  if (!results) return;
  const query = input.value.trim();
  if (!query) {
    results.hidden = true;
    results.innerHTML = '';
    return;
  }
  const matches = searchSections(query);
  if (!matches.length) {
    results.innerHTML = `<p class="search-empty">Tidak ada hasil untuk “${escapeHtml(query)}”.</p>`;
  } else {
    results.innerHTML = `<p class="results-count">${matches.length} hasil</p>${matches.map((section) => {
      const anchor = section.anchor ? `#${encodeURIComponent(section.anchor)}` : '';
      return `<a class="quick-link" href="${escapeHtml(section.route + anchor)}"><strong>${escapeHtml(section.title)}</strong><span>${escapeHtml(section.desc)}</span></a>`;
    }).join('')}`;
  }
  results.hidden = false;
}

function scrollToAnchor(anchor) {
  if (!anchor) return;
  let target = null;
  try { target = document.getElementById(decodeURIComponent(anchor)); } catch { target = document.getElementById(anchor); }
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function handleClick(event) {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  if (target.closest('#nav-toggle')) {
    const nav = document.getElementById('primary-nav');
    const toggle = document.getElementById('nav-toggle');
    if (nav) nav.classList.toggle('nav-open');
    if (toggle) toggle.setAttribute('aria-expanded', String(nav?.classList.contains('nav-open') || false));
    return;
  }

  if (target.closest('#back-to-top')) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (target.closest('#primary-nav a')) closeNav();
  if (target.closest('#search-results a')) closeSearchResults();

  const yearButton = target.closest('[data-year]');
  if (yearButton) {
    const year = Number(yearButton.dataset.year);
    if (D.YEARS.includes(year)) {
      state.year = year;
      render({ scroll: false });
    }
    return;
  }

  const chartButton = target.closest('[data-chart]');
  if (chartButton) {
    const type = chartButton.dataset.chart === 'bar' ? 'bar' : 'line';
    state.chartType = type;
    if (currentRoute().route === 'jelajah') {
      state.builder.type = type;
      updateBuilderPreview();
    } else {
      render({ scroll: false });
    }
    return;
  }

  const csvButton = target.closest('[data-csv]');
  if (csvButton) {
    event.preventDefault();
    const result = buildCsv(csvButton.dataset.csv, csvState());
    downloadCsv(result);
    return;
  }

  const sortButton = target.closest('th[data-sort]');
  if (sortButton) {
    const key = sortButton.dataset.sort;
    if (state.provSort === key) state.provDir *= -1;
    else {
      state.provSort = key;
      state.provDir = key === 'n' ? 1 : -1;
    }
    render({ scroll: false });
    return;
  }

  const provinceRow = target.closest('tr[data-prov]');
  if (provinceRow) {
    const panel = document.getElementById('province-detail');
    if (panel) {
      panel.innerHTML = provinceDetail(provinceRow.dataset.prov);
      panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    return;
  }

  const categoryChip = target.closest('.chip[data-cat]');
  if (categoryChip) {
    const category = categoryChip.dataset.cat;
    const route = currentRoute().route;
    if (route === 'provinsi') state.provRegion = category;
    else if (route === 'publikasi') state.pubCat = category;
    else return;
    render({ scroll: false });
    return;
  }

  const closeDetail = target.closest('.detail-close');
  if (closeDetail) {
    const panel = document.getElementById('province-detail');
    if (panel) panel.innerHTML = '';
  }
}

function handleInput(event) {
  const input = event.target;
  if (!(input instanceof HTMLInputElement)) return;
  if (input.id === 'search-input') {
    updateHeaderSearch(input);
    return;
  }
  if (!input.matches('[data-q]')) return;
  const route = currentRoute().route;
  if (route === 'provinsi') {
    state.provQuery = input.value;
    applyProvinceFilters();
  } else if (route === 'publikasi') {
    state.pubQuery = input.value;
    applyPublicationFilters();
  }
}

function handleChange(event) {
  const select = event.target;
  if (!(select instanceof HTMLSelectElement)) return;
  if (select.id === 'builder-indicator') {
    if (!D.INDICATORS.some((item) => item.key === select.value)) return;
    state.builder.indicator = select.value;
    updateBuilderPreview();
    return;
  }
  if (select.id === 'builder-from' || select.id === 'builder-to') {
    const year = Number(select.value);
    if (!D.YEARS.includes(year)) return;
    if (select.id === 'builder-from') {
      state.builder.from = year;
      if (state.builder.to < year) state.builder.to = year;
    } else {
      state.builder.to = year;
      if (state.builder.from > year) state.builder.from = year;
    }
    const fromSelect = document.getElementById('builder-from');
    const toSelect = document.getElementById('builder-to');
    if (fromSelect) fromSelect.value = String(state.builder.from);
    if (toSelect) toSelect.value = String(state.builder.to);
    updateBuilderPreview();
  }
}

function handleKeydown(event) {
  const input = event.target;
  if (!(input instanceof HTMLInputElement)) return;
  if (input.id !== 'search-input') return;
  if (event.key === 'Escape') {
    closeSearchResults();
    input.blur();
    return;
  }
  if (event.key === 'Enter') {
    const first = document.querySelector('#search-results a[href]');
    if (first) {
      event.preventDefault();
      window.location.hash = first.getAttribute('href');
      closeSearchResults();
      input.blur();
    }
  }
}

function updateBackToTop() {
  const button = document.getElementById('back-to-top');
  if (!button) return;
  const visible = window.scrollY > 600;
  button.hidden = !visible;
  button.classList.toggle('is-visible', visible);
}

function bindEvents() {
  document.addEventListener('click', handleClick);
  document.addEventListener('input', handleInput);
  document.addEventListener('change', handleChange);
  document.addEventListener('keydown', handleKeydown);
  document.addEventListener('focusout', (event) => {
    if (event.target?.id === 'search-input') window.setTimeout(closeSearchResults, 140);
  });
  document.addEventListener('focusin', (event) => {
    if (event.target?.id === 'search-input' && event.target.value.trim()) updateHeaderSearch(event.target);
  });
  window.addEventListener('hashchange', () => render({ scroll: true }));
  window.addEventListener('scroll', updateBackToTop, { passive: true });
}

function init() {
  if (!isBrowser || initialized) return;
  initialized = true;
  bindEvents();
  updateBackToTop();
  render({ scroll: true });
}

if (isBrowser) {
  window.NusaApp = { state, buildCsv, searchSections, provinceDetail, render, downloadCsv };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
}
