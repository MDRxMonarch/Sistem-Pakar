/* =========================================================
   SIPADI — Mesin Inferensi
   Forward Chaining + Certainty Factor (metode MYCIN)
   ========================================================= */

/**
 * Menggabungkan dua nilai Certainty Factor.
 * Rumus: CF = CF1 + CF2 * (1 - CF1)
 */
function gabungCF(cf1, cf2) {
  return cf1 + cf2 * (1 - cf1);
}

/**
 * Menjalankan forward chaining.
 * Fakta (gejala terpilih) dicocokkan ke setiap aturan.
 * Nilai CF tiap gejala digabung menjadi satu CF per penyakit.
 *
 * @param {string[]} gejalaTerpilih - daftar kode gejala, mis. ["G01","G02"]
 * @param {Object} [basisPenyakit] - default PENYAKIT dari data.js
 * @returns {Array<{penyakit:string, cf:number, langkah:Array}>} hasil terurut menurun
 */
function inferensi(gejalaTerpilih, basisPenyakit) {
  const basis = basisPenyakit || PENYAKIT;
  const dipilih = new Set(gejalaTerpilih);
  const hasil = [];

  Object.keys(basis).forEach((kodePenyakit) => {
    const penyakit = basis[kodePenyakit];
    const langkah = [];
    let cf = 0;

    Object.keys(penyakit.aturan).forEach((kodeGejala) => {
      if (!dipilih.has(kodeGejala)) return;

      const bobot = penyakit.aturan[kodeGejala];
      const sebelum = cf;
      cf = gabungCF(cf, bobot);

      langkah.push({
        gejala: kodeGejala,
        bobot: bobot,
        sebelum: sebelum,
        sesudah: cf,
      });
    });

    if (langkah.length > 0) {
      hasil.push({ penyakit: kodePenyakit, cf: cf, langkah: langkah });
    }
  });

  return hasil.sort((a, b) => b.cf - a.cf);
}

/**
 * Mengubah nilai CF menjadi label tingkat keyakinan.
 */
function labelKeyakinan(cf) {
  if (cf >= 0.8) return { teks: "Tinggi", kelas: "tinggi" };
  if (cf >= 0.6) return { teks: "Cukup", kelas: "cukup" };
  if (cf >= 0.4) return { teks: "Rendah", kelas: "rendah" };
  return { teks: "Sangat Rendah", kelas: "rendah" };
}

/* Ekspor untuk pengujian di Node.js (tidak berpengaruh di browser) */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { gabungCF, inferensi, labelKeyakinan };
}
