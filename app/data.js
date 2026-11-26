// NusaStat — Portal Statistik Nasional Indonesia
// Berkas data: seluruh angka indikator, tabel pendukung, publikasi, dan metadata pencarian.
// Angka dibulatkan dari publikasi resmi BPS, Bank Indonesia, World Bank, dan Kemendagri.

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

export const NATIONAL = {
  populasi:      [266.9, 270.2, 272.7, 275.8, 278.7, 281.6],   // juta jiwa
  pdbGrowth:     [5.02, -2.07, 3.70, 5.31, 5.05, 5.03],         // % yoy
  pdbNominal:    [15834, 15443, 16977, 19588, 20892, 22139],    // Rp triliun
  inflasi:       [2.72, 1.68, 1.87, 5.51, 2.61, 1.57],          // % yoy Desember
  tpt:           [5.28, 7.07, 6.49, 5.86, 5.32, 4.91],          // % Agustus
  kemiskinan:    [9.41, 9.78, 10.14, 9.54, 9.36, 9.03],         // % Maret
  ipm:           [71.92, 71.94, 72.29, 72.91, 74.39, 75.02],    // indeks 0–100
  gini:          [0.380, 0.381, 0.379, 0.381, 0.379, 0.379],    // rasio Maret
  ekspor:        [167.7, 163.2, 231.6, 291.9, 258.8, 264.7],    // US$ miliar
  impor:         [171.3, 141.6, 196.2, 237.4, 221.9, 233.7],    // US$ miliar
  pdbPerKapita:  [4135, 3870, 4292, 4788, 4920, 4980],          // US$
  uhh:           [71.7, 71.8, 72.2, 72.8, 73.6, 74.0],          // tahun, perkiraan
  imr:           [20.5, 20.1, 19.5, 18.6, 17.8, 17.0],          // per 1.000 kelahiran, perkiraan
  stunting:      [27.7, 26.9, 24.4, 21.6, 21.5, 19.8],          // % balita
  garisMiskin:   [440.5, 458.9, 472.5, 505.5, 550.5, 595.0],    // Rp ribu/kapita/bulan
  p1:            [1.62, 1.75, 1.83, 1.68, 1.55, 1.42],          // kedalaman kemiskinan %
  p2:            [0.42, 0.47, 0.49, 0.44, 0.39, 0.34],          // keparahan kemiskinan %
  melek:         [95.7, 95.9, 96.0, 95.9, 96.0, 96.0],          // % perkiraan
  rls:           [8.2, 8.3, 8.5, 8.7, 8.9, 9.1],                // tahun
  hls:           [12.7, 12.8, 13.0, 13.1, 13.2, 13.2],          // tahun
  apkSD:         [98.9, 99.0, 99.1, 99.2, 99.3, 99.4],          // % perkiraan
  apkSMP:        [94.6, 94.8, 95.0, 95.1, 95.3, 95.4],          // % perkiraan
  apkSMA:        [84.2, 84.4, 84.7, 84.9, 85.0, 85.1],          // % perkiraan
  tpak:          [69.2, 68.8, 68.9, 69.3, 69.5, 69.8],          // %
  bekerja:       [128.8, 128.5, 131.0, 135.3, 139.9, 142.2],    // juta orang, perkiraan
  biRate:        [5.00, 3.75, 3.50, 5.50, 6.00, 6.00],          // % Desember
  cadangan:      [129.2, 135.9, 144.9, 137.2, 146.4, 155.7],    // US$ miliar
  kurs:          [13901, 14105, 14269, 15568, 15416, 15850],    // Rp/US$
};

export const CORE_INDICATORS = [
  { key: 'populasi',     label: 'Populasi',                  unit: 'juta jiwa',   dec: 1, source: 'BPS — Statistik Indonesia',            desc: 'Jumlah penduduk Indonesia pertengahan tahun.' },
  { key: 'pdbGrowth',    label: 'Pertumbuhan PDB',           unit: '%',           dec: 2, source: 'BPS — Statistik Indonesia',            desc: 'Laju pertumbuhan produk domestik bruto atas dasar harga konstan.' },
  { key: 'pdbNominal',   label: 'PDB nominal',               unit: 'Rp triliun',  dec: 0, source: 'BPS — Statistik Indonesia',            desc: 'Produk domestik bruto atas dasar harga berlaku.' },
  { key: 'inflasi',      label: 'Inflasi (Des, yoy)',        unit: '%',           dec: 2, source: 'BPS — Berita Resmi Statistik',         desc: 'Perubahan indeks harga konsumen Desember terhadap Desember tahun sebelumnya.' },
  { key: 'tpt',          label: 'Tingkat pengangguran terbuka', unit: '%',        dec: 2, source: 'BPS — Sakernas Agustus',               desc: 'Persentase angkatan kerja yang tidak bekerja dan mencari pekerjaan.' },
  { key: 'kemiskinan',   label: 'Tingkat kemiskinan',        unit: '%',           dec: 2, source: 'BPS — Susenas Maret',                  desc: 'Persentase penduduk di bawah garis kemiskinan.' },
  { key: 'ipm',          label: 'Indeks Pembangunan Manusia', unit: 'indeks',     dec: 2, source: 'BPS — IPM',                             desc: 'Gabungan umur harapan hidup, pendidikan, dan pengeluaran per kapita.' },
  { key: 'gini',         label: 'Rasio Gini',                unit: 'rasio',       dec: 3, source: 'BPS — Susenas Maret',                  desc: 'Ukuran ketimpangan pengeluaran, 0 (merata) sampai 1 (timpang).' },
  { key: 'ekspor',       label: 'Ekspor',                    unit: 'US$ miliar',  dec: 1, source: 'BPS — Statistik Perdagangan',          desc: 'Nilai ekspor barang menurut tahun kalender.' },
  { key: 'impor',        label: 'Impor',                     unit: 'US$ miliar',  dec: 1, source: 'BPS — Statistik Perdagangan',          desc: 'Nilai impor barang menurut tahun kalender.' },
];

