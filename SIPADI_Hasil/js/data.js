/* =========================================================
   SIPADI — Basis Pengetahuan Sistem Pakar Penyakit Padi
   Metode : Forward Chaining + Certainty Factor
   ========================================================= */

/* ---------- Data Gejala (Fakta) ---------- */
const GEJALA = {
  G01: "Daun memiliki bercak berbentuk belah ketupat",
  G02: "Bercak daun berwarna abu-abu dengan tepi coklat",
  G03: "Leher malai membusuk dan berwarna coklat kehitaman",
  G04: "Malai patah dan gabah menjadi hampa",
  G05: "Daun menguning mulai dari ujung menjalar ke pangkal",
  G06: "Daun menggulung atau mengering seperti terpelas",
  G07: "Terdapat bercak basah pada helai daun",
  G08: "Bulir padi hampa dan berwarna kehitaman",
  G09: "Tanaman kerdil, pertumbuhan terhambat",
  G10: "Daun berwarna kuning sampai oranye dari ujung ke pangkal",
  G11: "Malai sedikit, pendek, dan gabah hampa",
  G12: "Bercak tidak beraturan pada pelepah daun berwarna abu-abu",
  G13: "Pelepah daun membusuk dan berwarna coklat",
  G14: "Daun bagian bawah mengering lalu mati",
  G15: "Bercak coklat kecil pada daun dan gabah",
  G16: "Bercak dikelilingi halo berwarna kuning",
  G17: "Anakan berlebihan sehingga rumpun sangat lebat",
  G18: "Seluruh malai hampa atau rusak",
  G19: "Bercak garis memanjang sempit pada daun",
  G20: "Daun muda berwarna hijau pucat hingga putih",
  G21: "Gabah bercak coklat dan keriput",
  G22: "Batang lemah sehingga tanaman mudah rebah",
  G23: "Pangkal batang dan akar membusuk kehitaman",
  G24: "Malai tidak keluar sempurna atau keluar sebelum waktunya",
  G25: "Bercak pada pelepah dengan pola belang atau loreng",
};

/* ---------- Foto Contoh per Gejala ---------- */
const FOTO_GEJALA = {
  G01: "assets/gejala/G01_photo.jpg",
  G02: "assets/gejala/G02_photo.jpg",
  G03: "assets/gejala/G03_photo.jpg",
  G04: "assets/gejala/G04_photo.jpg",
  G05: "assets/gejala/G05_photo.jpg",
  G06: "assets/gejala/G06_photo.jpg",
  G07: "assets/gejala/G07_photo.jpg",
  G08: "assets/gejala/G08_photo.jpg",
  G09: "assets/gejala/G09_photo.jpg",
  G10: "assets/gejala/G10_photo.jpg",
  G11: "assets/gejala/G11_photo.jpg",
  G12: "assets/gejala/G12_photo.jpg",
  G13: "assets/gejala/G13_photo.jpg",
  G14: "assets/gejala/G14_photo.jpg",
  G15: "assets/gejala/G15_photo.jpg",
  G16: "assets/gejala/G16_photo.jpg",
  G17: "assets/gejala/G17_photo.jpg",
  G18: "assets/gejala/G18_photo.jpg",
  G19: "assets/gejala/G19_photo.jpg",
  G20: "assets/gejala/G20_photo.jpg",
  G21: "assets/gejala/G21_photo.jpg",
  G22: "assets/gejala/G22_photo.jpg",
  G23: "assets/gejala/G23_photo.jpg",
  G24: "assets/gejala/G24_photo.jpg",
  G25: "assets/gejala/G25_photo.jpg",
};

/* ---------- Pengelompokan Gejala untuk Tampilan ---------- */
const GRUP_GEJALA = [
  {
    judul: "Daun",
    ikon: "🍃",
    gejala: ["G01", "G02", "G05", "G06", "G07", "G10", "G14", "G15", "G16", "G19", "G20"],
  },
  {
    judul: "Malai & Gabah",
    ikon: "🌾",
    gejala: ["G03", "G04", "G08", "G11", "G18", "G21", "G24"],
  },
  {
    judul: "Batang & Pelepah",
    ikon: "🌿",
    gejala: ["G12", "G13", "G22", "G23", "G25"],
  },
  {
    judul: "Pertumbuhan Tanaman",
    ikon: "🌱",
    gejala: ["G09", "G17"],
  },
];

