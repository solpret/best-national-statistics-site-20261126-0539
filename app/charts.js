// NusaStat chart primitives: dependency-free, accessible inline SVG.
const PALETTE = ['#0e7c7b', '#c47b12', '#2f6f9f', '#7a5c9e', '#8a4f3d', '#587c4b'];

const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

export function fmt(value, dec = 1) {
  if (!Number.isFinite(Number(value))) return '–';
  return Number(value).toLocaleString('id-ID', { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

export function compact(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '–';
  if (Math.abs(n) >= 1000) return n.toLocaleString('id-ID', { maximumFractionDigits: 0 });
  if (Math.abs(n) >= 100) return n.toLocaleString('id-ID', { maximumFractionDigits: 0 });
  if (Math.abs(n) >= 10) return n.toLocaleString('id-ID', { maximumFractionDigits: 1 });
  return n.toLocaleString('id-ID', { maximumFractionDigits: 2 });
}

function domain(values, opts = {}) {
  const finite = values.filter(Number.isFinite);
  if (!finite.length) return { min: 0, max: 1, ticks: [0, .5, 1] };
  let lo = Math.min(...finite);
  let hi = Math.max(...finite);
  if (opts.yMin != null) lo = Number(opts.yMin);
  else if (opts.beginAtZero || (lo >= 0 && lo <= hi * .55)) lo = 0;
  else lo -= (hi - lo || Math.abs(hi) || 1) * .12;
  if (opts.yMax != null) hi = Number(opts.yMax);
  else hi += (hi - lo || Math.abs(hi) || 1) * .1;
  if (hi === lo) hi = lo + 1;
  const rough = (hi - lo) / 4;
  const pow = 10 ** Math.floor(Math.log10(Math.abs(rough) || 1));
  const unit = rough / pow >= 5 ? 5 * pow : rough / pow >= 2 ? 2 * pow : pow;
  const min = Math.floor(lo / unit) * unit;
  const max = Math.ceil(hi / unit) * unit;
  const ticks = [];
  for (let v = min; v <= max + unit * .01; v += unit) ticks.push(Number(v.toFixed(10)));
  return { min, max, ticks };
}

function trText(x, y, text, attrs = '') {
  return `<text x="${x}" y="${y}" ${attrs}>${esc(text)}</text>`;
}

function emptyChart(label = 'Data belum tersedia') {
  return `<svg viewBox="0 0 700 240" role="img" aria-label="${esc(label)}"><rect width="700" height="240" fill="#f8fafb"/><text x="350" y="122" text-anchor="middle" fill="#5b6b78" font-size="13">${esc(label)}</text></svg>`;
}

export function lineChart(series, opts = {}) {
  const list = (Array.isArray(series) ? series : []).map((item, index) => {
    if (typeof item === 'number') {
      return { label: opts.title || `Seri ${index + 1}`, values: [item], color: PALETTE[index % PALETTE.length] };
    }
    return {
      label: item.label || `Seri ${index + 1}`,
      values: (item.values || []).map(Number),
      color: item.color || PALETTE[index % PALETTE.length],
      dash: item.dash || '',
    };
  });
  if (!list.length || !list.some((s) => s.values.some(Number.isFinite))) return emptyChart(opts.emptyLabel);
  const labels = opts.labels || list[0].values.map((_, i) => String(i + 1));
  const width = opts.width || 760;
  const height = opts.height || 300;
  const m = { l: opts.narrow ? 39 : 54, r: 18, t: 18, b: opts.rotate ? 58 : 38 };
  const iw = width - m.l - m.r;
  const ih = height - m.t - m.b;
  const all = list.flatMap((s) => s.values);
  const d = domain(all, opts);
  const x = (i) => m.l + (labels.length <= 1 ? iw / 2 : (i / (labels.length - 1)) * iw);
  const y = (v) => m.t + ih - ((v - d.min) / (d.max - d.min)) * ih;
  const dec = opts.dec ?? 1;
  const unit = opts.unit ? ` ${opts.unit}` : '';
  const title = opts.ariaLabel || opts.title || 'Grafik garis';
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}">`;
  svg += `<title>${esc(title)}</title>`;
  if (opts.defs !== false && list.length === 1) {
    svg += `<defs><linearGradient id="ng-${Math.abs(title.length * 97 + list[0].values.length * 13)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${list[0].color}" stop-opacity=".2"/><stop offset="1" stop-color="${list[0].color}" stop-opacity="0"/></linearGradient></defs>`;
  }
  for (const tick of d.ticks) {
    const yy = y(tick);
    svg += `<line x1="${m.l}" x2="${width - m.r}" y1="${yy.toFixed(1)}" y2="${yy.toFixed(1)}" stroke="#e4ebef" stroke-width="1"/>`;
    svg += trText(m.l - 7, yy + 3.5, compact(tick), `text-anchor="end" fill="#72818b" font-size="10"`);
  }
  labels.forEach((label, i) => {
    const xx = x(i);
    svg += `<line x1="${xx.toFixed(1)}" x2="${xx.toFixed(1)}" y1="${m.t}" y2="${m.t + ih}" stroke="#f1f5f6" stroke-width="1"/>`;
    svg += trText(xx, height - m.b + 17, label, `text-anchor="middle" fill="#5b6b78" font-size="10" font-weight="${i === labels.length - 1 ? 700 : 400}"`);
  });
  if (opts.yTitle) svg += trText(12, m.t + ih / 2, opts.yTitle, `transform="rotate(-90 12 ${m.t + ih / 2})" text-anchor="middle" fill="#72818b" font-size="9"`);
  list.forEach((s) => {
    const pts = s.values.map((v, i) => Number.isFinite(v) ? [x(i), y(v)] : null);
    const valid = pts.filter(Boolean);
    if (!valid.length) return;
    const path = valid.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    if (opts.area && list.length === 1) {
      const gid = Math.abs(title.length * 97 + list[0].values.length * 13);
      svg += `<path d="${path} L${valid[valid.length - 1][0].toFixed(1)},${(m.t + ih).toFixed(1)} L${valid[0][0].toFixed(1)},${(m.t + ih).toFixed(1)} Z" fill="url(#ng-${gid})" stroke="none"/>`;
    }
    svg += `<path d="${path}" fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"${s.dash ? ` stroke-dasharray="${s.dash}"` : ''}/>`;
    valid.forEach((p, i) => {
      const originalIndex = s.values.findIndex((v, j) => Number.isFinite(v) && pts.slice(0, j + 1).filter(Boolean).length === i + 1);
      const value = s.values[originalIndex] ?? s.values[i];
      svg += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${opts.smallPoints ? 2.4 : 3.3}" fill="#fff" stroke="${s.color}" stroke-width="2"><title>${esc(s.label)} ${esc(labels[originalIndex] ?? labels[i] ?? '')}: ${esc(fmt(value, dec))}${esc(unit)}</title></circle>`;
    });
    if (opts.showValues && list.length === 1) {
      const lastIndex = s.values.map((v, i) => Number.isFinite(v) ? i : -1).filter((i) => i >= 0).pop();
      if (lastIndex != null) svg += trText(x(lastIndex), y(s.values[lastIndex]) - 9, fmt(s.values[lastIndex], dec), `text-anchor="middle" fill="${s.color}" font-size="10" font-weight="700"`);
    }
  });
  svg += `</svg>`;
  return svg;
}

export function barChart(series, opts = {}) {
  const rows = (Array.isArray(series) ? series : []).map((item, index) => {
    if (typeof item === 'number') return { label: String(index + 1), value: item, color: opts.color || PALETTE[0] };
    return { label: item.label ?? String(index + 1), value: Number(item.value ?? item.v), color: item.color || opts.color || PALETTE[index % PALETTE.length] };
  });
  if (!rows.length || !rows.some((r) => Number.isFinite(r.value))) return emptyChart(opts.emptyLabel);
  const width = opts.width || 760;
  const height = opts.height || 300;
  const rotate = opts.rotate ?? rows.length > 8;
  const m = { l: 54, r: 16, t: 24, b: rotate ? 64 : 42 };
  const iw = width - m.l - m.r;
  const ih = height - m.t - m.b;
  const d = domain(rows.map((r) => r.value), { ...opts, beginAtZero: true });
  const y = (v) => m.t + ih - ((v - d.min) / (d.max - d.min)) * ih;
  const slot = iw / rows.length;
  const bw = Math.min(opts.barWidth || 52, slot * .62);
  const dec = opts.dec ?? 1;
  const unit = opts.unit ? ` ${opts.unit}` : '';
  const title = opts.ariaLabel || opts.title || 'Grafik batang';
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title>`;
  d.ticks.forEach((tick) => {
    const yy = y(tick);
    svg += `<line x1="${m.l}" x2="${width - m.r}" y1="${yy.toFixed(1)}" y2="${yy.toFixed(1)}" stroke="${tick === 0 ? '#bac8d0' : '#e4ebef'}"/>`;
    svg += trText(m.l - 7, yy + 3.5, compact(tick), `text-anchor="end" fill="#72818b" font-size="10"`);
  });
  rows.forEach((row, i) => {
    const cx = m.l + slot * i + slot / 2;
    const yy = y(row.value);
    const heightValue = Math.max(1, m.t + ih - yy);
    if (Number.isFinite(row.value)) {
      svg += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${yy.toFixed(1)}" width="${bw.toFixed(1)}" height="${heightValue.toFixed(1)}" rx="3" fill="${row.color}"><title>${esc(row.label)}: ${esc(fmt(row.value, dec))}${esc(unit)}</title></rect>`;
      if (opts.showValues !== false && rows.length <= 14) svg += trText(cx, yy - 6, fmt(row.value, dec), `text-anchor="middle" fill="#344955" font-size="9.5" font-weight="700"`);
    }
    const label = row.label.length > 17 && rotate ? `${row.label.slice(0, 16)}…` : row.label;
    if (rotate) svg += trText(cx, m.t + ih + 13, label, `transform="rotate(-32 ${cx} ${m.t + ih + 13})" text-anchor="end" fill="#5b6b78" font-size="9"`);
    else svg += trText(cx, m.t + ih + 17, label, `text-anchor="middle" fill="#5b6b78" font-size="9.5"`);
  });
  svg += `</svg>`;
  return svg;
}