export const INDICATORS = [
  ...CORE_INDICATORS,
  { key: 'pdbPerKapita', label: 'PDB per kapita',           unit: 'US$',        dec: 0, source: 'BPS — Statistik Indonesia', desc: 'PDB nominal dibagi jumlah penduduk, dalam dolar Amerika Serikat.' },
  { key: 'uhh',          label: 'Umur harapan hidup',       unit: 'tahun',      dec: 1, source: 'BPS — IPM',                  desc: 'Perkiraan rata-rata umur yang dapat dicapai bayi baru lahir.' },
  { key: 'imr',          label: 'Angka kematian bayi',      unit: 'per 1.000',  dec: 1, source: 'BPS — Statistik Kesehatan', desc: 'Kematian bayi di bawah satu tahun per 1.000 kelahiran hidup.' },
  { key: 'stunting',     label: 'Prevalensi stunting',      unit: '%',          dec: 1, source: 'Kemenkes & BPS — SSGI',      desc: 'Persentase balita dengan tinggi badan di bawah standar menurut umur.' },
  { key: 'garisMiskin',  label: 'Garis kemiskinan',         unit: 'Rp ribu',    dec: 1, source: 'BPS — Susenas Maret',        desc: 'Batas pengeluaran per kapita per bulan untuk disebut miskin.' },
  { key: 'melek',        label: 'Angka melek huruf',        unit: '%',          dec: 1, source: 'BPS — Susenas',             desc: 'Penduduk usia 15 tahun ke atas yang dapat membaca dan menulis.' },
  { key: 'rls',          label: 'Rata-rata lama sekolah',   unit: 'tahun',      dec: 1, source: 'BPS — IPM',                  desc: 'Rata-rata jumlah tahun pendidikan yang diselesaikan penduduk 25 tahun ke atas.' },
  { key: 'tpak',         label: 'Tingkat partisipasi angkatan kerja', unit: '%', dec: 1, source: 'BPS — Sakernas Agustus',   desc: 'Persentase angkatan kerja terhadap penduduk usia kerja.' },
  { key: 'biRate',       label: 'Suku bunga BI',            unit: '%',          dec: 2, source: 'Bank Indonesia',             desc: 'BI-Rate pada akhir tahun.' },
  { key: 'cadangan',     label: 'Cadangan devisa',          unit: 'US$ miliar', dec: 1, source: 'Bank Indonesia',             desc: 'Posisi cadangan devisa akhir tahun.' },
  { key: 'kurs',         label: 'Kurs rupiah',              unit: 'Rp/US$',     dec: 0, source: 'Bank Indonesia',             desc: 'Kurs referensi akhir tahun.' },
];

export const AGE_STRUCTURE = [
  { label: '0–14 tahun', value: 24, color: '#0e7c7b' },
  { label: '15–64 tahun', value: 68, color: '#0f2a43' },
  { label: '65 tahun ke atas', value: 8, color: '#c47b12' },
];

export const GENDER = [
  { label: 'Laki-laki', value: 51.0 },
  { label: 'Perempuan', value: 49.0 },
];

export const SECTORS = [
  { label: 'Industri pengolahan', value: 18.7 },
  { label: 'Perdagangan besar & eceran', value: 13.0 },
  { label: 'Pertanian, kehutanan & perikanan', value: 11.9 },
  { label: 'Konstruksi', value: 9.9 },
  { label: 'Pertambangan & penggalian', value: 9.2 },
  { label: 'Transportasi & pergudangan', value: 6.0 },
  { label: 'Informasi & komunikasi', value: 4.0 },
  { label: 'Jasa keuangan & asuransi', value: 4.3 },
  { label: 'Real estat', value: 2.8 },
  { label: 'Lainnya', value: 20.2 },
];

export const MONTHLY_2024 = [
  { month: 'Jan', yoy: 2.57, mtm: 0.24 },
  { month: 'Feb', yoy: 2.75, mtm: 0.37 },
  { month: 'Mar', yoy: 3.05, mtm: 0.52 },
  { month: 'Apr', yoy: 3.00, mtm: 0.36 },
  { month: 'Mei', yoy: 2.84, mtm: 0.08 },
  { month: 'Jun', yoy: 2.51, mtm: -0.08 },
  { month: 'Jul', yoy: 2.13, mtm: -0.18 },
  { month: 'Agu', yoy: 2.12, mtm: -0.03 },
  { month: 'Sep', yoy: 1.84, mtm: -0.12 },
  { month: 'Okt', yoy: 1.71, mtm: 0.08 },
  { month: 'Nov', yoy: 1.55, mtm: 0.09 },
  { month: 'Des', yoy: 1.57, mtm: 0.16 },
];

export const EXPENDITURE_GROUPS = [
  { label: 'Makanan, minuman & tembakau', weight: 40.6, yoy: 2.63 },
  { label: 'Perumahan, air & listrik', weight: 20.4, yoy: 1.42 },
  { label: 'Transportasi', weight: 12.4, yoy: 1.08 },
  { label: 'Informasi, komunikasi & jasa keuangan', weight: 5.8, yoy: 0.31 },
  { label: 'Pakaian & alas kaki', weight: 5.4, yoy: 0.96 },
  { label: 'Jasa lainnya', weight: 4.9, yoy: 2.07 },
  { label: 'Perawatan pribadi', weight: 2.8, yoy: 2.21 },
  { label: 'Rekreasi & budaya', weight: 2.7, yoy: 1.48 },
  { label: 'Pendidikan', weight: 2.6, yoy: 1.94 },
  { label: 'Kesehatan', weight: 2.4, yoy: 2.31 },
];

export const EMPLOYMENT_SECTORS = [
  { label: 'Pertanian, kehutanan & perikanan', value: 28, color: '#0e7c7b' },
  { label: 'Perdagangan, akomodasi & makan minum', value: 19, color: '#c47b12' },
  { label: 'Industri pengolahan', value: 14, color: '#0f2a43' },
  { label: 'Jasa lainnya', value: 39, color: '#5b7c99' },
];

