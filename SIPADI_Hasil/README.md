# SIPADI — Sistem Pakar Diagnosa Penyakit Tanaman Padi

Sistem pakar berbasis web untuk mendiagnosis penyakit tanaman padi dari gejala yang
tampak. Dibangun dengan **HTML, CSS, dan JavaScript murni** (tanpa framework, tanpa
build tool, tanpa database) sehingga mudah dijalankan dan didemokan.

**Metode:** Forward Chaining + Certainty Factor (CF).

---

## Cara Menjalankan

1. Buka folder proyek ini.
2. Klik dua kali `SIPADI.html` untuk versi **satu file mandiri** (CSS, JavaScript,
   dan seluruh gambar sudah tertanam di dalamnya), atau buka `index.html` untuk
   versi terpisah.
3. Centang gejala pada panel kiri — hasil diagnosa muncul otomatis di panel kanan.

Tidak perlu instalasi apa pun dan tetap berfungsi offline.

> Opsional, jika ingin lewat server lokal:
> `python -m http.server 8000` lalu buka `http://localhost:8000`.

---

## Fitur

- **25 gejala** dan **8 penyakit** padi dengan **27 aturan**.
- **Contoh gambar realistis untuk setiap gejala** — klik gambar kecil untuk
  memperbesar (lightbox). Seluruh 25 gejala sudah memiliki gambar sendiri dan
  ditampilkan lokal sehingga tetap tampil offline.
- Diagnosa otomatis secara *real-time* saat gejala dicentang.
- Perhitungan **Certainty Factor** gabungan dengan rumus MYCIN.
- Menampilkan persentase keyakinan, kategori keyakinan (tinggi/cukup/rendah),
  dan kemungkinan penyakit lain.
- Penjelasan **penyebab, solusi pengendalian, dan pencegahan** tiap penyakit.
- **Proses inferensi** dapat dilihat (rule mana yang aktif dan bagaimana CF dihitung).
- Tab **Basis Pengetahuan** berisi tabel gejala, penyakit, dan aturan (cocok untuk
  lampiran skripsi/laporan).
- Tab **Metode** menjelaskan forward chaining dan certainty factor beserta contoh hitung.
- Tampilan responsif (desktop & HP) dan bisa **dicetak** menjadi laporan.

---

## Struktur Folder

```
Default Project/
├── SIPADI.html       # Versi satu file: CSS + JS + 25 gambar tertanam
├── index.html        # Halaman utama (3 tab: Diagnosa, Basis Pengetahuan, Metode)
├── css/
│   └── style.css     # Seluruh tampilan
├── js/
│   ├── data.js       # Basis pengetahuan: gejala, penyakit, aturan, nilai CF pakar
│   ├── engine.js     # Mesin inferensi: forward chaining + gabung CF
│   └── app.js        # Logika antarmuka (render, event, tab, hasil, lightbox)
├── assets/
│   └── gejala/       # G01_photo.jpg … G25_photo.jpg (25 gambar, satu per gejala)
└── README.md
```

---

## Basis Pengetahuan

### Penyakit

| Kode | Penyakit | Nama Ilmiah |
|------|----------|-------------|
| P01 | Blas (Blast) | *Pyricularia oryzae* |
| P02 | Hawar Daun Bakteri (HDB) | *Xanthomonas oryzae* pv. *oryzae* |
| P03 | Tungro | Rice Tungro Virus (wereng hijau) |
| P04 | Hawar Batang (Sheath Blight) | *Rhizoctonia solani* |
| P05 | Busuk Pelepah (Sheath Rot) | *Sarocladium oryzae* |
| P06 | Bercak Coklat (Brown Spot) | *Bipolaris oryzae* |
| P07 | Kerdil Hampa / Kerdil Rumput | Rice Ragged/grassy stunt virus (wereng coklat) |
| P08 | Hawar Daun Bergerigi | *Xanthomonas oryzae* pv. *oryzicola* |

### Aturan

Aturan ditulis dalam bentuk **JIKA gejala MAKA penyakit** dengan bobot CF pakar
(0–1). Contoh:

```
R01  JIKA G01 (bercak belah ketupat)          MAKA P01 (Blas)  CF = 0.90
R05  JIKA G05 (daun menguning dari ujung)     MAKA P02 (HDB)   CF = 0.90
...
```

Seluruh aturan dibentuk otomatis dari objek `PENYAKIT` di `js/data.js`, sehingga
tidak ada data ganda.

### Menambah / Mengubah Data

- **Gejala baru:** tambahkan di `GEJALA` dan masukkan kodenya ke `GRUP_GEJALA`.
- **Penyakit baru:** tambahkan objek baru di `PENYAKIT` beserta `aturan` (gejala → CF).
- **Mengubah bobot CF:** cukup ubah angka pada `aturan` penyakit terkait.

Setelah data diubah, tabel basis aturan dan hasil diagnosa menyesuaikan otomatis.

---

## Gambar Gejala

Setiap gejala memiliki gambar contoh di `assets/gejala/` dan ditampilkan sebagai
thumbnail pada daftar gejala. Klik thumbnail untuk membuka tampilan besar
(lightbox). Klik di area gelap, tombol ×, atau tekan `Esc` untuk menutup.

Seluruh 25 gambar gejala lengkap dan berasal dari potongan file panduan grid 5×5.
Header atas sekitar 8,8% dan label teks bawah tiap cell sudah dibuang. File
disimpan sebagai `G01_photo.jpg` … `G25_photo.jpg` di `assets/gejala/`. Keterangan
sumber dan ukuran tiap potongan ada di `assets/gejala/SUMBER_GAMBAR.md`.

Jika ingin mengganti gambar:

1. Timpa file dengan nama `Gnn_photo.jpg` (`G01_photo.jpg` … `G25_photo.jpg`) di
   `assets/gejala/`. Format lain juga boleh, tetapi sesuaikan path-nya.
2. Jika nama berkas berubah, ubah nilai pada objek `FOTO_GEJALA` di `js/data.js`.

---

## Metode Perhitungan

### Forward Chaining

1. Fakta awal = gejala yang dipilih pengguna.
2. Sistem mencocokkan fakta dengan aturan JIKA–MAKA.
3. Aturan yang cocok menghasilkan indikasi penyakit.
4. Seluruh CF yang mendukung penyakit yang sama digabungkan.
5. Penyakit dengan CF tertinggi menjadi diagnosa teratas.

### Certainty Factor

Jika beberapa gejala mendukung penyakit yang sama:

```
CFgabungan = CFlama + CFbaru × (1 − CFlama)
```

Contoh: G01 (0,9) lalu G02 (0,8):

```
CF1 = 0 + 0,9 × (1 − 0)   = 0,90
CF2 = 0,9 + 0,8 × (1 − 0,9) = 0,98  → keyakinan 98%
```

| Rentang CF | Persentase | Keterangan |
|------------|------------|------------|
| 0,80–1,00 | 80%–100% | Tinggi |
| 0,60–0,79 | 60%–79% | Cukup |
| 0,40–0,59 | 40%–59% | Rendah |
| 0,00–0,39 | 0%–39% | Sangat Rendah |

---

## Catatan

- Nilai CF pakar pada proyek ini bersifat contoh dan dapat disesuaikan dengan hasil
  wawancara pakar/penyuluh pertanian.
- Hasil diagnosa adalah **saran berbasis aturan**, bukan pengganti pemeriksaan
  laboratorium atau konsultasi dengan penyuluh pertanian.
