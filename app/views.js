import * as D from './data.js';
import { lineChart, barChart, donutChart, hBarChart, fmt, compact } from './charts.js';

const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

function yearOf(state) {
  const year = Number(state?.year);
  return D.YEARS.includes(year) ? year : 2024;
}

function indicator(key) {
  return D.INDICATORS.find((item) => item.key === key) || D.CORE_INDICATORS.find((item) => item.key === key) || {};
}

function valueAt(key, year) {
  return D.atYear(D.NATIONAL[key], year);
}

function deltaLabel(key, year) {
  const index = D.YEAR_INDEX(year);
  if (index <= 0) return '<span class="kpi-delta">Tahun dasar</span>';
  const current = Number(D.NATIONAL[key][index]);
  const previous = Number(D.NATIONAL[key][index - 1]);
  const diff = current - previous;
  const className = diff > 0 ? 'up' : diff < 0 ? 'down' : '';
  const arrow = diff > 0 ? '▲' : diff < 0 ? '▼' : '•';
  const info = indicator(key);
  return `<span class="kpi-delta ${className}">${arrow} ${fmt(Math.abs(diff), info.dec ?? 1)} ${esc(info.unit || '')} vs ${year - 1}</span>`;
}

function kpiCard(key, state) {
  const year = yearOf(state);
  const info = indicator(key);
  const value = valueAt(key, year);
  return `<article class="kpi">
    <div class="kpi-label">${esc(info.label || key)}</div>
    <div class="kpi-value">${fmt(value, info.dec ?? 1)} <span class="kpi-unit">${esc(info.unit || '')}</span></div>
    ${deltaLabel(key, year)}
  </article>`;
}

function yearPicker(year) {
  return `<div class="year-picker" role="group" aria-label="Pilih tahun">
    ${D.YEARS.map((item) => `<button type="button" class="btn btn-outline${item === year ? ' is-active' : ''}" data-year="${item}" aria-pressed="${item === year}">${item}</button>`).join('')}
  </div>`;
}

function csvBtn(key, label = 'Unduh CSV') {
  return `<button type="button" class="btn btn-outline" data-csv="${esc(key)}">${esc(label)}</button>`;
}

function chartToggle(active = 'line') {
  return `<div class="segmented" role="group" aria-label="Jenis grafik">
    <button type="button" class="btn btn-outline${active === 'line' ? ' is-active' : ''}" data-chart="line" aria-pressed="${active === 'line'}">Garis</button>
    <button type="button" class="btn btn-outline${active === 'bar' ? ' is-active' : ''}" data-chart="bar" aria-pressed="${active === 'bar'}">Batang</button>
  </div>`;
}

function pageHead(eyebrow, title, intro, actions = '') {
  return `<header class="page-head">
    <div>
      <div class="eyebrow">${esc(eyebrow)}</div>
      <h1>${esc(title)}</h1>
      <p>${esc(intro)}</p>
    </div>
    ${actions ? `<div class="head-actions">${actions}</div>` : ''}
  </header>`;
}

function chartCard(title, chart, note = '', extra = '') {
  return `<article class="card chart-card">
    <div class="chart-head"><h2>${esc(title)}</h2>${extra}</div>
    <div class="chart">${chart}</div>
    ${note ? `<p class="chart-note">${esc(note)}</p>` : ''}
  </article>`;
}

export const ROUTES = {};