/* ---------- Data Penyakit + Nilai CF Pakar per Gejala ---------- */
const PENYAKIT = {
  P01: {
    kode: "P01",
    nama: "Blas",
    namaLain: "Blast",
    ilmiah: "Pyricularia oryzae",
    penyebab: "Jamur Pyricularia oryzae (Magnaporthe oryzae).",
    deskripsi:
      "Penyakit blas merupakan salah satu penyakit utama padi yang menyerang daun, leher malai, dan bulir. Serangan pada leher malai (neck blast) paling merusak karena dapat menyebabkan malai patah dan gabah hampa sehingga kehilangan hasil bisa mencapai 50% lebih.",
    solusi: [
      "Gunakan varietas tahan blas seperti Inpari 13, Inpari 32, atau varietas rekomendasi setempat.",
      "Aplikasikan fungisida berbahan aktif trisiklazol, propikonazol, atau isoprotiolan sesuai dosis anjuran.",
      "Kurangi dosis pupuk nitrogen dan seimbangkan dengan pupuk kalium.",
      "Atur jarak tanam agar sirkulasi udara dan cahaya matahari lebih baik.",
    ],
    pencegahan: [
      "Gunakan benih sehat dan lakukan perlakuan benih sebelum tanam.",
      "Bersihkan sisa tanaman sakit dan jerami bekas panen.",
      "Hindari menanam padi terus-menerus tanpa rotasi tanaman.",
    ],
    aturan: { G01: 0.9, G02: 0.8, G03: 0.9, G04: 0.7 },
  },

  P02: {
    kode: "P02",
    nama: "Hawar Daun Bakteri",
    namaLain: "HDB",
    ilmiah: "Xanthomonas oryzae pv. oryzae",
    penyebab: "Bakteri Xanthomonas oryzae pv. oryzae.",
    deskripsi:
      "Hawar daun bakteri menyerang helai daun dan dapat menyebar cepat pada kondisi lembap. Gejala khas berupa bercak basah pada tepi daun, daun menguning dari ujung lalu menggulung dan mengering. Serangan berat menyebabkan bulir hampa dan menurunkan hasil secara signifikan.",
    solusi: [
      "Tanam varietas tahan HDB seperti Inpari 30, Inpara, atau varietas rekomendasi setempat.",
      "Aplikasikan bakterisida berbahan aktif tembaga sesuai dosis anjuran.",
      "Perbaiki drainase sawah dan hindari genangan air yang berlebihan.",
      "Cabut dan musnahkan tanaman yang terinfeksi berat agar tidak menular.",
    ],
    pencegahan: [
      "Gunakan benih sehat dan lakukan perlakuan benih.",
      "Hindari pemupukan nitrogen berlebihan.",
      "Atur jarak tanam dan lakukan sanitasi lahan.",
      "Tanam secara serempak untuk memutus siklus penyakit.",
    ],
    aturan: { G05: 0.9, G06: 0.7, G07: 0.8, G08: 0.6 },
  },

  P03: {
    kode: "P03",
    nama: "Tungro",
    namaLain: "Rice Tungro Virus",
    ilmiah: "Rice Tungro Virus (ditularkan wereng hijau)",
    penyebab: "Virus tungro yang ditularkan oleh wereng hijau (Nephotettix virescens).",
    deskripsi:
      "Tungro adalah penyakit virus yang ditularkan wereng hijau. Tanaman terinfeksi tumbuh kerdil, daun menguning hingga oranye dari ujung ke pangkal, dan malai yang terbentuk sedikit serta hampa. Serangan dini dapat menyebabkan gagal panen.",
    solusi: [
      "Cabut dan musnahkan tanaman yang terinfeksi agar sumber virus hilang.",
      "Kendalikan wereng hijau dengan insektisida sesuai dosis anjuran.",
      "Gunakan varietas tahan tungro seperti Inpari 9, Inpari 11, atau rekomendasi setempat.",
      "Lakukan pengamatan rutin pada pertanaman muda.",
    ],
    pencegahan: [
      "Tanam secara serempak untuk memutus siklus wereng hijau.",
      "Pasang perangkap lampu untuk memantau populasi wereng.",
      "Jaga kebersihan lahan dari gulma yang menjadi inang virus.",
      "Gunakan benih sehat dari sumber terpercaya.",
    ],
    aturan: { G10: 0.9, G09: 0.6, G11: 0.8 },
  },

  P04: {
    kode: "P04",
    nama: "Hawar Batang",
    namaLain: "Sheath Blight",
    ilmiah: "Rhizoctonia solani",
    penyebab: "Jamur Rhizoctonia solani.",
    deskripsi:
      "Hawar batang menyerang pelepah daun, terutama pada bagian yang dekat permukaan air. Bercak abu-abu tidak beraturan dapat melebar dan membuat batang lemah sehingga tanaman mudah rebah. Penyakit ini berkembang cepat pada pertanaman yang terlalu rapat dan lembap.",
    solusi: [
      "Aplikasikan fungisida berbahan aktif validamisin atau hexakonazol sesuai dosis.",
      "Kurangi kerapatan tanam dan perbaiki sirkulasi udara.",
      "Perbaiki drainase sawah dan hindari genangan terus-menerus.",
      "Hindari pemupukan nitrogen berlebihan.",
    ],
    pencegahan: [
      "Lakukan sanitasi sisa tanaman dan jerami bekas panen.",
      "Atur jarak tanam yang cukup.",
      "Lakukan rotasi tanaman dengan tanaman bukan inang.",
      "Gunakan benih sehat.",
    ],
    aturan: { G12: 0.8, G14: 0.6, G22: 0.7, G25: 0.7 },
  },

  P05: {
    kode: "P05",
    nama: "Busuk Pelepah",
    namaLain: "Sheath Rot",
    ilmiah: "Sarocladium oryzae",
    penyebab: "Jamur Sarocladium oryzae.",
    deskripsi:
      "Busuk pelepah menyerang pelepah daun bendera dan malai. Pelepah membusuk berwarna coklat sehingga malai tidak keluar sempurna dan gabah menjadi hampa. Penyakit ini sering muncul setelah tanaman mengalami luka akibat serangan serangga atau kondisi lingkungan yang tidak mendukung.",
    solusi: [
      "Aplikasikan fungisida saat fase keluar malai sesuai dosis anjuran.",
      "Kendalikan serangga yang dapat menimbulkan luka pada tanaman.",
      "Cabut dan musnahkan bagian tanaman yang terserang berat.",
      "Perbaiki drainase dan kelembapan lahan.",
    ],
    pencegahan: [
      "Gunakan benih sehat dan perlakuan benih.",
      "Hindari luka mekanis saat perawatan tanaman.",
      "Tanam secara serempak dan lakukan sanitasi lahan.",
      "Jaga keseimbangan hara tanaman.",
    ],
    aturan: { G13: 0.8, G24: 0.7, G23: 0.6 },
  },

  P06: {
    kode: "P06",
    nama: "Bercak Coklat",
    namaLain: "Brown Spot",
    ilmiah: "Bipolaris oryzae",
    penyebab: "Jamur Bipolaris oryzae (Helminthosporium oryzae).",
    deskripsi:
      "Bercak coklat menyerang daun dan gabah, ditandai bercak coklat kecil yang sering dikelilingi halo kuning. Penyakit ini umum muncul pada tanaman yang kekurangan hara, terutama kalium dan silika, serta pada kondisi tanah yang kurang sehat.",
    solusi: [
      "Aplikasikan fungisida berbahan aktif mankozeb atau karbendazim sesuai dosis.",
      "Perbaiki pemupukan kalium dan silika.",
      "Perbaiki drainase dan kesehatan tanah.",
      "Gunakan benih sehat dan bersertifikat.",
    ],
    pencegahan: [
      "Lakukan pemupukan berimbang.",
      "Gunakan benih sehat dan lakukan perlakuan benih.",
      "Lakukan rotasi tanaman.",
      "Jaga kebersihan lahan dari sisa tanaman sakit.",
    ],
    aturan: { G15: 0.8, G16: 0.7, G21: 0.8 },
  },

  P07: {
    kode: "P07",
    nama: "Kerdil Hampa / Kerdil Rumput",
    namaLain: "Ragged Stunt & Grassy Stunt",
    ilmiah: "Rice Ragged Stunt Virus & Rice Grassy Stunt Virus",
    penyebab: "Virus yang ditularkan oleh wereng coklat (Nilaparvata lugens).",
    deskripsi:
      "Penyakit kerdil pada padi disebabkan virus yang ditularkan wereng coklat. Tanaman menjadi kerdil dengan anakan berlebihan (kerdil rumput) atau seluruh malai hampa dan rusak (kerdil hampa). Serangan berat menyebabkan kehilangan hasil yang besar.",
    solusi: [
      "Cabut dan musnahkan tanaman yang menunjukkan gejala.",
      "Kendalikan wereng coklat dengan insektisida sesuai dosis anjuran.",
      "Gunakan varietas tahan wereng dan virus.",
      "Lakukan pengamatan populasi wereng secara rutin.",
    ],
    pencegahan: [
      "Tanam secara serempak untuk memutus siklus wereng.",
      "Lakukan rotasi tanaman dan sanitasi lahan.",
      "Pasang perangkap lampu untuk memantau wereng.",
      "Hindari penggunaan insektisida yang berlebihan agar musuh alami terjaga.",
    ],
    aturan: { G17: 0.8, G18: 0.8, G09: 0.5 },
  },

  P08: {
    kode: "P08",
    nama: "Hawar Daun Bergerigi",
    namaLain: "Bacterial Leaf Streak",
    ilmiah: "Xanthomonas oryzae pv. oryzicola",
    penyebab: "Bakteri Xanthomonas oryzae pv. oryzicola.",
    deskripsi:
      "Hawar daun bergerigi menyerang helai daun dengan gejala khas berupa bercak garis memanjang sempit berwarna coklat. Daun muda dapat tampak hijau pucat hingga putih. Penyakit ini menyebar melalui percikan air dan benih terinfeksi.",
    solusi: [
      "Aplikasikan bakterisida berbahan aktif tembaga sesuai dosis anjuran.",
      "Hindari luka mekanis pada daun saat perawatan.",
      "Perbaiki drainase dan kurangi percikan air antar tanaman.",
      "Cabut tanaman yang terinfeksi berat.",
    ],
    pencegahan: [
      "Gunakan benih sehat dan lakukan perlakuan benih.",
      "Lakukan sanitasi lahan dan sisa tanaman.",
      "Atur jarak tanam yang cukup.",
      "Hindari pemupukan nitrogen berlebihan.",
    ],
    aturan: { G19: 0.9, G20: 0.6, G05: 0.5 },
  },
};

/* ---------- Daftar Aturan (Rule) Forward Chaining ----------
   Dibentuk otomatis dari data PENYAKIT agar konsisten.
   Format: JIKA gejala Gxx MAKA penyakit Py dengan CF tertentu.
------------------------------------------------------------- */
const ATURAN = [];
let nomorAturan = 1;

Object.keys(PENYAKIT).forEach((kodePenyakit) => {
  const penyakit = PENYAKIT[kodePenyakit];
  Object.keys(penyakit.aturan).forEach((kodeGejala) => {
    ATURAN.push({
      id: "R" + String(nomorAturan).padStart(2, "0"),
      gejala: kodeGejala,
      penyakit: kodePenyakit,
      cf: penyakit.aturan[kodeGejala],
    });
    nomorAturan += 1;
  });
});

/* Ekspor untuk pengujian di Node.js (tidak berpengaruh di browser) */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { GEJALA, FOTO_GEJALA, GRUP_GEJALA, PENYAKIT, ATURAN };
}