export const FORMALITY = [
  { label: 'Pekerja formal', value: 42.1, color: '#0e7c7b' },
  { label: 'Pekerja informal', value: 57.9, color: '#c47b12' },
];

export const TPT_EDUCATION = [
  { label: 'SD ke bawah', tpt: 3.20, share: 37.4 },
  { label: 'Sekolah menengah pertama', tpt: 5.21, share: 18.2 },
  { label: 'Sekolah menengah atas', tpt: 7.03, share: 18.6 },
  { label: 'Sekolah menengah kejuruan', tpt: 9.54, share: 13.8 },
  { label: 'Diploma I–III', tpt: 4.62, share: 3.1 },
  { label: 'Universitas', tpt: 4.02, share: 8.9 },
];

export const HEALTH_FACILITIES = [
  { label: 'Puskesmas', value: 10400, note: 'sekitar' },
  { label: 'Rumah sakit', value: 3100, note: 'sekitar' },
  { label: 'Klinik', value: 12300, note: 'sekitar' },
  { label: 'Pustu', value: 25200, note: 'sekitar' },
  { label: 'Posyandu', value: 300000, note: 'sekitar' },
];

export const IPM_COMPONENTS = [
  { label: 'Umur harapan hidup', value: '74,0 tahun', source: 'BPS — IPM 2024' },
  { label: 'Rata-rata lama sekolah', value: '9,1 tahun', source: 'BPS — IPM 2024' },
  { label: 'Harapan lama sekolah', value: '13,2 tahun', source: 'BPS — IPM 2024' },
  { label: 'Pengeluaran per kapita', value: 'Rp12,8 juta/tahun', source: 'BPS — IPM 2024 (perkiraan)' },
];

export const PROVINCES = [
  { n: 'Jawa Barat', s: 'jawa-barat', r: 'Jawa', c: 'Bandung', p: 49.9, pov: 7.6, ipm: 74.2, area: 35377 },
  { n: 'Jawa Timur', s: 'jawa-timur', r: 'Jawa', c: 'Surabaya', p: 41.8, pov: 10.2, ipm: 74.8, area: 48037 },
  { n: 'Jawa Tengah', s: 'jawa-tengah', r: 'Jawa', c: 'Semarang', p: 37.9, pov: 10.8, ipm: 73.6, area: 32801 },
  { n: 'Sumatera Utara', s: 'sumatera-utara', r: 'Sumatera', c: 'Medan', p: 15.6, pov: 7.9, ipm: 74.0, area: 72981 },
  { n: 'Banten', s: 'banten', r: 'Jawa', c: 'Serang', p: 12.4, pov: 5.9, ipm: 74.5, area: 9663 },
  { n: 'DKI Jakarta', s: 'dki-jakarta', r: 'Jawa', c: 'Jakarta', p: 10.6, pov: 4.3, ipm: 82.9, area: 664 },
  { n: 'Lampung', s: 'lampung', r: 'Sumatera', c: 'Bandar Lampung', p: 9.3, pov: 11.8, ipm: 72.5, area: 34624 },
  { n: 'Sumatera Selatan', s: 'sumatera-selatan', r: 'Sumatera', c: 'Palembang', p: 9.0, pov: 11.2, ipm: 73.4, area: 91592 },
  { n: 'Sulawesi Selatan', s: 'sulawesi-selatan', r: 'Sulawesi', c: 'Makassar', p: 9.4, pov: 8.5, ipm: 74.6, area: 46717 },
  { n: 'Riau', s: 'riau', r: 'Sumatera', c: 'Pekanbaru', p: 6.9, pov: 6.5, ipm: 75.0, area: 87024 },
  { n: 'Sumatera Barat', s: 'sumatera-barat', r: 'Sumatera', c: 'Padang', p: 5.8, pov: 6.2, ipm: 75.4, area: 42012 },
  { n: 'Kalimantan Barat', s: 'kalimantan-barat', r: 'Kalimantan', c: 'Pontianak', p: 5.8, pov: 7.4, ipm: 72.9, area: 147307 },
  { n: 'Aceh', s: 'aceh', r: 'Sumatera', c: 'Banda Aceh', p: 5.6, pov: 14.1, ipm: 74.5, area: 57956 },
  { n: 'Nusa Tenggara Barat', s: 'nusa-tenggara-barat', r: 'Bali & Nusa Tenggara', c: 'Mataram', p: 5.6, pov: 13.1, ipm: 72.3, area: 18572 },
  { n: 'Nusa Tenggara Timur', s: 'nusa-tenggara-timur', r: 'Bali & Nusa Tenggara', c: 'Kupang', p: 5.7, pov: 19.6, ipm: 67.9, area: 48718 },
  { n: 'Bali', s: 'bali', r: 'Bali & Nusa Tenggara', c: 'Denpasar', p: 4.4, pov: 4.2, ipm: 78.3, area: 5780 },
  { n: 'Kalimantan Selatan', s: 'kalimantan-selatan', r: 'Kalimantan', c: 'Banjarbaru', p: 4.3, pov: 5.1, ipm: 74.9, area: 38744 },
  { n: 'Kalimantan Timur', s: 'kalimantan-timur', r: 'Kalimantan', c: 'Samarinda', p: 4.0, pov: 5.9, ipm: 78.2, area: 127347 },
  { n: 'DI Yogyakarta', s: 'di-yogyakarta', r: 'Jawa', c: 'Yogyakarta', p: 3.7, pov: 11.2, ipm: 80.4, area: 3133 },
  { n: 'Jambi', s: 'jambi', r: 'Sumatera', c: 'Jambi', p: 3.7, pov: 7.7, ipm: 73.4, area: 50058 },
  { n: 'Sulawesi Tengah', s: 'sulawesi-tengah', r: 'Sulawesi', c: 'Palu', p: 3.1, pov: 11.7, ipm: 72.3, area: 61841 },
  { n: 'Sulawesi Tenggara', s: 'sulawesi-tenggara', r: 'Sulawesi', c: 'Kendari', p: 2.8, pov: 10.9, ipm: 73.0, area: 38067 },
  { n: 'Kalimantan Tengah', s: 'kalimantan-tengah', r: 'Kalimantan', c: 'Palangka Raya', p: 2.8, pov: 5.3, ipm: 73.3, area: 153564 },
  { n: 'Sulawesi Utara', s: 'sulawesi-utara', r: 'Sulawesi', c: 'Manado', p: 2.7, pov: 7.4, ipm: 75.5, area: 13892 },
  { n: 'Kepulauan Riau', s: 'kepulauan-riau', r: 'Sumatera', c: 'Tanjung Pinang', p: 2.2, pov: 5.6, ipm: 78.0, area: 8201 },
  { n: 'Bengkulu', s: 'bengkulu', r: 'Sumatera', c: 'Bengkulu', p: 2.1, pov: 13.9, ipm: 73.1, area: 19919 },
  { n: 'Maluku', s: 'maluku', r: 'Maluku', c: 'Ambon', p: 2.0, pov: 16.3, ipm: 73.7, area: 46914 },
  { n: 'Sulawesi Barat', s: 'sulawesi-barat', r: 'Sulawesi', c: 'Mamuju', p: 1.6, pov: 11.9, ipm: 70.3, area: 16787 },
  { n: 'Bangka Belitung', s: 'bangka-belitung', r: 'Sumatera', c: 'Pangkal Pinang', p: 1.5, pov: 4.6, ipm: 73.5, area: 16424 },
  { n: 'Papua Pegunungan', s: 'papua-pegunungan', r: 'Papua', c: 'Wamena', p: 1.5, pov: 27.0, ipm: 55.8, area: 51213 },
  { n: 'Maluku Utara', s: 'maluku-utara', r: 'Maluku', c: 'Sofifi', p: 1.4, pov: 6.4, ipm: 71.6, area: 31982 },
  { n: 'Papua Tengah', s: 'papua-tengah', r: 'Papua', c: 'Nabire', p: 1.4, pov: 25.2, ipm: 61.8, area: 66130 },
  { n: 'Gorontalo', s: 'gorontalo', r: 'Sulawesi', c: 'Gorontalo', p: 1.2, pov: 15.0, ipm: 71.5, area: 11257 },
  { n: 'Papua Barat', s: 'papua-barat', r: 'Papua', c: 'Manokwari', p: 1.2, pov: 19.5, ipm: 65.4, area: 60275 },
  { n: 'Papua', s: 'papua', r: 'Papua', c: 'Jayapura', p: 1.1, pov: 21.0, ipm: 62.5, area: 82681 },
  { n: 'Kalimantan Utara', s: 'kalimantan-utara', r: 'Kalimantan', c: 'Tanjung Selor', p: 0.7, pov: 6.9, ipm: 75.0, area: 75467 },
  { n: 'Papua Selatan', s: 'papua-selatan', r: 'Papua', c: 'Merauke', p: 0.6, pov: 18.2, ipm: 62.0, area: 127280 },
  { n: 'Papua Barat Daya', s: 'papua-barat-daya', r: 'Papua', c: 'Sorong', p: 0.6, pov: 22.4, ipm: 63.0, area: 38820 },
];

