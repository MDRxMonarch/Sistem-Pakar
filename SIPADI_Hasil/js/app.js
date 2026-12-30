/* =========================================================
   SIPADI — Logika Antarmuka
   ========================================================= */

const state = {
  selected: new Set(),
  activeTab: "diagnosa",
};

const els = {
  daftarGejala: document.getElementById("daftar-gejala"),
  hasilBody: document.getElementById("hasil-body"),
  selCount: document.getElementById("sel-count"),
  btnReset: document.getElementById("btn-reset"),
  btnPrint: document.getElementById("btn-print"),
  btnLihatHasil: document.getElementById("btn-lihat-hasil"),
  statGejala: document.getElementById("stat-gejala"),
  statPenyakit: document.getElementById("stat-penyakit"),
  statAturan: document.getElementById("stat-aturan"),
  tabs: document.querySelectorAll(".tab"),
  panels: document.querySelectorAll(".tab-panel"),
  lightbox: document.getElementById("lightbox"),
  lightboxImg: document.getElementById("lightbox-img"),
  lightboxKode: document.getElementById("lightbox-kode"),
  lightboxCaption: document.getElementById("lightbox-caption"),
  lightboxClose: document.getElementById("lightbox-close"),
};

let lastFocused = null;

/* ---------------- Inisialisasi ---------------- */
function init() {
  renderDaftarGejala();
  renderTabelBasis();
  isiStatistik();
  pasangEvent();
  renderHasil();
}

function isiStatistik() {
  els.statGejala.textContent = Object.keys(GEJALA).length;
  els.statPenyakit.textContent = Object.keys(PENYAKIT).length;
  els.statAturan.textContent = ATURAN.length;
  document.getElementById("jumlah-gejala").textContent =
    Object.keys(GEJALA).length + " gejala";
  document.getElementById("jumlah-penyakit").textContent =
    Object.keys(PENYAKIT).length + " penyakit";
  document.getElementById("jumlah-aturan").textContent =
    ATURAN.length + " aturan";
}

/* ---------------- Render Daftar Gejala ---------------- */
function renderDaftarGejala() {
  const html = GRUP_GEJALA.map((grup) => {
    const items = grup.gejala
      .map(
        (kode) => `
        <label class="gejala-item">
          <input type="checkbox" value="${kode}" data-gejala="${kode}" />
          <button
            type="button"
            class="gejala-foto"
            data-foto="${kode}"
            aria-label="Perbesar gambar gejala ${kode}"
            title="Klik untuk memperbesar"
          >
            <img
              src="${FOTO_GEJALA[kode] || ""}"
              alt="Gambar gejala ${kode}: ${GEJALA[kode]}"
              loading="lazy"
              width="64"
              height="64"
            />
          </button>
          <span class="gejala-teks">${GEJALA[kode]}</span>
          <span class="gejala-kode">${kode}</span>
        </label>`
      )
      .join("");

    return `
      <div class="gejala-group">
        <h3>${grup.ikon} ${grup.judul}
          <span class="count">(${grup.gejala.length})</span>
        </h3>
        <div class="gejala-list">${items}</div>
      </div>`;
  }).join("");

  els.daftarGejala.innerHTML = html;
}

/* ---------------- Render Tabel Basis Pengetahuan ---------------- */
function renderTabelBasis() {
  const kelompokGejala = {};
  GRUP_GEJALA.forEach((grup) => {
    grup.gejala.forEach((kode) => {
      kelompokGejala[kode] = grup.judul;
    });
  });

  document.getElementById("tabel-gejala").innerHTML = Object.keys(GEJALA)
    .map(
      (kode) => `
      <tr>
        <td class="kode">${kode}</td>
        <td>${GEJALA[kode]}</td>
        <td>${kelompokGejala[kode] || "-"}</td>
      </tr>`
    )
    .join("");

  document.getElementById("tabel-penyakit").innerHTML = Object.keys(PENYAKIT)
    .map((kode) => {
      const p = PENYAKIT[kode];
      return `
        <tr>
          <td class="kode">${p.kode}</td>
          <td><strong>${p.nama}</strong><br /><span class="muted">${p.namaLain}</span></td>
          <td><em>${p.ilmiah}</em></td>
          <td>${p.penyebab}</td>
          <td>${Object.keys(p.aturan).length} aturan</td>
        </tr>`;
    })
    .join("");

  document.getElementById("tabel-aturan").innerHTML = ATURAN.map(
    (aturan, index) => `
      <tr>
        <td>${index + 1}</td>
        <td class="kode">${aturan.id}</td>
        <td>JIKA ${GEJALA[aturan.gejala]} <span class="muted">(${aturan.gejala})</span></td>
        <td>MAKA ${PENYAKIT[aturan.penyakit].nama} <span class="muted">(${aturan.penyakit})</span></td>
        <td class="cf-cell">${aturan.cf.toFixed(2)}</td>
      </tr>`
  ).join("");
}

