// 1. Fungsi untuk merender daftar Artikel
async function renderArtikel() {
    const wadahArtikel = document.getElementById("artikel");
    
    // Jika tidak ada elemen dengan id="artikel" di halaman ini, hentikan fungsi
    if (!wadahArtikel) return;

    try {
        const response = await fetch('/data/artikel.json');
        if (!response.ok) throw new Error('Gagal memuat data artikel');
        
        const dataArtikel = await response.json();
        
        // Membuat daftar menggunakan tag <ul> dan <li> agar aksesibel
        let htmlArtikel = `<ul class="daftar-artikel">`;
        dataArtikel.forEach(item => {
            htmlArtikel += `<li><a href="${item.url}">${item.judul}</a></li>`;
        });
        htmlArtikel += `</ul>`;

        wadahArtikel.innerHTML = htmlArtikel;
    } catch (error) {
        console.error(error);
        wadahArtikel.innerHTML = "<p>Gagal memuat daftar artikel.</p>";
    }
}

// 2. Fungsi untuk merender daftar Galeri/Tugas
async function renderGaleri() {
    const wadahGaleri = document.getElementById("galeri");
    
    if (!wadahGaleri) return;

    try {
        const response = await fetch('/data/galeri.json');
        if (!response.ok) throw new Error('Gagal memuat data galeri');
        
        const dataGaleri = await response.json();
        let htmlGaleri = ``;

        // Melakukan perulangan dan membedakan tampilan berdasarkan 'tipe' data
        dataGaleri.forEach(item => {
            htmlGaleri += `<div class="kartu-galeri" style="margin-bottom: 20px; padding: 15px; border: 1px solid #ccc; background-color: #fff;">`;
            htmlGaleri += `<h3>${item.judul}</h3>`;
            htmlGaleri += `<p>Oleh: <strong>${item.oleh}</strong></p>`;

            if (item.tipe === "materi") {
                htmlGaleri += `
                    <p>
                        <a href="${item.file_persentasi}" download>📥 Download Persentasi</a> | 
                        <a href="${item.file_makalah}" download>📥 Download Makalah</a>
                    </p>
                    <p>Disusun oleh:</p>
                    <ul>
                `;
                // Looping untuk daftar nama penyusun
                item.penyusun.forEach(nama => {
                    htmlGaleri += `<li>${nama}</li>`;
                });
                htmlGaleri += `</ul>`;
            } 
            else if (item.tipe === "halaman") {
                htmlGaleri += `<p><a href="${item.url_halaman}">🔗 Lihat Halaman</a></p>`;
            }

            htmlGaleri += `</div>`;
        });

        wadahGaleri.innerHTML = htmlGaleri;
    } catch (error) {
        console.error(error);
        wadahGaleri.innerHTML = "<p>Gagal memuat data galeri.</p>";
    }
}

// 3. Menjalankan fungsi saat halaman selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
    renderArtikel();
    renderGaleri();
});