function arc(cx, cy, rOuter, rInner, start, end) {
  const p = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const large = end - start > Math.PI ? 1 : 0;
  const [x1, y1] = p(rOuter, start);
  const [x2, y2] = p(rOuter, end);
  const [x3, y3] = p(rInner, end);
  const [x4, y4] = p(rInner, start);
  return `M${x1.toFixed(2)},${y1.toFixed(2)} A${rOuter},${rOuter} 0 ${large} 1 ${x2.toFixed(2)},${y2.toFixed(2)} L${x3.toFixed(2)},${y3.toFixed(2)} A${rInner},${rInner} 0 ${large} 0 ${x4.toFixed(2)},${y4.toFixed(2)} Z`;
}

export function donutChart(parts, opts = {}) {
  const rows = (Array.isArray(parts) ? parts : []).map((part, i) => ({
    label: part.label || `Bagian ${i + 1}`,
    value: Math.max(0, Number(part.value) || 0),
    color: part.color || PALETTE[i % PALETTE.length],
  }));
  const total = rows.reduce((a, b) => a + b.value, 0);
  if (!rows.length || total <= 0) return emptyChart(opts.emptyLabel);
  const width = opts.width || 340;
  const height = opts.height || 250;
  const cx = width / 2;
  const cy = height / 2;
  const rOuter = Math.min(width, height) * (opts.size || .36);
  const rInner = rOuter * (opts.thickness || .62);
  const title = opts.ariaLabel || opts.title || 'Diagram donat';
  let angle = -Math.PI / 2;
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title>`;
  rows.forEach((row) => {
    if (!row.value) return;
    const next = angle + (row.value / total) * Math.PI * 2;
    svg += `<path d="${arc(cx, cy, rOuter, rInner, angle, next)}" fill="${row.color}" stroke="#fff" stroke-width="2"><title>${esc(row.label)}: ${esc(fmt(row.value, opts.dec ?? 1))}${opts.unit ? ` ${esc(opts.unit)}` : ''} (${esc(fmt(row.value / total * 100, 1))}%)</title></path>`;
    angle = next;
  });
  if (opts.center != null) svg += trText(cx, cy + 2, opts.center, `text-anchor="middle" fill="#0f2a43" font-size="${opts.centerSize || 25}" font-weight="800"`);
  if (opts.centerLabel) svg += trText(cx, cy + 20, opts.centerLabel, `text-anchor="middle" fill="#5b6b78" font-size="9.5"`);
  svg += `</svg>`;
  return svg;
}

export function hBarChart(rows, opts = {}) {
  const list = (Array.isArray(rows) ? rows : []).map((row, i) => ({
    label: row.label ?? String(i + 1),
    value: Number(row.value ?? row.v ?? row),
    color: row.color || opts.color || PALETTE[i % PALETTE.length],
    note: row.note || '',
  }));
  if (!list.length || !list.some((r) => Number.isFinite(r.value))) return emptyChart(opts.emptyLabel);
  const width = opts.width || 760;
  const rowH = opts.rowH || 30;
  const labelW = opts.labelW || (opts.compactLabels ? 112 : 220);
  const valueW = opts.valueW || 98;
  const height = Math.max(90, list.length * rowH + 26);
  const chartW = width - labelW - valueW - 24;
  const max = opts.max != null ? Number(opts.max) : Math.max(...list.map((r) => Math.abs(r.value)), 1) * 1.06;
  const dec = opts.dec ?? 1;
  const title = opts.ariaLabel || opts.title || 'Grafik batang horizontal';
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title>`;
  list.forEach((row, i) => {
    const yy = 8 + i * rowH;
    const barY = yy + 10;
    const bw = Math.max(Number.isFinite(row.value) ? 2 : 0, Math.abs(row.value) / max * chartW);
    const label = String(row.label).length > (opts.compactLabels ? 15 : 29) ? `${String(row.label).slice(0, opts.compactLabels ? 14 : 28)}…` : row.label;
    svg += trText(labelW - 9, barY + 11, label, `text-anchor="end" fill="#344955" font-size="10.5"`);
    svg += `<rect x="${labelW}" y="${barY}" width="${chartW}" height="15" rx="3" fill="#eef3f5"/>`;
    svg += `<rect x="${labelW}" y="${barY}" width="${bw.toFixed(1)}" height="15" rx="3" fill="${row.color}"><title>${esc(row.label)}: ${esc(fmt(row.value, dec))}${opts.unit ? ` ${esc(opts.unit)}` : ''}</title></rect>`;
    svg += trText(labelW + chartW + 8, barY + 11, `${fmt(row.value, dec)}${opts.unitShort ? ` ${opts.unitShort}` : ''}${row.note ? ` · ${row.note}` : ''}`, `fill="#344955" font-size="10" font-weight="700"`);
  });
  svg += `</svg>`;
  return svg;
}

export { PALETTE };
