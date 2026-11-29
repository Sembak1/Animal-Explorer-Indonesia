# Animal Explorer Indonesia 4.0

Website pembelajaran interaktif tentang satwa Indonesia. Dibangun dengan HTML, CSS, dan JavaScript murni; tidak memakai database atau backend.

## Fitur
- Katalog 160 satwa dari enam kelompok, pencarian dan filter.
- Detail satwa: nama ilmiah, habitat, makanan, fakta, dan status konservasi.
- Kuis, fakta harian, favorit, mini-game habitat, jelajah wilayah, dan edukasi konservasi.
- Foto lokal untuk setiap satwa setelah proses pengunduhan foto dijalankan.
- Daftar atribusi foto beserta sumber dan lisensi pada `photo_credits.csv`.

## Cara memasang foto (disarankan)
1. Ekstrak ZIP ke sebuah folder.
2. Pastikan komputer terhubung ke internet dan Python 3 tersedia.
3. Windows: klik dua kali `MULAI_UNDUH_FOTO.bat`. Alternatif: buka terminal di folder proyek lalu jalankan `python download_photos.py`.
4. Script mencari foto di Wikimedia Commons, mengunduh kandidat yang cocok ke `assets/images/`, dan membuat `photo_credits.csv` serta `photo_download_report.json`.
5. Periksa foto dan lisensinya satu per satu sebelum proyek dipublikasikan. Jika ada foto yang salah/tidak ditemukan, ganti secara manual dengan foto spesies yang benar dan lisensi yang sesuai.
6. Buka `index.html` atau jalankan melalui VS Code Live Server.

**Penting:** ZIP tidak menyertakan 160 foto biner karena setiap file perlu diambil langsung dari repositori sumber dan diperiksa lisensinya. Jalankan script satu kali saat online untuk mengisi folder gambar lokal. Script tidak sengaja memakai foto spesies lain sebagai pengganti jika pencarian tidak menemukan hasil. Sejumlah gambar kandidat dapat perlu verifikasi taksonomi manual.

## Menjalankan website
Setelah foto selesai diunduh, website bisa dibuka secara lokal. Tidak memerlukan XAMPP, PHP, MySQL, Node.js, atau package tambahan. Foto yang sudah tersimpan di `assets/images/` dapat tampil tanpa koneksi internet.

## Lisensi dan akurasi
Wikimedia Commons berisi media dengan lisensi yang berbeda-beda. `photo_credits.csv` mencatat informasi kreator, lisensi, dan halaman sumber yang dikembalikan API. Pastikan mematuhi syarat lisensi tiap foto, termasuk atribusi dan share-alike jika berlaku. Foto hasil pencarian otomatis adalah kandidat, bukan verifikasi ilmiah; periksa kecocokan spesies sebelum penggunaan publik. Data spesies dan status konservasi juga perlu diperiksa dengan IUCN dan otoritas konservasi.

## Struktur penting
- `index.html` — halaman utama.
- `assets/css/style.css` — tampilan responsif.
- `assets/js/data.js` — data 160 satwa.
- `assets/js/app.js` — interaksi katalog, detail, filter, dan navigasi.
- `assets/js/quiz.js` — kuis.
- `assets/js/learning-lab.js` — fitur pembelajaran tambahan.
- `assets/images/` — foto lokal per satwa (`<id>.jpg`).
- `download_photos.py` — pengunduh foto dan metadata atribusi.

## Peta Persebaran Fauna (versi 5.0)

Halaman **Peta Persebaran** menyediakan peta ilustratif interaktif. Klik salah satu wilayah (Sumatra, Jawa dan Bali, Kalimantan, Sulawesi, Nusa Tenggara, Maluku, Papua, atau Perairan Indonesia) untuk menampilkan kartu satwa yang data persebarannya cocok dengan wilayah tersebut. Klik kartu untuk membuka detail satwa. Peta ini merupakan ilustrasi navigasi pembelajaran, bukan peta batas administratif atau peta sebaran ilmiah yang presisi. Beberapa satwa dapat muncul di lebih dari satu wilayah karena persebaran alaminya melintasi beberapa pulau.


## Versi 6.0 — Peta geografis Leaflet

- Peta interaktif memakai Leaflet 1.9.4 dan GeoJSON lokal di `assets/data/indonesia-land.geojson`.
- Klik wilayah daratan untuk menampilkan satwa pada panel kanan. Panel satwa dapat digulir; pada layar kecil panel berpindah ke bawah peta.
- Tombol fauna perairan membuka koleksi satwa laut.
- Bentuk garis pantai dibuat dari dataset GSHHS yang disertakan dalam Basemap (resolusi menengah) dan disederhanakan untuk tampilan web. Ini peta edukasi, bukan batas administrasi resmi atau data survei.
- Peta dasar relief Esri dan pustaka Leaflet dimuat dari internet; foto satwa mengikuti mekanisme versi sebelumnya.
- Data geometri dan data satwa disimpan lokal; tidak memerlukan database/backend.