/* ---------------- Event ---------------- */
function pasangEvent() {
  els.daftarGejala.addEventListener("change", (event) => {
    const input = event.target;
    if (!input.matches("input[data-gejala]")) return;

    if (input.checked) {
      state.selected.add(input.value);
    } else {
      state.selected.delete(input.value);
    }
    perbarui();
  });

  els.daftarGejala.addEventListener("click", (event) => {
    const tombol = event.target.closest("[data-foto]");
    if (!tombol) return;
    // Cegah klik gambar ikut mencentang checkbox pada label.
    event.preventDefault();
    event.stopPropagation();
    bukaLightbox(tombol.dataset.foto);
  });

  els.lightbox.addEventListener("click", (event) => {
    if (event.target.closest("[data-lightbox-close]")) tutupLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") tutupLightbox();
  });

  els.btnReset.addEventListener("click", () => {
    state.selected.clear();
    els.daftarGejala
      .querySelectorAll("input[data-gejala]")
      .forEach((input) => (input.checked = false));
    perbarui();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  els.btnPrint.addEventListener("click", () => window.print());

  els.tabs.forEach((tab) => {
    tab.addEventListener("click", () => aktifkanTab(tab.dataset.tab));
  });

  els.btnLihatHasil.addEventListener("click", () => {
    document
      .getElementById("hasil")
      .scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function bukaLightbox(kode) {
  const src = FOTO_GEJALA[kode];
  if (!src) return;

  els.lightboxImg.src = src;
  els.lightboxImg.alt = `Gambar gejala ${kode}: ${GEJALA[kode]}`;
  els.lightboxKode.textContent = kode;
  els.lightboxCaption.textContent = GEJALA[kode];
  els.lightbox.hidden = false;
  document.body.classList.add("no-scroll");

  lastFocused = document.activeElement;
  els.lightboxClose.focus();
}

function tutupLightbox() {
  if (!els.lightbox || els.lightbox.hidden) return;

  els.lightbox.hidden = true;
  els.lightboxImg.removeAttribute("src");
  document.body.classList.remove("no-scroll");

  if (lastFocused && typeof lastFocused.focus === "function") {
    lastFocused.focus();
  }
}

function aktifkanTab(nama) {
  state.activeTab = nama;
  tutupLightbox();

  els.tabs.forEach((tab) => {
    const aktif = tab.dataset.tab === nama;
    tab.classList.toggle("is-active", aktif);
    tab.setAttribute("aria-selected", String(aktif));
  });

  els.panels.forEach((panel) => {
    panel.hidden = panel.id !== "tab-" + nama;
  });

  perbaruiTombolMobile();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function perbarui() {
  els.selCount.textContent = state.selected.size;
  renderHasil();
  perbaruiTombolMobile();
}

function perbaruiTombolMobile() {
  const tampil = state.activeTab === "diagnosa" && state.selected.size > 0;
  els.btnLihatHasil.hidden = !tampil;
}

/* ---------------- Render Hasil ---------------- */
function renderHasil() {
  const dipilih = [...state.selected];

  if (dipilih.length === 0) {
    els.hasilBody.innerHTML = `
      <div class="empty">
        <div class="empty-icon">🌱</div>
        <h3>Belum ada gejala dipilih</h3>
        <p>Centang satu atau lebih gejala di panel kiri, lalu hasil diagnosa
        akan muncul di sini secara otomatis.</p>
      </div>`;
    return;
  }

  const hasil = inferensi(dipilih);
  const top = hasil[0];
  const penyakit = PENYAKIT[top.penyakit];
  const persen = Math.round(top.cf * 100);
  const label = labelKeyakinan(top.cf);
  const lainnya = hasil.slice(1, 4);
  const tanggal = new Date().toLocaleString("id-ID", {
    dateStyle: "long",
    timeStyle: "short",
  });

  const daftarGejalaCocok = top.langkah
    .map((l) => `<span class="chip">${l.gejala} · ${GEJALA[l.gejala]}</span>`)
    .join("");

  const daftarGejalaDipilih = dipilih
    .map((kode) => `<span class="chip">${kode} · ${GEJALA[kode]}</span>`)
    .join("");

  const langkahInferensi = top.langkah
    .map(
      (l, i) => `
      <li>
        <strong>Langkah ${i + 1}:</strong> JIKA ${GEJALA[l.gejala]} (${l.gejala})
        MAKA ${penyakit.nama} — CF gejala ${l.bobot.toFixed(2)};
        CF gabungan menjadi <strong>${l.sesudah.toFixed(2)}</strong>.
      </li>`
    )
    .join("");

  const daftarLainnya =
    lainnya.length > 0
      ? lainnya
          .map(
            (h) => `
            <li>
              <div class="other-head">
                <strong>${PENYAKIT[h.penyakit].nama}</strong>
                <span>${Math.round(h.cf * 100)}%</span>
              </div>
              <div class="meter meter-sm"><span style="width:${Math.round(h.cf * 100)}%"></span></div>
            </li>`
          )
          .join("")
      : `<li class="muted">Tidak ada kemungkinan penyakit lain yang cocok.</li>`;

  els.hasilBody.innerHTML = `
    <div class="print-only">
      <h2>Laporan Hasil Diagnosa Penyakit Tanaman Padi</h2>
      <p>Dicetak: ${tanggal}</p>
    </div>

    <article class="result-card">
      <span class="result-label"><span class="dot"></span> Diagnosa teratas</span>
      <h3 class="result-name">
        ${penyakit.nama}
        <span class="result-alias">(${penyakit.namaLain})</span>
      </h3>
      <p class="result-latin"><em>${penyakit.ilmiah}</em></p>

      <div class="meter"><span style="width:${persen}%"></span></div>
      <div class="result-meta">
        <span class="result-cf">${persen}%</span>
        <span class="pill ${label.kelas}">Keyakinan ${label.teks}</span>
        <span class="muted">${top.langkah.length} gejala cocok</span>
      </div>

      ${
        top.cf < 0.4
          ? `<div class="alert">Tingkat keyakinan masih rendah. Tambahkan gejala lain
             yang tampak agar diagnosa lebih akurat.</div>`
          : ""
      }

      <p class="result-desc">${penyakit.deskripsi}</p>

      <div class="result-sections">
        <section>
          <h4>Penyebab</h4>
          <p>${penyakit.penyebab}</p>
        </section>
        <section>
          <h4>Solusi &amp; Pengendalian</h4>
          <ul>${penyakit.solusi.map((s) => `<li>${s}</li>`).join("")}</ul>
        </section>
        <section>
          <h4>Pencegahan</h4>
          <ul>${penyakit.pencegahan.map((s) => `<li>${s}</li>`).join("")}</ul>
        </section>
      </div>

      <div class="selected-block">
        <h4>Gejala yang mendukung diagnosa</h4>
        <div class="chips">${daftarGejalaCocok}</div>
      </div>

      <div class="selected-block">
        <h4>Seluruh gejala yang dipilih (${dipilih.length})</h4>
        <div class="chips">${daftarGejalaDipilih}</div>
      </div>

      <div class="other">
        <h4>Kemungkinan lain</h4>
        <ul>${daftarLainnya}</ul>
      </div>

      <details class="trace">
        <summary>Lihat proses inferensi (forward chaining)</summary>
        <ol>${langkahInferensi}</ol>
        <p class="muted">
          CF gabungan dihitung dengan rumus:
          CF = CF lama + CF baru × (1 − CF lama).
        </p>
      </details>

      <p class="disclaimer">
        Hasil ini merupakan saran diagnosis berbasis aturan. Untuk keputusan
        pengendalian, konsultasikan dengan penyuluh pertanian setempat.
      </p>
    </article>`;
}

/* ---------------- Jalankan ---------------- */
document.addEventListener("DOMContentLoaded", init);
