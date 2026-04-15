// 1. Fungsi untuk menampilkan Tanggal dan Waktu (Lebih rapi dengan Template Literal)
function renderWaktu() {
    const idbulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const idhari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jum'at", "Sabtu"];
    
    const date = new Date();
    const tahun = date.getFullYear();
    const bulan = idbulan[date.getMonth()];
    const tanggal = date.getDate();
    const hari = idhari[date.getDay()];
    
    // Menambahkan angka 0 di depan jika menit di bawah 10 (misal: 09, bukan 9)
    const jam = date.getHours().toString().padStart(2, '0');
    const menit = date.getMinutes().toString().padStart(2, '0');

    const htmlWaktu = `
        <h1>Selamat Datang di Flanet Kreatif</h1>
        <p>Saat ini Anda berkunjung pada:<br>
        <strong>${hari}, ${tanggal} ${bulan} ${tahun}</strong><br>
        Pukul ${jam}:${menit} WIB</p>
    `;

    const headElement = document.getElementById("head");
    if (headElement) {
        headElement.innerHTML = htmlWaktu;
    }
}

// 2. Fungsi untuk mengambil data Menu dari JSON dan merendernya
async function renderMenu() {
    try {
        // Mengambil data dari file JSON yang kita buat tadi
        const response = await fetch('/data/menu.json');
        
        // Cek jika file tidak ditemukan
        if (!response.ok) throw new Error('Gagal memuat data menu');
        
        const dataMenu = await response.json();
        
        // Mulai membuat elemen HTML untuk menu
        let htmlMenu = `
            <nav aria-label="Navigasi Utama">
                <a href="#konten" class="skip-link" style="position:absolute; left:-9999px;">Loncat ke konten</a>
                <ul>
        `;

        // Melakukan perulangan untuk setiap item menu di JSON
        dataMenu.forEach(item => {
            htmlMenu += `<li><a href="${item.url}">${item.judul}</a></li>`;
        });

        htmlMenu += `
                </ul>
            </nav>
        `;

        const menuElement = document.getElementById("menu");
        if (menuElement) {
            menuElement.innerHTML = htmlMenu;
        }

    } catch (error) {
        console.error("Error pada menu:", error);
        document.getElementById("menu").innerHTML = "<p>Gagal memuat menu navigasi.</p>";
    }
}

// 3. Menjalankan fungsi saat halaman selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
    renderWaktu();
    renderMenu();
});