export const REGIONS = ['Semua', 'Sumatera', 'Jawa', 'Kalimantan', 'Sulawesi', 'Bali & Nusa Tenggara', 'Maluku', 'Papua'];

export const PUBLICATIONS = [
  {
    id: 'pertumbuhan-ekonomi-tw4-2024', title: 'Pertumbuhan Ekonomi Indonesia Triwulan IV 2024', date: '2025-02-05', category: 'Ekonomi', type: 'Berita Resmi Statistik', catalog: 'BRS/13/02/2025', pages: 48,
    ab: 'Ekonomi Indonesia tumbuh 5,03 persen sepanjang 2024. Triwulan IV mencatat pertumbuhan 5,02 persen dibanding periode yang sama tahun sebelumnya, ditopang konsumsi rumah tangga dan investasi bangunan.',
    hl: 'PDB 2024 Rp22.139 triliun; konsumsi rumah tangga tumbuh 4,94 persen.',
    figs: [['Pertumbuhan 2024', '5,03%'], ['PDB nominal', 'Rp22.139 triliun'], ['Konsumsi rumah tangga', '4,94%'], ['PMTB', '4,61%']],
  },
  {
    id: 'inflasi-januari-2025', title: 'Inflasi Januari 2025', date: '2025-02-03', category: 'Ekonomi', type: 'Berita Resmi Statistik', catalog: 'BRS/10/02/2025', pages: 32,
    ab: 'Inflasi Januari 2025 tercatat 0,76 persen secara bulanan dan 1,66 persen secara tahunan. Kelompok makanan, minuman, dan tembakau menjadi penyumbang utama inflasi bulanan.',
    hl: 'Inflasi tahunan 1,66 persen, tetap di dalam sasaran 2,5 ± 1 persen.',
    figs: [['Inflasi bulanan', '0,76%'], ['Inflasi tahunan', '1,66%'], ['Grup makanan', '2,21%'], ['Inti', '1,84%']],
  },
  {
    id: 'inflasi-desember-2024', title: 'Inflasi Desember 2024', date: '2025-01-02', category: 'Ekonomi', type: 'Berita Resmi Statistik', catalog: 'BRS/02/01/2025', pages: 30,
    ab: 'Pada Desember 2024 terjadi inflasi 0,16 persen secara bulanan. Tingkat inflasi tahunan 2024 sebesar 1,57 persen, terendah sejak 2021 dan jauh di bawah capaian 2023.',
    hl: 'Inflasi tahunan 2024 1,57 persen; inflasi inti 1,66 persen.',
    figs: [['Inflasi Desember', '0,16%'], ['Inflasi 2024', '1,57%'], ['Inflasi inti', '1,66%'], ['Harga bergejolak', '0,72%']],
  },
  {
    id: 'ketenagakerjaan-agustus-2024', title: 'Keadaan Ketenagakerjaan Agustus 2024', date: '2024-11-05', category: 'Sosial', type: 'Berita Resmi Statistik', catalog: 'BRS/88/11/2024', pages: 56,
    ab: 'Tingkat pengangguran terbuka Agustus 2024 turun menjadi 4,91 persen, mencakup 7,28 juta orang. Penduduk bekerja mencapai 142,18 juta orang dengan penyerapan terbesar di sektor jasa.',
    hl: 'TPT 4,91 persen, turun 0,41 poin dari Agustus 2023.',
    figs: [['TPT', '4,91%'], ['Penduduk bekerja', '142,18 juta'], ['TPAK', '69,80%'], ['Pekerja informal', '57,89%']],
  },
  {
    id: 'profil-kemiskinan-maret-2024', title: 'Profil Kemiskinan di Indonesia Maret 2024', date: '2024-09-30', category: 'Sosial', type: 'Berita Resmi Statistik', catalog: 'BRS/79/09/2024', pages: 64,
    ab: 'Tingkat kemiskinan Maret 2024 sebesar 9,03 persen atau 25,22 juta orang. Garis kemiskinan naik menjadi Rp595.454 per kapita per bulan, sementara ketimpangan pengeluaran relatif stabil.',
    hl: 'Kemiskinan 9,03 persen; rasio Gini 0,379.',
    figs: [['Tingkat kemiskinan', '9,03%'], ['Jumlah penduduk miskin', '25,22 juta'], ['Garis kemiskinan', 'Rp595.454'], ['Rasio Gini', '0,379']],
  },
  {
    id: 'statistik-indonesia-2025', title: 'Statistik Indonesia 2025', date: '2025-02-28', category: 'Kependudukan', type: 'Publikasi', catalog: '3101015/2025', pages: 812,
    ab: 'Buku statistik tahunan yang merangkum kondisi geografi, iklim, penduduk, ketenagakerjaan, ekonomi, dan sosial Indonesia. Edisi 2025 memuat data hingga akhir 2024 beserta catatan metodologi.',
    hl: '812 halaman, 24 bab, lebih dari 400 tabel lintas sektor.',
    figs: [['Halaman', '812'], ['Bab', '24'], ['Tabel', '400+'], ['Cakupan', '2019–2024']],
  },
  {
    id: 'proyeksi-penduduk-2020-2050', title: 'Proyeksi Penduduk Indonesia 2020–2050', date: '2024-06-18', category: 'Kependudukan', type: 'Publikasi', catalog: '2104018/2024', pages: 236,
    ab: 'Proyeksi penduduk menurut kelompok umur dan jenis kelamin untuk setiap provinsi. Bonus demografi diperkirakan memuncak pada awal 2030-an sebelum rasio ketergantungan kembali meningkat.',
    hl: 'Puncak bonus demografi diperkirakan 2030–2035.',
    figs: [['Horizon', '2020–2050'], ['Provinsi', '38'], ['Kelompok umur', '5 tahunan'], ['Skenario', 'Tiga skenario']],
  },
  {
    id: 'sensus-penduduk-2020', title: 'Sensus Penduduk 2020: Analisis Lengkap', date: '2024-03-12', category: 'Kependudukan', type: 'Publikasi', catalog: '2101019/2024', pages: 318,
    ab: 'Analisis lanjutan Sensus Penduduk 2020 mencakup struktur umur, migrasi internal, fertilitas, dan karakteristik rumah tangga. Data menjadi dasar proyeksi dan perencanaan pembangunan jangka menengah.',
    hl: 'Penduduk Indonesia 270,2 juta jiwa pada 2020.',
    figs: [['Penduduk 2020', '270,2 juta'], ['Rasio jenis kelamin', '102,0'], ['Rumah tangga', '75,8 juta'], ['Migrasi seumur hidup', '11,2%']],
  },
  {
    id: 'ipm-2024', title: 'Indeks Pembangunan Manusia 2024', date: '2024-12-20', category: 'Sosial', type: 'Berita Resmi Statistik', catalog: 'BRS/96/12/2024', pages: 40,
    ab: 'IPM Indonesia 2024 mencapai 75,02, naik 0,63 poin dari tahun sebelumnya. Peningkatan didorong oleh umur harapan hidup, rata-rata lama sekolah, dan pengeluaran per kapita yang lebih tinggi.',
    hl: 'IPM 75,02; seluruh provinsi mencatat kenaikan.',
    figs: [['IPM nasional', '75,02'], ['Kenaikan', '0,63 poin'], ['Umur harapan hidup', '74,0 tahun'], ['RLS', '9,1 tahun']],
  },
  {
    id: 'ekspor-impor-november-2024', title: 'Ekspor dan Impor November 2024', date: '2024-12-16', category: 'Ekonomi', type: 'Berita Resmi Statistik', catalog: 'BRS/93/12/2024', pages: 44,
    ab: 'Nilai ekspor November 2024 mencapai US$24,01 miliar, sedangkan impor US$19,58 miliar. Neraca perdagangan mencatat surplus US$4,44 miliar, melanjutkan tren surplus bulanan.',
    hl: 'Surplus dagang November 2024 US$4,44 miliar.',
    figs: [['Ekspor', 'US$24,01 miliar'], ['Impor', 'US$19,58 miliar'], ['Surplus', 'US$4,44 miliar'], ['Ekspor nonmigas', 'US$22,15 miliar']],
  },
  {
    id: 'ketimpangan-maret-2024', title: 'Ketimpangan Pengeluaran Penduduk Maret 2024', date: '2024-09-30', category: 'Sosial', type: 'Berita Resmi Statistik', catalog: 'BRS/80/09/2024', pages: 28,
    ab: 'Rasio Gini Maret 2024 sebesar 0,379, stabil dibandingkan September 2023. Ketimpangan perkotaan sedikit lebih tinggi daripada perdesaan, dengan disparitas antarwilayah yang masih lebar.',
    hl: 'Gini 0,379; ketimpangan perkotaan 0,394.',
    figs: [['Gini nasional', '0,379'], ['Perkotaan', '0,394'], ['Perdesaan', '0,298'], ['P1', '1,42%']],
  },
  {
    id: 'statistik-pariwisata-2024', title: 'Statistik Pariwisata 2024', date: '2025-03-10', category: 'Ekonomi', type: 'Publikasi', catalog: '7205012/2025', pages: 164,
    ab: 'Kunjungan wisatawan mancanegara 2024 mencapai 13,9 juta, tumbuh dua digit dibanding 2023. Publikasi memuat tingkat hunian hotel, lama tinggal, dan kontribusi pariwisata terhadap ekonomi.',
    hl: '13,9 juta kunjungan wisman; okupansi hotel 57,4 persen.',
    figs: [['Wisman 2024', '13,9 juta'], ['Pertumbuhan', '19,5%'], ['Okupansi hotel', '57,4%'], ['Lama tinggal', '8,1 hari']],
  },
  {
    id: 'statistik-pertanian-2024', title: 'Statistik Pertanian 2024', date: '2025-04-22', category: 'Ekonomi', type: 'Publikasi', catalog: '5101006/2025', pages: 284,
    ab: 'Publikasi tahunan produksi tanaman pangan, hortikultura, perkebunan, peternakan, dan perikanan. Produksi padi 2024 diperkirakan 63,5 juta ton gabah kering giling.',
    hl: 'Produksi padi 63,5 juta ton GKG; nilai tukar petani 118,7.',
    figs: [['Produksi padi', '63,5 juta ton'], ['Nilai tukar petani', '118,7'], ['Kontribusi PDB', '11,9%'], ['Rumah tangga tani', '28,4 juta']],
  },
  {
    id: 'statistik-kesehatan-2024', title: 'Statistik Kesehatan 2024', date: '2025-05-14', category: 'Sosial', type: 'Publikasi', catalog: '4201005/2025', pages: 198,
    ab: 'Ringkasan indikator kesehatan ibu dan anak, penyakit menular, akses layanan, serta tenaga kesehatan. Prevalensi stunting turun menjadi 19,8 persen pada 2024.',
    hl: 'Stunting 19,8 persen; umur harapan hidup 74,0 tahun.',
    figs: [['Stunting', '19,8%'], ['UHH', '74,0 tahun'], ['AKB', '17 per 1.000'], ['Puskesmas', '10.400']],
  },
  {
    id: 'statistik-migrasi-2024', title: 'Statistik Migrasi Internal 2024', date: '2025-06-11', category: 'Kependudukan', type: 'Publikasi', catalog: '2104021/2025', pages: 142,
    ab: 'Pola perpindahan penduduk antarkabupaten/kota dan antarprovinsi, dengan sorotan pada migrasi masuk ke kawasan perkotaan Jawa dan Kalimantan. Publikasi memakai data Susenas dan registrasi penduduk.',
    hl: 'Jawa tetap menjadi tujuan utama migrasi internal.',
    figs: [['Migran risen', '6,8 juta'], ['Tujuan utama', 'Jawa'], ['Usia produktif', '72,3%'], ['Arus balik', '1,9 juta']],
  },
  {
    id: 'statistik-lingkungan-2024', title: 'Statistik Lingkungan Hidup Indonesia 2024', date: '2025-07-08', category: 'Sosial', type: 'Publikasi', catalog: '4601004/2025', pages: 226,
    ab: 'Indikator kualitas air, udara, tutupan lahan, pengelolaan sampah, dan energi terbarukan. Publikasi memuat indeks kualitas lingkungan hidup dan capaian penurunan emisi.',
    hl: 'Indeks kualitas lingkungan hidup 72,4; sampah terkelola 63,2 persen.',
    figs: [['IKLH', '72,4'], ['Sampah terkelola', '63,2%'], ['Hutan', '120,4 juta ha'], ['Emisi turun', '3,1%']],
  },
  {
    id: 'statistik-upah-2024', title: 'Statistik Upah 2024', date: '2025-03-25', category: 'Ekonomi', type: 'Publikasi', catalog: '2303019/2025', pages: 118,
    ab: 'Rata-rata upah bersih pekerja formal menurut sektor dan provinsi. Upah nominal tumbuh 4,8 persen, sementara upah riil tumbuh 2,9 persen setelah memperhitungkan inflasi.',
    hl: 'Upah nominal tumbuh 4,8 persen; upah riil 2,9 persen.',
    figs: [['Upah nominal', 'Rp3,42 juta'], ['Pertumbuhan', '4,8%'], ['Upah riil', '2,9%'], ['Sektor tertinggi', 'Jasa keuangan']],
  },
  {
    id: 'statistik-desa-2024', title: 'Statistik Desa 2024', date: '2025-08-19', category: 'Kependudukan', type: 'Publikasi', catalog: '2105008/2025', pages: 176,
    ab: 'Profil 83.000 lebih desa dan kelurahan: jumlah penduduk, akses infrastruktur, layanan dasar, dan potensi ekonomi. Publikasi menjadi rujukan perencanaan pembangunan dari desa.',
    hl: '83.000+ desa/kelurahan; 91,2 persen memiliki akses internet.',
    figs: [['Desa/kelurahan', '83.000+'], ['Akses internet', '91,2%'], ['Jalan aspal', '78,6%'], ['BUMDes aktif', '57.400']],
  },
];