ROUTES[''] = (state) => {
  const year = yearOf(state);
  const topProvince = [...D.PROVINCES].sort((a, b) => b.p - a.p).slice(0, 10);
  return `<div class="page-head">
    <div>
      <div class="eyebrow">Beranda</div>
      <h1>NusaStat — potret statistik Indonesia</h1>
      <p>Ringkasan indikator nasional ${esc(year)}, rilis terbaru, dan pintasan menuju seluruh data portal.</p>
    </div>
    <div class="head-actions">${yearPicker(year)}${csvBtn('beranda')}</div>
  </div>
  <section class="section" aria-labelledby="kpi-title">
    <div class="section-head"><h2 id="kpi-title">Indikator utama ${esc(year)}</h2></div>
    <div class="kpi-grid">
      ${kpiCard('populasi', state)}
      ${kpiCard('pdbNominal', state)}
      ${kpiCard('inflasi', state)}
      ${kpiCard('tpt', state)}
      ${kpiCard('kemiskinan', state)}
      ${kpiCard('ipm', state)}
    </div>
  </section>
  <div class="grid grid-2">
    ${chartCard('Pertumbuhan ekonomi', lineChart([{ label: 'Pertumbuhan PDB (%)', values: D.NATIONAL.pdbGrowth }], { title: 'Pertumbuhan ekonomi Indonesia', labels: D.YEARS, unit: '%' }), 'Laju pertumbuhan PDB atas dasar harga konstan, persen tahunan.', chartToggle('line'))}
    ${chartCard('Populasi nasional', barChart([{ label: 'Populasi', value: D.NATIONAL.populasi[D.YEAR_INDEX(year)] }], { title: 'Populasi nasional ' + year, labels: [String(year)], unit: 'juta jiwa', dec: 1 }), 'Jumlah penduduk Indonesia pada tahun terpilih, juta jiwa.')}
  </div>
  <section class="section">
    <div class="section-head"><h2>Rilis terbaru</h2><a class="btn btn-outline" href="#/publikasi">Lihat publikasi</a></div>
    <div class="release-list">
      ${D.LATEST_RELEASES.map((release) => `<a class="release" href="#/publikasi">
        <span class="release-tag">Rilis</span>
        <span class="release-title">${esc(release.label)}</span>
        <span class="release-note">${esc(release.note)}</span>
      </a>`).join('')}
    </div>
  </section>
  <section class="section">
    <div class="section-head"><h2>Jelajahi portal</h2></div>
    <div class="quick-grid">
      ${D.PAGES.filter((page) => page.route !== '#/').map((page) => `<a class="quick-link" href="${esc(page.route)}"><strong>${esc(page.label)}</strong><span>${esc(page.desc)}</span></a>`).join('')}
    </div>
  </section>
  <p class="note">${esc(D.DATA_NOTE)}</p>`;
};

ROUTES.penduduk = (state) => {
  const year = yearOf(state);
  const population = valueAt('populasi', year);
  const area = D.PROVINCES.reduce((total, province) => total + Number(province.area || 0), 0);
  const density = area ? population * 1e6 / area : 0;
  const top = [...D.PROVINCES].sort((a, b) => b.p - a.p).slice(0, 10);
  return `${pageHead('Kependudukan', 'Penduduk', `Populasi, struktur umur, dan sebaran penduduk Indonesia pada ${year}.`, csvBtn('penduduk'))}
  <div class="grid grid-2">
    ${chartCard('Populasi Indonesia', lineChart([{ label: 'Populasi', values: D.NATIONAL.populasi }], { title: 'Populasi Indonesia 2019–2024', labels: D.YEARS, unit: 'juta jiwa' }), 'Populasi pertengahan tahun, juta jiwa.')}
    ${chartCard('Struktur umur', donutChart(D.AGE_STRUCTURE, { title: 'Struktur umur penduduk', unit: '%', dec: 0 }), 'Komposisi penduduk menurut kelompok umur, persen.')}
  </div>
  <div class="callout">
    <strong>Kepadatan penduduk nasional</strong>
    <p>Dengan populasi ${fmt(population, 1)} juta jiwa dan total luas wilayah ${compact(area)} km², kepadatan penduduk nasional sekitar <span class="num">${fmt(density, 1)}</span> jiwa per km².</p>
  </div>
  ${chartCard('10 provinsi terpadat', hBarChart(top.map((province) => ({ label: province.n, value: province.p, color: province.r === 'Jawa' ? '#0e7c7b' : undefined })), { title: 'Sepuluh provinsi terpadat', unit: 'juta jiwa', dec: 1 }), 'Peringkat berdasarkan populasi provinsi, juta jiwa.', '')}
  <p class="note">${esc(D.DATA_NOTE)}</p>`;
};

