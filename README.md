# Candi Jago VR Tour

Tur edukasi berbasis web untuk menjelajahi Candi Jago di Tumpang, Kabupaten Malang. Proyek ini menampilkan 24 panorama 360° dan 33 foto dokumentasi pribadi, dengan materi tentang sejarah, arsitektur, relief, artefak, dan pemugaran.

## Menjalankan Proyek

1. Ekstrak ZIP secara utuh. Buka folder yang langsung berisi `index.html`, `server.cjs`, dan `assets/`.
2. Jalankan `node server.cjs` dari folder tersebut, lalu buka [http://127.0.0.1:8000](http://127.0.0.1:8000) di Chrome atau Edge. Jika port terpakai, jalankan `node server.cjs 8001` dan buka port 8001.
3. Alternatifnya, buka folder yang sama melalui VS Code Live Server atau jalankan `python -m http.server 8000`.

Buka `index.html` langsung untuk memakai Mode Kompatibel. Mode ini tetap mendukung geser panorama dan hotspot, dengan tampilan foto datar yang mengikuti arah pandang. Tur 3D memakai A-Frame 1.7.0 dan WebGL melalui server lokal atau hosting statis.

Jika satu foto gagal dimuat, tur mencoba JPEG cadangan beresolusi lebih rendah. Tombol **Coba Lagi** mengulangi pemuatan, sementara **Info**, **Galeri**, dan **Lokasi** tetap tersedia. Untuk publikasi, unggah folder proyek sebagai situs statis dan gunakan `index.html` sebagai halaman awal.

## Fitur

| Fitur | Keterangan |
| --- | --- |
| Beranda | Enam foto pilihan dengan keterangan, perpindahan otomatis, geser langsung, dan panah keyboard saat foto difokuskan |
| Panorama | 24 lokasi, hotspot arah dan informasi, pilihan lokasi terhubung, reset pandangan, dan progres lokal |
| Materi | Uraian singkat per tema, foto pembesaran, catatan pengamatan, serta tautan rujukan |
| Kuis | 12 soal teks dan visual dengan umpan balik, skor, dan pembahasan |
| Audio | Narasi Bahasa Indonesia dan musik ambien opsional. Musik dijeda ketika narasi diputar |
| Aksesibilitas | Kontrol keyboard, label tombol, tabel panduan, teks narasi, dan pengaturan pengurangan gerak |

### Narasi dan Musik

Narasi menggunakan suara Bahasa Indonesia melalui Web Speech API. Pilih **Info → Putar Narasi**. Jika perangkat belum menyediakan suara Indonesia, aplikasi menampilkan pesan dan teks narasi tetap dapat dibaca. Untuk menyertakan rekaman siap putar lintas perangkat, simpan MP3 di `assets/audios/` dan daftarkan jalurnya pada `narrationFiles` di `js/audio.js` menggunakan ID tema `akses`, `sejarah`, `arsitektur`, `relief`, `arca`, atau `pelestarian`. Naskah narasi mengikuti judul dan isi materi di `js/data.js`.

Tiga trek instrumental sintetis orisinal diputar bergantian dengan volume rendah. Aplikasi mencoba memutar musik sejak Beranda dibuka dan menunggu interaksi pertama bila peramban memblokir autoplay. Tombol **Musik** tersedia di Beranda dan tur. Musik berhenti sementara saat narasi diputar dan dilanjutkan dari posisi sebelumnya saat narasi dijeda, dihentikan, atau selesai.

## Struktur

| Lokasi | Isi |
| --- | --- |
| `index.html` | Beranda, penampil panorama, dan panel tur |
| `css/` | Tata letak, animasi antarmuka, dan gaya hotspot dari referensi proyek |
| `js/data.js` | Lokasi, koneksi, koordinat hotspot, materi, foto, dan kuis |
| `js/app.js` | Pemuatan panorama, mode tampilan, panel, dan progres |
| `js/hotspots.js` | Penempatan hotspot pada kedua mode tampilan |
| `js/audio.js`, `js/quiz.js` | Narasi, musik, dan kuis |
| `assets/panoramas/` | Panorama utama 4096 × 2048 dan salinan cadangan 2048 × 1024 |
| `assets/images/`, `assets/audios/` | Dokumentasi dan musik |
| `server.cjs` | Server lokal Node.js tanpa paket tambahan |

## Dokumentasi dan Rujukan

- Pengembang proyek awal **I Gede Ikhsa Garbhacita NP (235150207111072)**, Teknik Informatika, Fakultas Ilmu Komputer, Universitas Brawijaya.
- Panorama diambil dengan HP dan 360 Photo Cam. Foto panorama, detail, dan papan informasi seluruhnya berasal dari dokumentasi pribadi proyek.
- Materi utama merujuk papan Candi Jago dari Balai Pelestarian Kebudayaan Jawa Timur dan pelat Cagar Budaya Indonesia yang terdapat di galeri.
- Bacaan pendamping dari repositori Kementerian Pendidikan dan Kebudayaan. [Relief Cerita Bersifat Hindu di Candi Jago](https://repositori.kemendikdasmen.go.id/30739/) · [Album Peninggalan Sejarah dan Purbakala](https://repositori.kemendikdasmen.go.id/7690/1/ALBUM%20PENINGGALAN%20SEJARAH%20DAN%20PURBAKALA.pdf#page=108)
- Pustaka penampil disertakan bersama teks lisensinya di `js/aframe-LICENSE.txt`. [A-Frame 1.7.0](https://aframe.io/releases/1.7.0/aframe.min.js)

Perkembangan pemugaran dijelaskan berdasarkan laporan bertanggal September dan November 2026. [Tahap kedua pemugaran](https://www.detik.com/jatim/budaya/d-8650058/pemugaran-candi-jago-malang-masuk-tahap-2) · [Pembaruan November](https://malangposcomedia.id/pemugaran-candi-jago-capai-lapisan-ke-59-ditarget-rampung-2027/)

Koneksi **Jalan Masuk · Tengah → Jalan Masuk · Tengah 02** mengikuti urutan dokumentasi. Cabang Halaman Kiri dan Halaman Kanan ditempatkan di titik Tengah. **Pintasan** melompat langsung ke foto lain dan dapat melewati titik perantara. Gerbang depan terlihat berpagar saat didokumentasikan. Tur menyediakan dua pintasan dari gerbang depan, yaitu ke sisi dalam gerbang untuk melanjutkan ke Jalan Masuk dan ke Pintu Masuk Belakang Kanan. Akses fisik yang didokumentasikan melalui pintu belakang. Akses kunjungan dapat berubah. Label tingkat mengikuti penamaan foto lapangan. Arah pandang awal serta sebagian jangkar dan koneksi samping atau antartingkat merupakan interpretasi foto. Keterangan foto relief dan artefak memakai label umum jika identitasnya belum terkonfirmasi.