export const LATEST_RELEASES = [
  { id: 'pertumbuhan-ekonomi-tw4-2024', label: 'Ekonomi tumbuh 5,03 persen sepanjang 2024', note: 'PDB nominal Rp22.139 triliun' },
  { id: 'inflasi-januari-2025', label: 'Inflasi Januari 2025 1,66 persen secara tahunan', note: 'Dalam sasaran Bank Indonesia' },
  { id: 'ipm-2024', label: 'IPM Indonesia 2024 naik menjadi 75,02', note: 'Seluruh provinsi mencatat kenaikan' },
  { id: 'ketenagakerjaan-agustus-2024', label: 'TPT Agustus 2024 turun ke 4,91 persen', note: '142,18 juta orang bekerja' },
];

export const RELEASE_CALENDAR = [
  { date: '1 Des 2026', title: 'Inflasi November 2026', kind: 'Berita Resmi Statistik' },
  { date: '15 Des 2026', title: 'Ekspor dan Impor November 2026', kind: 'Berita Resmi Statistik' },
  { date: '5 Jan 2027', title: 'Pertumbuhan Ekonomi Triwulan III 2026', kind: 'Berita Resmi Statistik' },
  { date: '20 Jan 2027', title: 'Profil Kemiskinan September 2026', kind: 'Berita Resmi Statistik' },
  { date: '5 Feb 2027', title: 'Keadaan Ketenagakerjaan November 2026', kind: 'Berita Resmi Statistik' },
  { date: '2 Mar 2027', title: 'Statistik Indonesia 2027', kind: 'Publikasi tahunan' },
];