ROUTES.ekonomi = (state) => {
  const year = yearOf(state);
  const sectorTotal = D.SECTORS.reduce((total, sector) => total + Number(sector.value || 0), 0);
  return `${pageHead('Ekonomi', 'Ekonomi', `Kinerja pertumbuhan, struktur produksi, perdagangan, dan indikator moneter ${year}.`, `${yearPicker(year)}${csvBtn('ekonomi')}`)}
  <div class="grid grid-2">
    ${chartCard('Pertumbuhan PDB', lineChart([{ label: 'Pertumbuhan PDB', values: D.NATIONAL.pdbGrowth }], { title: 'Pertumbuhan PDB 2019–2024', labels: D.YEARS, unit: '%' }), 'Laju pertumbuhan PDB tahunan, persen.', chartToggle('line'))}
    ${chartCard('PDB nominal', barChart(D.YEARS.map((item, index) => ({ label: String(item), value: D.NATIONAL.pdbNominal[index], color: item === year ? '#c47b12' : '#0e7c7b' })), { title: 'PDB nominal 2019–2024', labels: D.YEARS, unit: 'triliun rupiah', dec: 1 }), 'PDB atas dasar harga berlaku, triliun rupiah.')}
  </div>
  <div class="grid grid-2">
    ${chartCard('Struktur sektor ekonomi', donutChart(D.SECTORS, { title: 'Struktur sektor ekonomi', unit: '%', dec: 1, center: fmt(sectorTotal, 0) + '%', centerLabel: 'total sektor' }), 'Kontribusi sektor utama terhadap PDB, persen.')}
    ${chartCard('Ekspor dan impor', lineChart([
      { label: 'Ekspor', values: D.NATIONAL.ekspor, color: '#0e7c7b' },
      { label: 'Impor', values: D.NATIONAL.impor, color: '#c47b12' }
    ], { title: 'Perkembangan ekspor dan impor', labels: D.YEARS, unit: 'miliar USD' }), 'Nilai ekspor dan impor, miliar USD.')}
  </div>
  <section class="section">
    <div class="section-head"><h2>Indikator ekonomi ${esc(year)}</h2></div>
    <div class="kpi-grid grid-4">
      ${kpiCard('pdbPerKapita', state)}
      ${kpiCard('kurs', state)}
      ${kpiCard('cadangan', state)}
      ${kpiCard('biRate', state)}
    </div>
  </section>
  <p class="note">${esc(D.DATA_NOTE)}</p>`;
};

ROUTES.harga = (state) => {
  const year = yearOf(state);
  return `${pageHead('Harga', 'Harga dan inflasi', `Inflasi tahunan, dinamika bulanan 2024, dan kelompok pengeluaran.`, `${yearPicker(year)}${csvBtn('harga')}`)}
  ${chartCard('Inflasi tahunan', lineChart([{ label: 'Inflasi umum', values: D.NATIONAL.inflasi }], { title: 'Inflasi tahunan 2019–2024', labels: D.YEARS, unit: '%' }), 'Inflasi indeks harga konsumen umum, persen tahunan.')}
  <div class="grid grid-2">
    <article class="card">
      <div class="chart-head"><h2>Inflasi bulanan 2024</h2></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Bulan</th><th class="num">YoY (%)</th><th class="num">MtM (%)</th></tr></thead>
          <tbody>${D.MONTHLY_2024.map((row) => `<tr><td>${esc(row.month)}</td><td class="num">${fmt(row.yoy, 2)}</td><td class="num">${fmt(row.mtm, 2)}</td></tr>`).join('')}</tbody>
        </table>
      </div>
      <p class="chart-note">YoY: perubahan terhadap bulan yang sama tahun sebelumnya. MtM: perubahan terhadap bulan sebelumnya.</p>
    </article>
    <article class="card">
      <div class="chart-head"><h2>Kelompok pengeluaran</h2></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Kelompok</th><th class="num">Bobot (%)</th><th class="num">Inflasi YoY (%)</th></tr></thead>
          <tbody>${D.EXPENDITURE_GROUPS.map((row) => `<tr><td>${esc(row.label)}</td><td class="num">${fmt(row.weight, 1)}</td><td class="num">${fmt(row.yoy, 2)}</td></tr>`).join('')}</tbody>
        </table>
      </div>
      <p class="chart-note">Bobot kelompok pengeluaran dalam keranjang IHK dan inflasi tahunannya.</p>
    </article>
  </div>
  <div class="callout"><strong>Catatan harga</strong><p>Angka inflasi mengikuti publikasi resmi sumber statistik dan dapat berbeda dari persepsi harga harian karena cakupan keranjang IHK.</p></div>
  <p class="note">${esc(D.DATA_NOTE)}</p>`;
};

