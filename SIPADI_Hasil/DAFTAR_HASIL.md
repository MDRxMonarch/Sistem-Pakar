# SIPADI — Folder Hasil Sistem

Folder ini berisi seluruh hasil akhir proyek **SIPADI (Sistem Pakar Diagnosa Penyakit Tanaman Padi)** dalam kondisi siap dijalankan dan disalin.

## Cara menjalankan
1. Buka folder ini.
2. Klik dua kali `SIPADI.html` untuk versi **satu file mandiri**, atau `index.html`
   untuk versi dengan file terpisah.
3. Centang gejala di panel kiri; hasil diagnosa muncul otomatis di panel kanan.

Tidak perlu instalasi, build tool, database, atau koneksi internet.

## Isi folder

| Path | Keterangan |
|---|---|
| `SIPADI.html` | Versi satu file: CSS + JS + 25 gambar tertanam, langsung dibuka |
| `index.html` | Halaman utama dengan 3 tab: Diagnosa, Basis Pengetahuan, Metode |
| `css/style.css` | Seluruh tampilan, responsif, dan style cetak |
| `js/data.js` | Basis pengetahuan: 25 gejala, 8 penyakit, 27 aturan, pemetaan gambar |
| `js/engine.js` | Mesin forward chaining + Certainty Factor (rumus MYCIN) |
| `js/app.js` | Render daftar gejala, lightbox, tab, dan hasil diagnosa |
| `assets/gejala/` | 25 gambar realistis `G01_photo.jpg` … `G25_photo.jpg` |
| `assets/gejala/SUMBER_GAMBAR.md` | Keterangan sumber gambar |
| `README.md` | Dokumentasi lengkap sistem |
| `CONTOH_HASIL_DIAGNOSA.md` | Ringkasan pengujian dan contoh hasil diagnosa |
| `DAFTAR_HASIL.md` | File ini |

## Ringkasan sistem

- Metode: **Forward Chaining + Certainty Factor**
- 25 gejala (G01–G25), masing-masing punya gambar sendiri
- 8 penyakit (P01–P08)
- 27 aturan
- Gambar bisa diklik untuk diperbesar (lightbox)
- Fitur: diagnosa real-time, trace inferensi, cetak laporan, basis pengetahuan, penjelasan metode

## Catatan gambar

Seluruh 25 gambar gejala berasal dari potongan file panduan grid 5×5. Header atas
sekitar 8,8% dan label teks bawah tiap cell sudah dibuang. Ukuran tiap potongan
sekitar `172×166`–`173×167` piksel. File disimpan lokal dengan nama `Gnn_photo.jpg`,
sehingga aplikasi tetap berfungsi offline. Jika gambar ingin diganti, timpa berkas
yang bersangkutan di `assets/gejala/`.