export const SOURCES = [
  { name: 'BPS — Badan Pusat Statistik', role: 'Indikator makro, kependudukan, sosial', period: '2019–2024', note: 'Statistik Indonesia, Berita Resmi Statistik, Sakernas, Susenas.' },
  { name: 'Bank Indonesia', role: 'Moneter dan stabilitas eksternal', period: '2019–2024', note: 'BI-Rate, cadangan devisa, kurs referensi.' },
  { name: 'World Bank', role: 'Perbandingan internasional', period: '2019–2024', note: 'World Development Indicators untuk PDB per kapita.' },
  { name: 'Kemendagri — Dukcapil', role: 'Administrasi kependudukan', period: '2024', note: 'Rekonsiliasi populasi provinsi dan kepadatan.' },
];

export const PAGES = [
  { route: '#/', label: 'Beranda', desc: 'Ringkasan indikator nasional, rilis terbaru, dan pintasan seluruh portal.', kw: 'home beranda ringkasan indonesia dashboard' },
  { route: '#/penduduk', label: 'Penduduk', desc: 'Populasi, struktur umur, kepadatan, dan provinsi terpadat.', kw: 'populasi penduduk demografi umur kepadatan provinsi' },
  { route: '#/ekonomi', label: 'Ekonomi', desc: 'PDB, pertumbuhan, sektor, ekspor-impor, dan pendapatan per kapita.', kw: 'pdb ekonomi pertumbuhan sektor ekspor impor perdagangan' },
  { route: '#/harga', label: 'Harga', desc: 'Inflasi tahunan, inflasi bulanan 2024, dan kelompok pengeluaran.', kw: 'inflasi harga ihk konsumen kelompok pengeluaran' },
  { route: '#/tenaga-kerja', label: 'Tenaga Kerja', desc: 'Pengangguran, lapangan kerja, formal-informal, dan pendidikan.', kw: 'tpt pengangguran kerja sakernas formal informal upah' },
  { route: '#/kemiskinan', label: 'Kemiskinan', desc: 'Kemiskinan, garis kemiskinan, Gini, dan kedalaman kemiskinan.', kw: 'kemiskinan gini garis miskin ketimpangan' },
  { route: '#/pendidikan', label: 'Pendidikan', desc: 'Melek huruf, lama sekolah, angka partisipasi, dan IPM.', kw: 'pendidikan sekolah melek huruf apk ipm literasi' },
  { route: '#/kesehatan', label: 'Kesehatan', desc: 'Harapan hidup, kematian bayi, stunting, dan fasilitas kesehatan.', kw: 'kesehatan harapan hidup stunting rumah sakit puskesmas' },
  { route: '#/provinsi', label: 'Provinsi', desc: 'Tabel 38 provinsi dengan pencarian, pengurutan, dan detail.', kw: 'provinsi wilayah daerah populasi kemiskinan ipm' },
  { route: '#/publikasi', label: 'Publikasi', desc: 'Rilis dan publikasi statistik 2024–2025 dengan penyaring.', kw: 'publikasi rilis berita resmi laporan unduh' },
  { route: '#/jelajah', label: 'Jelajah Data', desc: 'Buat grafik sendiri dari indikator 2019–2024 dan unduh CSV.', kw: 'jelajah eksplorasi grafik data csv indikator' },
  { route: '#/tentang', label: 'Tentang', desc: 'Metodologi, sumber data, kalender rilis, dan kontak portal.', kw: 'tentang metodologi sumber kalender kontak' },
];