ROUTES['tenaga-kerja'] = (state) => {
  const year = yearOf(state);
  return `${pageHead('Ketenagakerjaan', 'Tenaga kerja', `Pengangguran, lapangan kerja, formalitas, dan pendidikan angkatan kerja pada ${year}.`, csvBtn('tenaga-kerja'))}
  <div class="grid grid-2">
    ${chartCard('Tingkat pengangguran terbuka', lineChart([{ label: 'TPT', values: D.NATIONAL.tpt }], { title: 'Tingkat pengangguran terbuka 2019–2024', labels: D.YEARS, unit: '%' }), 'TPT menurut Sakernas, persen.')}
    ${chartCard('Lapangan kerja utama', barChart(D.EMPLOYMENT_SECTORS, { title: 'Lapangan kerja utama', unit: '%', dec: 0 }), 'Sebaran pekerja menurut sektor utama, persen.')}
  </div>
  <div class="grid grid-2">
    ${chartCard('Formal dan informal', donutChart(D.FORMALITY, { title: 'Pekerja formal dan informal', unit: '%', dec: 1 }), 'Komposisi pekerja menurut status formalitas.')}
    <article class="card">
      <div class="chart-head"><h2>TPT menurut pendidikan</h2></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Pendidikan</th><th class="num">TPT (%)</th><th class="num">Porsi (%)</th></tr></thead>
          <tbody>${D.TPT_EDUCATION.map((row) => `<tr><td>${esc(row.label)}</td><td class="num">${fmt(row.tpt, 2)}</td><td class="num">${fmt(row.share, 1)}</td></tr>`).join('')}</tbody>
        </table>
      </div>
      <p class="chart-note">TPT dan porsi angkatan kerja menurut jenjang pendidikan tertinggi.</p>
    </article>
  </div>
  <section class="section">
    <div class="section-head"><h2>Angkatan kerja ${esc(year)}</h2></div>
    <div class="kpi-grid">
      ${kpiCard('tpak', state)}
      ${kpiCard('bekerja', state)}
    </div>
  </section>
  <p class="note">${esc(D.DATA_NOTE)}</p>`;
};

ROUTES.kemiskinan = (state) => {
  return `${pageHead('Kemiskinan', 'Kemiskinan dan ketimpangan', 'Perkembangan tingkat kemiskinan, garis kemiskinan, dan ukuran ketimpangan nasional.', csvBtn('kemiskinan'))}
  <div class="grid grid-2">
    ${chartCard('Tingkat kemiskinan', lineChart([{ label: 'Kemiskinan', values: D.NATIONAL.kemiskinan }], { title: 'Tingkat kemiskinan 2019–2024', labels: D.YEARS, unit: '%' }), 'Persentase penduduk miskin terhadap total penduduk.')}
    ${chartCard('Indeks Gini', lineChart([{ label: 'Gini', values: D.NATIONAL.gini }], { title: 'Indeks Gini 2019–2024', labels: D.YEARS }), 'Ukuran ketimpangan pengeluaran penduduk, skala 0–1.')}
  </div>
  <section class="section">
    <div class="section-head"><h2>Garis kemiskinan dan kedalaman</h2></div>
    <div class="kpi-grid">
      ${kpiCard('garisMiskin', state)}
      ${kpiCard('p1', state)}
      ${kpiCard('p2', state)}
    </div>
  </section>
  <div class="callout">
    <strong>Membaca indikator kemiskinan</strong>
    <p>Garis kemiskinan menunjukkan batas pengeluaran minimum. P1 mengukur kedalaman kemiskinan, sedangkan P2 mengukur keparahan kemiskinan; keduanya dinyatakan dalam persen.</p>
  </div>
  <p class="note">${esc(D.DATA_NOTE)}</p>`;
};

