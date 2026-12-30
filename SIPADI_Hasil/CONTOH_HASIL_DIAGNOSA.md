# Contoh Hasil Diagnosa SIPADI

Ringkasan pengujian sistem setelah seluruh 25 gambar gejala diganti dengan aset realistis.

## Data dasar

| Item | Jumlah |
|---|---:|
| Gejala | 25 |
| Penyakit | 8 |
| Aturan | 27 |
| Gambar gejala | 25/25 |

## Uji diagnosa

### Kasus 1 — Blas
Gejala dipilih:

- G01: Daun memiliki bercak berbentuk belah ketupat
- G02: Bercak daun berwarna abu-abu dengan tepi coklat

Hasil:

| Peringkat | Penyakit | CF | Keyakinan |
|---:|---|---:|---|
| 1 | Blas (Blast) | 0,98 | 98% — Tinggi |

Perhitungan:

```text
CF1 = 0 + 0,90 × (1 − 0)       = 0,90
CF2 = 0,90 + 0,80 × (1 − 0,90) = 0,98
```

### Kasus 2 — Blas dengan gejala leher malai
Gejala dipilih: G01, G02, G03.

Hasil: **Blas (Blast) — 100%, keyakinan Tinggi.**

### Kasus 3 — Kerdil Hampa / Kerdil Rumput
Gejala dipilih:

- G17: Anakan berlebihan sehingga rumpun sangat lebat
- G18: Seluruh malai hampa atau rusak
- G09: Tanaman kerdil, pertumbuhan terhambat

Hasil: **Kerdil Hampa / Kerdil Rumput — 98%, keyakinan Tinggi.**

## Uji tampilan

- 25/25 thumbnail gambar berhasil dimuat.
- Klik thumbnail membuka lightbox; klik tidak mengubah centang gejala.
- Lightbox bisa ditutup lewat tombol ×, area gelap, atau tombol `Esc`.
- Tidak ada error JavaScript di console browser.
- Tidak ada overflow horizontal pada tampilan desktop.

## Catatan

Nilai CF pada basis pengetahuan bersifat contoh dan dapat disesuaikan dengan pakar/penyuluh. Hasil diagnosa adalah saran berbasis aturan, bukan pengganti pemeriksaan laboratorium.
