# Sumber Gambar Gejala

Seluruh 25 gambar gejala berasal dari file panduan berbentuk grid **5 kolom × 5 baris**
yang diberikan pengguna. File sumber berukuran `864×1152` piksel.

Setiap gambar dipotong dengan aturan berikut:

- bagian header atas dilewati sekitar **8,8%** dari tinggi gambar (101 piksel);
- grid dibagi menjadi 25 cell secara berurutan dari kiri ke kanan, atas ke bawah;
- area teks label di bawah foto tiap cell dibuang;
- hasil disimpan sebagai `G01_photo.jpg` … `G25_photo.jpg`.

Ukuran tiap potongan berkisar **`172×166` sampai `173×167` piksel**, mengikuti
ukuran foto asli di dalam panduan. File ditampilkan melalui objek `FOTO_GEJALA`
di `js/data.js`.

Jika diperlukan resolusi `1024×1024` sampai `2048×2048`, gunakan panduan sumber
berukuran lebih besar atau gambar asli per gejala; memperbesar potongan kecil
tidak menambah detail baru. File lama berupa ilustrasi SVG, foto Wikimedia
Commons, dan hasil penajaman sebelumnya sudah diganti.