ROUTES.pendidikan = (state) => {
  const year = yearOf(state);
  return `${pageHead('Pendidikan', 'Pendidikan', `Literasi, lama sekolah, angka partisipasi, dan pembangunan manusia pada ${year}.`, csvBtn('pendidikan'))}
  <section class="section">
    <div class="section-head"><h2>Indikator pendidikan ${esc(year)}</h2></div>
    <div class="kpi-grid grid-3">
      ${kpiCard('melek', state)}
      ${kpiCard('rls', state)}
      ${kpiCard('hls', state)}
      ${kpiCard('apkSD', state)}
      ${kpiCard('apkSMP', state)}
      ${kpiCard('apkSMA', state)}
    </div>
  </section>
  ${chartCard('Indeks Pembangunan Manusia', lineChart([{ label: 'IPM', values: D.NATIONAL.ipm }], { title: 'IPM Indonesia 2019–2024', labels: D.YEARS }), 'IPM mengukur capaian kesehatan, pendidikan, dan standar hidup layak.')}
  <article class="card">
    <div class="chart-head"><h2>Komponen IPM</h2></div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Komponen</th><th>Nilai</th><th>Sumber</th></tr></thead>
        <tbody>${D.IPM_COMPONENTS.map((row) => `<tr><td>${esc(row.label)}</td><td class="num">${esc(row.value)}</td><td>${esc(row.source)}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <p class="chart-note">Komponen pembentuk IPM menurut publikasi sumber.</p>
  </article>
  <p class="note">${esc(D.DATA_NOTE)}</p>`;
};

ROUTES.kesehatan = (state) => {
  const year = yearOf(state);
  return `${pageHead('Kesehatan', 'Kesehatan', `Harapan hidup, kematian bayi, stunting, dan ketersediaan fasilitas kesehatan pada ${year}.`, csvBtn('kesehatan'))}
  <div class="grid grid-3">
    ${chartCard('Umur harapan hidup', lineChart([{ label: 'UHH', values: D.NATIONAL.uhh }], { title: 'Umur harapan hidup 2019–2024', labels: D.YEARS, unit: 'tahun' }), 'UHH saat lahir, tahun.')}
    ${chartCard('Kematian bayi', lineChart([{ label: 'IMR', values: D.NATIONAL.imr }], { title: 'Angka kematian bayi 2019–2024', labels: D.YEARS, unit: 'per 1.000 kelahiran' }), 'Kematian bayi per 1.000 kelahiran hidup.')}
    ${chartCard('Prevalensi stunting', lineChart([{ label: 'Stunting', values: D.NATIONAL.stunting }], { title: 'Prevalensi stunting 2019–2024', labels: D.YEARS, unit: '%' }), 'Prevalensi stunting balita, persen.')}
  </div>
  <article class="card">
    <div class="chart-head"><h2>Fasilitas kesehatan</h2></div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Fasilitas</th><th class="num">Jumlah</th><th>Catatan</th></tr></thead>
        <tbody>${D.HEALTH_FACILITIES.map((row) => `<tr><td>${esc(row.label)}</td><td class="num">${fmt(row.value, 0)}</td><td>${esc(row.note || '')}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <p class="chart-note">Jumlah fasilitas kesehatan tersedia menurut publikasi sumber.</p>
  </article>
  <p class="note">${esc(D.DATA_NOTE)}</p>`;
};

ROUTES.provinsi = () => {
  const provinces = [...D.PROVINCES].sort((a, b) => b.p - a.p);
  const sortHeader = (key, label) => `<th data-sort="${key}"><button type="button" class="sort-btn">${esc(label)} <span class="sort-ind">↕</span></button></th>`;
  return `${pageHead('Kewilayahan', 'Provinsi', 'Telusuri 38 provinsi berdasarkan wilayah, populasi, kemiskinan, IPM, dan kepadatan penduduk.', csvBtn('provinsi'))}
  <div class="toolbar">
    <label class="field"><span>Cari provinsi</span><input type="search" data-q placeholder="Cari provinsi…" aria-label="Cari provinsi"></label>
    <span class="results-count" aria-live="polite">${D.PROVINCES.length} provinsi</span>
  </div>
  <div class="chips" role="group" aria-label="Filter wilayah">
    ${D.REGIONS.map((region) => `<button type="button" class="chip${region === 'Semua' ? ' is-active' : ''}" data-cat="${esc(region)}">${esc(region)}</button>`).join('')}
  </div>
  <div class="table-wrap">
    <table class="province-table">
      <thead><tr>
        ${sortHeader('n', 'Provinsi')}
        <th>Ibu kota</th>
        <th>Wilayah</th>
        ${sortHeader('p', 'Populasi (jt)')}
        ${sortHeader('pov', 'Kemiskinan %')}
        ${sortHeader('ipm', 'IPM')}
        ${sortHeader('area', 'Kepadatan (/km²)')}
      </tr></thead>
      <tbody>
        ${provinces.map((province) => `<tr data-prov="${esc(province.s)}" data-region="${esc(province.r)}" data-search="${esc(`${province.n} ${province.c} ${province.r}`.toLowerCase())}">
          <td><strong>${esc(province.n)}</strong></td>
          <td>${esc(province.c)}</td>
          <td>${esc(province.r)}</td>
          <td class="num">${fmt(province.p, 1)}</td>
          <td class="num">${fmt(province.pov, 1)}</td>
          <td class="num">${fmt(province.ipm, 1)}</td>
          <td class="num">${fmt(province.p * 1e6 / province.area, 1)}</td>
        </tr>`).join('')}
      </tbody>
    </table>
    <p class="empty" hidden>Provinsi tidak ditemukan. Coba kata kunci atau wilayah lain.</p>
  </div>
  <div id="province-detail"></div>
  <p class="note">Kepadatan dihitung dari populasi dibagi luas wilayah. ${esc(D.DATA_NOTE)}</p>`;
};

ROUTES.publikasi = () => {
  const categories = ['Semua', ...new Set(D.PUBLICATIONS.map((publication) => publication.category))];
  const figValue = (value) => typeof value === 'number' ? fmt(value, Number.isInteger(value) ? 0 : 1) : esc(value);
  return `${pageHead('Publikasi', 'Publikasi dan rilis', 'Kumpulan publikasi statistik terbaru, lengkap dengan kategori, ringkasan, dan angka utama.', csvBtn('publikasi'))}
  <div class="toolbar">
    <label class="field"><span>Cari publikasi</span><input type="search" data-q placeholder="Cari publikasi…" aria-label="Cari publikasi"></label>
    <span class="results-count" aria-live="polite">${D.PUBLICATIONS.length} publikasi</span>
  </div>
  <div class="chips" role="group" aria-label="Filter kategori publikasi">
    ${categories.map((category) => `<button type="button" class="chip${category === 'Semua' ? ' is-active' : ''}" data-cat="${esc(category)}">${esc(category)}</button>`).join('')}
  </div>
  <div class="pub-grid">
    ${D.PUBLICATIONS.map((publication) => `<article class="pub-card" data-cat="${esc(publication.category)}" data-search="${esc(`${publication.title} ${publication.ab} ${publication.hl} ${publication.catalog}`.toLowerCase())}">
      <div class="pub-cat">${esc(publication.category)}</div>
      <h2>${esc(publication.title)}</h2>
      <div class="pub-meta"><span>${esc(publication.date)}</span><span>${esc(publication.type)}</span><span>${esc(publication.catalog)}</span><span>${fmt(publication.pages, 0)} hlm</span></div>
      <p class="pub-abstract">${esc(publication.ab)}</p>
      ${publication.hl ? `<p class="pub-highlight">${esc(publication.hl)}</p>` : ''}
      ${publication.figs?.length ? `<div class="pub-figs">${publication.figs.map(([label, value]) => `<div class="pub-fig"><span>${esc(label)}</span><strong class="num">${figValue(value)}</strong></div>`).join('')}</div>` : ''}
      <div class="pub-footer"><span>${esc(publication.id)}</span><span>${esc(publication.category)}</span></div>
    </article>`).join('')}
  </div>
  <p class="empty" hidden>Publikasi tidak ditemukan. Coba kata kunci atau kategori lain.</p>
  <p class="note">${esc(D.DATA_NOTE)}</p>`;
};

ROUTES.jelajah = (state) => {
  const requestedKey = state?.indicator;
  const selectedKey = D.INDICATORS.some((item) => item.key === requestedKey) ? requestedKey : 'pdbGrowth';
  const info = indicator(selectedKey);
  const from = D.YEARS.includes(Number(state?.from)) ? Number(state.from) : D.YEARS[0];
  const to = D.YEARS.includes(Number(state?.to)) ? Number(state.to) : D.YEARS[D.YEARS.length - 1];
  const start = Math.min(from, to);
  const end = Math.max(from, to);
  const labels = D.YEARS.filter((year) => year >= start && year <= end);
  const values = labels.map((year) => valueAt(selectedKey, year));
  const chartType = state?.chart === 'bar' ? 'bar' : 'line';
  const preview = chartType === 'bar'
    ? barChart(labels.map((label, index) => ({ label: String(label), value: values[index], color: '#0e7c7b' })), { title: info.label, labels, unit: info.unit, dec: info.dec })
    : lineChart([{ label: info.label || selectedKey, values, color: '#0e7c7b' }], { title: info.label, labels, unit: info.unit, dec: info.dec });
  return `${pageHead('Jelajah Data', 'Jelajah data', 'Pilih indikator dan rentang tahun, lalu bandingkan dalam tampilan garis atau batang.', csvBtn('jelajah'))}
  <section class="builder">
    <div class="builder-controls">
      <label class="field"><span>Indikator</span>
        <select id="builder-indicator" aria-label="Indikator">
          ${D.INDICATORS.map((item) => `<option value="${esc(item.key)}"${item.key === selectedKey ? ' selected' : ''}>${esc(item.label)} (${esc(item.unit)})</option>`).join('')}
        </select>
      </label>
      <label class="field"><span>Dari tahun</span>
        <select id="builder-from" aria-label="Dari tahun">${D.YEARS.map((year) => `<option value="${year}"${year === start ? ' selected' : ''}>${year}</option>`).join('')}</select>
      </label>
      <label class="field"><span>Sampai tahun</span>
        <select id="builder-to" aria-label="Sampai tahun">${D.YEARS.map((year) => `<option value="${year}"${year === end ? ' selected' : ''}>${year}</option>`).join('')}</select>
      </label>
      ${chartToggle(chartType)}
    </div>
    <div class="builder-preview" id="builder-preview">${preview}</div>
  </section>
  <div class="callout"><strong>${esc(info.label || selectedKey)}</strong><p>${esc(info.desc || '')}</p><p class="chart-note">${esc(info.source || '')} · ${esc(info.unit || '')}</p></div>
  <p class="note">${esc(D.DATA_NOTE)}</p>`;
};

ROUTES.tentang = () => `${pageHead('Tentang', 'Tentang NusaStat', 'Portal statistik nasional dengan data terbuka, metodologi yang jelas, dan sumber yang dapat ditelusuri.')}
  <div class="about-grid">
    <section class="callout">
      <strong>Metodologi</strong>
      <p>NusaStat menghimpun indikator makro, kependudukan, dan sosial dari publikasi resmi. Setiap seri mengikuti definisi sumber aslinya; perbandingan antarwaktu menggunakan tahun kalender yang konsisten.</p>
      <p class="note">${esc(D.DATA_NOTE)}</p>
    </section>
    <section class="contact-card">
      <div class="eyebrow">Kontak portal</div>
      <h2>NusaStat</h2>
      <div class="contact-lines">
        <span>Jalan Statistik Nusantara No. 17, Jakarta 10110</span>
        <span>Telepon: +62 21 5550 1945</span>
        <span>Email: data@nusastat.example</span>
        <span>Senin–Jumat, 08.00–16.00 WIB</span>
      </div>
      <p class="note">Alamat, telepon, dan email di atas adalah identitas fiktif portal NusaStat.</p>
    </section>
  </div>
  <section class="section">
    <div class="section-head"><h2>Sumber data</h2></div>
    <div class="source-list">
      ${D.SOURCES.map((source) => `<div class="source"><strong>${esc(source.name)}</strong><span>${esc(source.role)}</span><span class="source-period">${esc(source.period)}</span><p>${esc(source.note)}</p></div>`).join('')}
    </div>
  </section>
  <section class="section">
    <div class="section-head"><h2>Kalender rilis</h2></div>
    <div class="calendar">
      ${D.RELEASE_CALENDAR.map((release) => `<div class="calendar-row"><span class="calendar-date">${esc(release.date)}</span><span class="calendar-kind">${esc(release.kind)}</span><span class="calendar-title">${esc(release.title)}</span></div>`).join('')}
    </div>
  </section>`;

const CSV_HEADERS = {
  beranda: ['indikator', 'tahun', 'nilai', 'satuan'],
  penduduk: ['tahun', 'populasi_juta_jiwa'],
  ekonomi: ['tahun', 'pertumbuhan_pdb_persen', 'pdb_nominal_triliun', 'ekspor_miliar_usd', 'impor_miliar_usd', 'pdb_per_kapita', 'bi_rate_persen', 'cadangan_devisa', 'kurs'],
  harga: ['bulan', 'inflasi_yoy_persen', 'inflasi_mtm_persen'],
  'tenaga-kerja': ['tahun', 'tpt_persen', 'tpak_persen', 'bekerja_juta_jiwa'],
  kemiskinan: ['tahun', 'kemiskinan_persen', 'gini', 'garis_miskin', 'p1_persen', 'p2_persen'],
  pendidikan: ['tahun', 'ipm', 'melek_huruf_persen', 'rls_tahun', 'hls_tahun', 'apk_sd_persen', 'apk_smp_persen', 'apk_sma_persen'],
  kesehatan: ['tahun', 'uhh_tahun', 'imr_per_1000', 'stunting_persen'],
  provinsi: ['provinsi', 'slug', 'wilayah', 'ibu_kota', 'populasi_juta', 'kemiskinan_persen', 'ipm', 'luas_km2', 'kepadatan_per_km2'],
  publikasi: ['id', 'judul', 'tanggal', 'kategori', 'jenis', 'katalog', 'halaman', 'abstrak', 'sorotan'],
  jelajah: ['tahun', 'indikator', 'nilai', 'satuan']
};

function csvCell(value) {
  const text = String(value ?? '');
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function csvFile(key, rows, year) {
  const header = CSV_HEADERS[key] || [];
  return {
    filename: `nusastat-${key}-${year}.csv`,
    text: [header, ...rows].map((row) => row.map(csvCell).join(',')).join('\n')
  };
}

export function buildCsv(key, state = {}) {
  const year = yearOf(state);
  if (key === 'beranda') {
    const rows = [];
    D.CORE_INDICATORS.forEach((item) => D.YEARS.forEach((itemYear, index) => rows.push([item.label, itemYear, D.NATIONAL[item.key][index], item.unit])));
    return csvFile(key, rows, year);
  }
  if (key === 'penduduk') return csvFile(key, D.YEARS.map((itemYear) => [itemYear, valueAt('populasi', itemYear)]), year);
  if (key === 'ekonomi') {
    return csvFile(key, D.YEARS.map((itemYear) => [
      itemYear, valueAt('pdbGrowth', itemYear), valueAt('pdbNominal', itemYear), valueAt('ekspor', itemYear), valueAt('impor', itemYear),
      valueAt('pdbPerKapita', itemYear), valueAt('biRate', itemYear), valueAt('cadangan', itemYear), valueAt('kurs', itemYear)
    ]), year);
  }
  if (key === 'harga') return csvFile(key, D.MONTHLY_2024.map((row) => [row.month, row.yoy, row.mtm]), year);
  if (key === 'tenaga-kerja') return csvFile(key, D.YEARS.map((itemYear) => [itemYear, valueAt('tpt', itemYear), valueAt('tpak', itemYear), valueAt('bekerja', itemYear)]), year);
  if (key === 'kemiskinan') return csvFile(key, D.YEARS.map((itemYear) => [itemYear, valueAt('kemiskinan', itemYear), valueAt('gini', itemYear), valueAt('garisMiskin', itemYear), valueAt('p1', itemYear), valueAt('p2', itemYear)]), year);
  if (key === 'pendidikan') return csvFile(key, D.YEARS.map((itemYear) => [
    itemYear, valueAt('ipm', itemYear), valueAt('melek', itemYear), valueAt('rls', itemYear), valueAt('hls', itemYear),
    valueAt('apkSD', itemYear), valueAt('apkSMP', itemYear), valueAt('apkSMA', itemYear)
  ]), year);
  if (key === 'kesehatan') return csvFile(key, D.YEARS.map((itemYear) => [itemYear, valueAt('uhh', itemYear), valueAt('imr', itemYear), valueAt('stunting', itemYear)]), year);
  if (key === 'provinsi') return csvFile(key, D.PROVINCES.map((province) => [
    province.n, province.s, province.r, province.c, province.p, province.pov, province.ipm, province.area, province.p * 1e6 / province.area
  ]), year);
  if (key === 'publikasi') return csvFile(key, D.PUBLICATIONS.map((publication) => [
    publication.id, publication.title, publication.date, publication.category, publication.type, publication.catalog, publication.pages, publication.ab, publication.hl
  ]), year);
  if (key === 'jelajah') {
    const selectedKey = D.INDICATORS.some((item) => item.key === state.indicator) ? state.indicator : 'pdbGrowth';
    const info = indicator(selectedKey);
    const from = D.YEARS.includes(Number(state.from)) ? Number(state.from) : D.YEARS[0];
    const to = D.YEARS.includes(Number(state.to)) ? Number(state.to) : D.YEARS[D.YEARS.length - 1];
    const rows = D.YEARS.filter((itemYear) => itemYear >= Math.min(from, to) && itemYear <= Math.max(from, to))
      .map((itemYear) => [itemYear, info.label || selectedKey, valueAt(selectedKey, itemYear), info.unit || '']);
    return csvFile(key, rows, year);
  }
  return csvFile(key, [], year);
}

export function searchSections(q) {
  const query = String(q || '').trim().toLowerCase();
  if (!query) return [];
  return D.SECTIONS.filter((section) => [section.title, section.desc, section.kw].some((value) => String(value || '').toLowerCase().includes(query))).slice(0, 8);
}

export function provinceDetail(slug) {
  const province = D.PROVINCES.find((item) => item.s === slug);
  if (!province) return '<p class="empty">Provinsi tidak ditemukan.</p>';
  const nationalPopulation = D.NATIONAL.populasi[D.NATIONAL.populasi.length - 1];
  const share = nationalPopulation ? province.p / nationalPopulation * 100 : 0;
  const density = province.area ? province.p * 1e6 / province.area : 0;
  return `<aside class="detail-panel" aria-label="Detail ${esc(province.n)}">
    <button type="button" class="detail-close" data-close aria-label="Tutup detail">×</button>
    <div class="eyebrow">${esc(province.r)}</div>
    <h2>${esc(province.n)}</h2>
    <p class="detail-sub">Ibu kota ${esc(province.c)}</p>
    <div class="detail-stats">
      <div class="detail-stat"><span>Populasi</span><strong class="num">${fmt(province.p, 1)} juta</strong></div>
      <div class="detail-stat"><span>Pangsa nasional</span><strong class="num">${fmt(share, 1)}%</strong></div>
      <div class="detail-stat"><span>Kemiskinan</span><strong class="num">${fmt(province.pov, 1)}%</strong></div>
      <div class="detail-stat"><span>IPM</span><strong class="num">${fmt(province.ipm, 1)}</strong></div>
      <div class="detail-stat"><span>Luas wilayah</span><strong class="num">${fmt(province.area, 0)} km²</strong></div>
      <div class="detail-stat"><span>Kepadatan</span><strong class="num">${fmt(density, 1)} /km²</strong></div>
    </div>
  </aside>`;
}