Sumber geometri: GSHHS coastline data melalui Basemap. Peta dasar: Esri World Physical Map. Periksa atribusi dan ketentuan penggunaan sumber sebelum distribusi publik.


## Foto utama halaman beranda

Foto orangutan pada hero menggunakan `Orangutan-bornean.jpg` dari Wikimedia Commons.
- Fotografer: Julielangford
- Lisensi: Creative Commons Attribution 3.0 (CC BY 3.0)
- Sumber: https://commons.wikimedia.org/wiki/File:Orangutan-bornean.jpg
- Foto dimuat dari Wikimedia Commons sehingga halaman beranda memerlukan koneksi internet untuk menampilkannya.


## Pembaruan versi 6.1

- Koleksi satwa diperluas menjadi 194 entri pembelajaran.
- Kartu satwa di panel peta menampilkan foto berukuran besar di samping peta.
- Daftar favorit menampilkan foto, nama, kelompok, dan wilayah satwa.
- Bagian "One Archipelago, Many Homes" menampilkan foto satwa yang berubah sesuai wilayah yang dipilih.
- Bagian "Let's Play & Learn" dan "About This Learning Project" menampilkan foto satwa.
- Learning Lab menampilkan foto untuk fakta harian dan permainan mencocokkan habitat.

### Mengunduh foto untuk seluruh koleksi

Jalankan `MULAI_UNDUH_FOTO.bat` dari folder proyek ketika komputer terhubung ke internet. Skrip akan mencari kandidat foto pada Wikimedia Commons untuk data satwa di `assets/js/data.js`, menyimpan gambar di `assets/images`, dan membuat laporan serta daftar kredit foto. Periksa kembali kecocokan spesies, sumber, dan lisensi pada `photo_credits.csv` sebelum website dipublikasikan. Jika foto lokal belum tersedia, sebagian komponen menggunakan URL Wikimedia Commons sebagai cadangan.


## Pembaruan versi 6.2 — Koleksi Nusantara

- Koleksi diperluas dari 194 menjadi 224 entri satwa.
- Penambahan difokuskan pada Sumatra, Jawa-Bali, Kalimantan, Sulawesi, Nusa Tenggara, Maluku, dan Papua.
- Foto yang belum tersedia akan menampilkan placeholder "Foto belum tersedia", bukan area kosong.
- Informasi status konservasi pada satwa tambahan ditandai untuk verifikasi, bukan dianggap sebagai status resmi final.

### Cara mendapatkan foto satwa

Proyek menyediakan `download_photos.py` dan `MULAI_UNDUH_FOTO.bat`. Foto dicari dari Wikimedia Commons menggunakan nama ilmiah dan nama umum satwa, lalu diunduh ke `assets/images` dengan nama file sesuai ID satwa.

1. Pastikan Python 3 sudah terpasang di Windows.
2. Hubungkan komputer ke internet.
3. Klik dua kali `MULAI_UNDUH_FOTO.bat`.
4. Tunggu proses pencarian dan pengunduhan sampai selesai. Untuk 224 satwa, proses dapat memerlukan waktu.
5. Periksa `photo_credits.csv` dan `photo_download_report.json`.
6. Buka website kembali melalui VS Code Live Server.

Foto yang tidak ditemukan otomatis perlu dicari manual. Jangan mengganti foto dengan gambar spesies lain hanya agar semua kartu tampak memiliki foto.

### Sumber foto dan lisensi

- Wikimedia Commons: https://commons.wikimedia.org/ — pilihan utama proyek ini karena setiap berkas memiliki halaman sumber dan informasi lisensi masing-masing.
- iNaturalist: https://www.inaturalist.org/ — alternatif untuk mencari foto pengamatan satwa. Periksa lisensi pada setiap foto; sebagian foto hanya boleh digunakan untuk penggunaan nonkomersial dan wajib mencantumkan atribusi.

Sebelum website dipublikasikan, cocokkan foto dengan spesies yang benar dan cantumkan fotografer, sumber, serta lisensi sesuai ketentuan masing-masing foto.


## Pembaruan versi 6.3 — Tampilan lebih besar dan navigasi pulau

- Lebar konten desktop diperbesar agar halaman tidak tampak terlalu kecil pada layar lebar.
- Ukuran teks, jarak antarbagian, peta, dan foto utama diperbesar secara responsif.
- Bagian "One Archipelago, Many Homes" kini menampilkan tujuh kelompok wilayah: Sumatra, Jawa dan Bali, Kalimantan, Sulawesi, Nusa Tenggara, Maluku, dan Papua.
- Tombol panah pada setiap wilayah memperbarui foto satwa pilihan, memilih wilayah yang sama pada peta interaktif, lalu menggulir ke bagian peta dan daftar satwa wilayah tersebut.
- Daftar satwa pada panel peta tetap dapat dibuka untuk melihat detail setiap hewan.


