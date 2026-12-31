// Render proyek, artikel, dan galeri dari JSON dengan DOM yang aman.
function elemen(tag, teks, kelas) {
  const hasil = document.createElement(tag);
  if (teks) hasil.textContent = teks;
  if (kelas) hasil.className = kelas;
  return hasil;
}

async function ambilJson(url) {
  const respons = await fetch(url);
  if (!respons.ok) throw new Error(`Gagal memuat ${url}`);
  return respons.json();
}

function kartuProyek(proyek) {
  const kartu = elemen("article", "", "kartu-proyek");
  kartu.appendChild(elemen("p", proyek.kategori, "label-kategori"));
  kartu.appendChild(elemen("h3", proyek.judul));
  kartu.appendChild(elemen("p", proyek.deskripsi));
  const teknologi = elemen("ul", "", "daftar-teknologi");
  for (const nama of proyek.teknologi || []) teknologi.appendChild(elemen("li", nama));
  kartu.appendChild(teknologi);
  const tautan = elemen("a", "Lihat repository", "tautan-kartu");
  tautan.href = proyek.url;
  tautan.rel = "noopener noreferrer";
  kartu.appendChild(tautan);
  return kartu;
}

async function renderProyek() {
  const wadah = document.getElementById("proyek");
  if (!wadah) return;
  try {
    const semua = await ambilJson("/data/proyek.json");
    const hanyaUnggulan = wadah.dataset.unggulan === "true";
    const data = hanyaUnggulan ? semua.filter((item) => item.unggulan) : semua;
    const pencarian = document.getElementById("cari-proyek");
    const tampilkan = () => {
      const kata = (pencarian?.value || "").trim().toLowerCase();
      const hasil = data.filter((item) =>
        [item.judul, item.kategori, item.deskripsi, ...(item.teknologi || [])]
          .join(" ").toLowerCase().includes(kata)
      );
      wadah.replaceChildren(...(hasil.length ? hasil.map(kartuProyek) : [elemen("p", "Proyek tidak ditemukan.")]));
    };
    pencarian?.addEventListener("input", tampilkan);
    tampilkan();
  } catch (galat) {
    console.error(galat);
    wadah.replaceChildren(elemen("p", "Daftar proyek belum dapat dimuat.", "pesan-galat"));
  }
}

async function renderArtikel() {
  const wadah = document.getElementById("artikel");
  if (!wadah) return;
  try {
    const data = await ambilJson("/data/artikel.json");
    const pencarian = document.getElementById("cari-artikel");
    const tampilkan = () => {
      const kata = (pencarian?.value || "").trim().toLowerCase();
      const hasil = data.filter((item) => item.judul.toLowerCase().includes(kata));
      const daftar = elemen("ul", "", "daftar-artikel");
      for (const item of hasil) {
        const li = document.createElement("li");
        const tautan = elemen("a", item.judul);
        tautan.href = item.url;
        li.appendChild(tautan);
        if (item.ringkasan) li.appendChild(elemen("p", item.ringkasan));
        daftar.appendChild(li);
      }
      wadah.replaceChildren(hasil.length ? daftar : elemen("p", "Artikel tidak ditemukan."));
    };
    pencarian?.addEventListener("input", tampilkan);
    tampilkan();
  } catch (galat) {
    console.error(galat);
    wadah.replaceChildren(elemen("p", "Daftar artikel belum dapat dimuat.", "pesan-galat"));
  }
}

async function renderGaleri() {
  const wadah = document.getElementById("galeri");
  if (!wadah) return;
  try {
    const data = await ambilJson("/data/galeri.json");
    const kartuSemua = data.map((item) => {
      const kartu = elemen("article", "", "kartu-galeri");
      kartu.append(elemen("h3", item.judul), elemen("p", `Oleh: ${item.oleh}`));
      if (item.tipe === "materi") {
        const unduhan = document.createElement("p");
        const presentasi = elemen("a", "Unduh presentasi");
        presentasi.href = item.file_persentasi;
        presentasi.download = "";
        const makalah = elemen("a", "Unduh makalah");
        makalah.href = item.file_makalah;
        makalah.download = "";
        unduhan.append(presentasi, document.createTextNode(" | "), makalah);
        kartu.appendChild(unduhan);
        const penyusun = document.createElement("ul");
        for (const nama of item.penyusun || []) penyusun.appendChild(elemen("li", nama));
        kartu.append(elemen("p", "Disusun oleh:"), penyusun);
      } else if (item.tipe === "halaman") {
        const tautan = elemen("a", "Lihat halaman");
        tautan.href = item.url_halaman;
        kartu.appendChild(tautan);
      }
      return kartu;
    });
    wadah.replaceChildren(...kartuSemua);
  } catch (galat) {
    console.error(galat);
    wadah.replaceChildren(elemen("p", "Data galeri belum dapat dimuat.", "pesan-galat"));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderProyek();
  renderArtikel();
  renderGaleri();
});