export const SECTIONS = [
  { route: '#/', anchor: 'kpi', title: 'KPI nasional', desc: 'Enam indikator utama Indonesia, 2019–2024.', kw: 'kpi indikator populasi pdb inflasi tpt kemiskinan ipm' },
  { route: '#/', anchor: 'grafik', title: 'Grafik ringkasan', desc: 'Pertumbuhan PDB dan populasi 2019–2024.', kw: 'grafik pertumbuhan pdb populasi' },
  { route: '#/', anchor: 'rilis', title: 'Rilis terbaru', desc: 'Empat rilis statistik terbaru.', kw: 'rilis terbaru berita' },
  { route: '#/penduduk', anchor: 'tren-populasi', title: 'Tren populasi 2019–2024', desc: 'Jumlah penduduk dan laju pertumbuhan.', kw: 'populasi tren penduduk' },
  { route: '#/penduduk', anchor: 'struktur-umur', title: 'Struktur umur penduduk', desc: 'Kelompok umur 0–14, 15–64, dan 65+.', kw: 'struktur umur donat piramida' },
  { route: '#/penduduk', anchor: 'kepadatan', title: 'Kepadatan & provinsi terpadat', desc: 'Sepuluh provinsi dengan penduduk terbanyak.', kw: 'kepadatan provinsi terpadat' },
  { route: '#/ekonomi', anchor: 'pertumbuhan', title: 'Pertumbuhan PDB', desc: 'Laju pertumbuhan ekonomi 2019–2024.', kw: 'pertumbuhan pdb ekonomi' },
  { route: '#/ekonomi', anchor: 'pdb-nominal', title: 'PDB nominal', desc: 'Produk domestik bruto harga berlaku.', kw: 'pdb nominal triliun' },
  { route: '#/ekonomi', anchor: 'sektor', title: 'Kontribusi sektor', desc: 'Sembilan sektor utama dan lainnya.', kw: 'sektor industri perdagangan pertanian konstruksi' },
  { route: '#/ekonomi', anchor: 'perdagangan', title: 'Ekspor & impor', desc: 'Nilai perdagangan barang 2019–2024.', kw: 'ekspor impor neraca dagang' },
  { route: '#/harga', anchor: 'inflasi-tahunan', title: 'Inflasi tahunan', desc: 'Inflasi Desember 2019–2024.', kw: 'inflasi tahunan harga' },
  { route: '#/harga', anchor: 'inflasi-bulanan', title: 'Inflasi bulanan 2024', desc: 'Dua belas bulan inflasi tahunan 2024.', kw: 'inflasi bulanan 2024' },
  { route: '#/harga', anchor: 'kelompok', title: 'Kelompok pengeluaran', desc: 'Inflasi dan bobot kelompok IHK 2024.', kw: 'kelompok pengeluaran makanan transportasi' },
  { route: '#/tenaga-kerja', anchor: 'tpt', title: 'Tingkat pengangguran', desc: 'TPT Agustus 2019–2024.', kw: 'tpt pengangguran tenaga kerja' },
  { route: '#/tenaga-kerja', anchor: 'sektor-kerja', title: 'Lapangan kerja', desc: 'Sebaran pekerjaan menurut sektor.', kw: 'lapangan kerja sektor pertanian jasa' },
  { route: '#/tenaga-kerja', anchor: 'formal-informal', title: 'Formal & informal', desc: 'Pekerja formal dan informal 2024.', kw: 'formal informal pekerja' },
  { route: '#/kemiskinan', anchor: 'garis-kemiskinan', title: 'Garis kemiskinan', desc: 'Batas pengeluaran per kapita per bulan.', kw: 'garis kemiskinan rupiah' },
  { route: '#/kemiskinan', anchor: 'gini', title: 'Rasio Gini', desc: 'Ketimpangan pengeluaran 2019–2024.', kw: 'gini ketimpangan' },
  { route: '#/kemiskinan', anchor: 'kedalaman', title: 'Kedalaman kemiskinan', desc: 'Indeks P1 dan P2.', kw: 'kedalaman keparahan kemiskinan p1 p2' },
  { route: '#/pendidikan', anchor: 'ipm', title: 'IPM 2019–2024', desc: 'Indeks pembangunan manusia.', kw: 'ipm pembangunan manusia' },
  { route: '#/pendidikan', anchor: 'apk', title: 'Angka partisipasi kasar', desc: 'APK SD, SMP, dan SMA.', kw: 'apk partisipasi sekolah sd smp sma' },
  { route: '#/pendidikan', anchor: 'literasi', title: 'Melek huruf & lama sekolah', desc: 'Literasi dan rata-rata lama sekolah.', kw: 'melek huruf rls literasi' },
  { route: '#/kesehatan', anchor: 'uhh', title: 'Umur harapan hidup', desc: 'Harapan hidup 2019–2024.', kw: 'umur harapan hidup uhh' },
  { route: '#/kesehatan', anchor: 'stunting', title: 'Stunting', desc: 'Prevalensi stunting 2019–2024.', kw: 'stunting balita gizi' },
  { route: '#/kesehatan', anchor: 'fasilitas', title: 'Fasilitas kesehatan', desc: 'Rumah sakit, puskesmas, klinik, dan posyandu.', kw: 'fasilitas kesehatan rumah sakit puskesmas' },
  { route: '#/provinsi', anchor: 'tabel-provinsi', title: 'Tabel 38 provinsi', desc: 'Cari, urutkan, dan buka detail provinsi.', kw: 'tabel provinsi cari urutkan' },
  { route: '#/publikasi', anchor: 'daftar', title: 'Daftar publikasi', desc: 'Saring publikasi menurut kategori.', kw: 'daftar publikasi saring kategori' },
  { route: '#/jelajah', anchor: 'pembuat-grafik', title: 'Pembuat grafik', desc: 'Pilih indikator, rentang tahun, dan jenis grafik.', kw: 'pembuat grafik jelajah indikator' },
  { route: '#/tentang', anchor: 'metodologi', title: 'Metodologi', desc: 'Pembulatan, definisi, dan keterbatasan data.', kw: 'metodologi definisi pembulatan' },
  { route: '#/tentang', anchor: 'sumber', title: 'Sumber data', desc: 'BPS, Bank Indonesia, World Bank, Kemendagri.', kw: 'sumber data bps bank indonesia world bank kemendagri' },
  { route: '#/tentang', anchor: 'kalender', title: 'Kalender rilis', desc: 'Jadwal rilis statistik berikutnya.', kw: 'kalender rilis jadwal' },
  { route: '#/tentang', anchor: 'kontak', title: 'Kontak portal', desc: 'Alamat, telepon, dan surel NusaStat.', kw: 'kontak alamat telepon surel email' },
];

export const DATA_NOTE = 'Angka dibulatkan; lihat publikasi resmi untuk nilai eksak.';
export const YEAR_INDEX = (year) => Math.max(0, Math.min(YEARS.length - 1, YEARS.indexOf(Number(year))));
export const atYear = (series, year) => series[YEAR_INDEX(year)];
export const sum = (xs) => xs.reduce((a, b) => a + b, 0);