## Pembaruan versi 7.0 — Tampilan dan ukuran foto

- Semua foto memakai rasio tetap (kartu 4:3, detail 4:5, hero 4:5, bagian habitat dan kuis proporsional) dengan `object-fit: cover`, sehingga ukuran seragam di semua layar.
- Foto cadangan dari Wikimedia diminta dalam ukuran thumbnail (`?width=`) sehingga jauh lebih ringan dibanding file aslinya.
- Teks diperbesar (sebelumnya banyak yang 8–11 px), navigasi, tombol, filter, kartu, modal, dan kuis dirapikan, serta ditambah efek hover, blur header, dan fokus keyboard.

## Pembaruan versi 7.1 — Navigasi per halaman

- Setiap menu kini membuka halamannya sendiri tanpa scroll panjang (Beranda, Peta Persebaran, Semua Satwa, Learning Lab, Kuis, Konservasi, Tentang). Logika ada di `assets/js/router.js`.
- Beranda punya statistik animasi dan enam kartu menu cepat; tiap halaman punya tombol Sebelumnya/Berikutnya.
- Tombol "Kejutkan saya" membuka satwa acak pada halaman Semua Satwa.

## Pembaruan versi 7.3 — Arena Mini Game

- Learning Lab punya Arena Mini Game dengan tiga permainan: Tebak Foto, Benar atau Salah, dan Pasangkan Satwa (memory card). Skor, beruntun, dan skor terbaik disimpan di browser. Kode ada di `assets/js/games.js`.
- Tombol "Kembali" di halaman terakhir dihapus.

## Pembaruan versi 7.4

- Tombol Sebelumnya/Berikutnya dihapus; navigasi memakai menu header dan kartu menu cepat di Beranda.
- Mini game "Cocokkan Habitat" kini memiliki 25 satwa (sebelumnya 5) dengan 8 jenis habitat. Urutan soal dan pilihan jawaban diacak setiap kali halaman dibuka.


## Pembaruan versi 6.4 — Perbaikan pencarian foto dan penambahan satwa

### Koleksi
- Total koleksi menjadi 246 entri pembelajaran.
- Ditambahkan satwa untuk tujuh kelompok wilayah: Sumatra, Jawa dan Bali, Kalimantan, Sulawesi, Nusa Tenggara, Maluku, dan Papua.
- Setiap entri baru dilengkapi nama ilmiah, habitat, makanan, dan fakta singkat.
- Status konservasi entri baru sengaja ditandai "Perlu verifikasi pada sumber konservasi terbaru".

### Perbaikan pencarian foto
File `download_photos.py` telah diperbaiki:
- Membaca array `window.ANIMALS` dengan benar meskipun terdapat helper JavaScript setelah data.
- Mencari foto menggunakan nama Indonesia, nama ilmiah, dan kata kunci bahasa Inggris.
- Memberi skor kecocokan dari judul berkas dan deskripsi Wikimedia Commons.
- Mengunduh thumbnail JPEG, PNG, atau WebP dan memperbarui alamat foto pada `data.js`.
- Melewati foto lokal yang sudah tersedia sehingga proses dapat dilanjutkan tanpa mengunduh ulang seluruh koleksi.
- Mencatat judul sumber, tautan halaman foto, fotografer, dan lisensi di `photo_credits.csv`.
- Menyimpan ringkasan hasil pada `photo_download_report.json`.

### Cara menjalankan pencarian foto
1. Ekstrak folder proyek.
2. Pastikan Python 3 sudah terpasang.
3. Sambungkan komputer ke internet.
4. Jalankan `MULAI_UNDUH_FOTO.bat`.
5. Biarkan proses selesai; pencarian untuk banyak satwa dapat memerlukan waktu.
6. Buka `photo_download_report.json` untuk melihat foto yang ditemukan dan yang perlu dicari manual.
7. Periksa `photo_credits.csv` dan cocokkan foto dengan nama ilmiah sebelum website dipublikasikan.

Catatan: pencarian otomatis tidak dapat menjamin semua hasil cocok 100%. Hasil foto yang meragukan atau tidak ditemukan tidak dipaksakan; verifikasi manual tetap diperlukan. Wikimedia Commons: https://commons.wikimedia.org/


## Pembaruan versi 6.4.1 — Pembersihan duplikasi

- Pemeriksaan dilakukan berdasarkan nama ilmiah (scientific name), bukan hanya nama umum.
- Entri dengan nama ilmiah yang sama digabungkan menjadi satu entri agar satu spesies tidak muncul lebih dari sekali.
- Metadata foto dan kata kunci pencarian yang berguna dari entri duplikat dipertahankan pada entri utama.
- Koleksi berubah dari 246 menjadi 212 spesies unik berdasarkan nama ilmiah pada dataset.
- `photo_credits.csv` dan `photo_download_report.json` diselaraskan dengan daftar satwa yang sudah dibersihkan.
- Jumlah koleksi di halaman beranda dan panel peta diperbarui.
