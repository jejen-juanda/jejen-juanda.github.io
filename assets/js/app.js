// Navigasi, waktu, dan tema Flanet Kreatif.
function buatElemen(tag, teks, kelas) {
  const elemen = document.createElement(tag);
  if (teks) elemen.textContent = teks;
  if (kelas) elemen.className = kelas;
  return elemen;
}

function terapkanTema(tema) {
  document.documentElement.dataset.tema = tema;
  localStorage.setItem("tema-flanet", tema);
  const tombol = document.getElementById("tombol-tema");
  if (tombol) {
    const gelap = tema === "gelap";
    tombol.textContent = gelap ? "Mode terang" : "Mode gelap";
    tombol.setAttribute("aria-pressed", String(gelap));
  }
}

function siapkanTema() {
  const tersimpan = localStorage.getItem("tema-flanet");
  const awal = tersimpan || (matchMedia("(prefers-color-scheme: dark)").matches ? "gelap" : "terang");
  const header = document.querySelector("header");
  if (header && !document.getElementById("tombol-tema")) {
    const tombol = buatElemen("button", "", "tombol-tema");
    tombol.id = "tombol-tema";
    tombol.type = "button";
    tombol.addEventListener("click", () => {
      terapkanTema(document.documentElement.dataset.tema === "gelap" ? "terang" : "gelap");
    });
    header.appendChild(tombol);
  }
  terapkanTema(awal);
}

function renderWaktu() {
  const wadah = document.getElementById("head");
  if (!wadah) return;
  const sekarang = new Date();
  const tanggal = new Intl.DateTimeFormat("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
    timeZone: "Asia/Jakarta"
  }).format(sekarang);
  const jam = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Jakarta"
  }).format(sekarang).replace(".", ":");
  wadah.replaceChildren(
    buatElemen("p", "Flanet Kreatif", "label-situs"),
    buatElemen("h1", "Kreatif mengekspresikan logika di dalam coding"),
    buatElemen("p", `${tanggal} pukul ${jam} WIB`, "waktu-situs")
  );
}

async function renderMenu() {
  const wadah = document.getElementById("menu");
  if (!wadah) return;
  try {
    const respons = await fetch("/data/menu.json");
    if (!respons.ok) throw new Error("Menu tidak dapat dimuat");
    const data = await respons.json();
    const nav = buatElemen("nav", "", "navigasi-utama");
    nav.setAttribute("aria-label", "Navigasi utama");
    const loncat = buatElemen("a", "Loncat ke konten", "skip-link");
    loncat.href = "#konten";
    const daftar = document.createElement("ul");
    for (const item of data) {
      const li = document.createElement("li");
      const tautan = buatElemen("a", item.judul);
      tautan.href = item.url;
      if (location.pathname === item.url || (item.url === "/index.html" && location.pathname === "/")) {
        tautan.setAttribute("aria-current", "page");
      }
      li.appendChild(tautan);
      daftar.appendChild(li);
    }
    nav.append(loncat, daftar);
    wadah.replaceChildren(nav);
  } catch (galat) {
    console.error(galat);
    wadah.replaceChildren(buatElemen("p", "Menu navigasi belum dapat dimuat.", "pesan-galat"));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  siapkanTema();
  renderWaktu();
  renderMenu();
  document.querySelectorAll("[data-tahun]").forEach((elemen) => {
    elemen.textContent = new Date().getFullYear();
  });
});
