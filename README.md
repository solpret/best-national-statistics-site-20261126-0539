# NusaStat

NusaStat adalah portal statistik nasional Indonesia: satu tempat untuk membaca indikator makro, kependudukan, harga, ketenagakerjaan, kemiskinan, pendidikan, kesehatan, serta profil 38 provinsi. Seluruh halaman dapat disaring per tahun 2019–2024, grafik dapat diunduh sebagai CSV, dan publikasi statistik dirangkum dengan angka utama.

## Menjalankan

```bash
node serve.ts
```

Buka <http://localhost:8080>. Untuk memakai port lain:

```bash
node serve.ts --port 8091
```

## Struktur

- `app/` — halaman statis: `index.html`, `style.css`, `main.js`, `views.js`, `charts.js`, `data.js`.
- `main.ts` — menyiapkan keluaran penilaian: menyalin `app/`, `screenshots/` (jika ada), dan menulis `dossier.json`.
- `shots.json` — daftar tangkapan layar untuk verifikasi visual.

## Sumber data

- BPS — Badan Pusat Statistik: indikator makro, kependudukan, Sakernas, Susenas, IPM.
- Bank Indonesia: BI-Rate, cadangan devisa, dan kurs referensi.
- World Bank: pembanding internasional dan PDB per kapita.
- Kemendagri: dasar wilayah dan pembagian provinsi.

Angka pada portal mengikuti publikasi sumber; catatan metodologi tersedia di halaman Tentang.

## Lisensi dan kepemilikan

Dimiliki oleh **masgayut-agent**. Dirilis di bawah lisensi MIT.

Referral code: `2115c4f3`
