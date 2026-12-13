"use strict";

window.Tour = {};

(() => {
    const Tour = window.Tour;
    const panorama = file => "assets/panoramas/" + encodeURIComponent(file + ".jpg.jpeg");
    const detail = file => "assets/images/detail/" + encodeURIComponent(file + ".jpeg");
    const board = file => "assets/images/info/" + encodeURIComponent("WhatsApp Image 2026-12-11 at 20.18." + file + ".jpeg");

    const photos = {
        "Pos jaga": detail("Pos Jaga Situs Candi Jago"),
        "Pintu belakang kanan": detail("Situs Candi dari Pintu Masuk Belakang Kanan"),
        "Artefak sisi kanan": detail("Situs Kanan"),
        "Artefak sisi kiri": detail("Situs Kiri"),
        "Bangunan utama": detail("Situs Utama Candi Jago"),
        "Relief candi": detail("Relief Candi Jago"),
        "Relief 02": detail("Relief Candi Jago 02"),
        "Relief 03": detail("Relief Candi Jago 03"),
        "Relief 04": detail("Relief Candi Jago 04"),
        "Relief 05": detail("Relief Candi Jago 05"),
        "Batu di area pemugaran": detail("Bagian Restorasi Situs Candi Jago"),
        "Area pemugaran 02": detail("Bagian Restorasi Situs Candi Jago 02"),
        "Area pemugaran 03": detail("Bagian Restorasi Situs Candi Jago 03"),
        "Detail susunan batu": detail("(Mungkin) Bagian yang tidak dapat di Restorasi"),
        "Pintu masuk bagian atas": detail("Bagian Depan(Pintu Masuk) Lt4 Situs Utama"),
        "Sisi bagian atas": detail("Bagian Samping Lantai 5"),
        "Sisi kanan ambang pintu": detail("Gapura Kanan Lantai 5"),
        "Sisi kiri ambang pintu": detail("Gapura Kiri Lantai 5"),
        "Pandangan dari dalam": detail("View Luar Bagian Utama Lantai 5 (dari Dalam)"),
        "Pandangan ke bawah": detail("View Luar Bagian Utama Lantai 5 (dari Dalam) 02"),
        "Papan sejarah Candi Jago": board("16"),
        "Pelat Cagar Budaya Indonesia": board("33 (1)"),
        "Papan pemugaran": board("17"),
        "Denah dan riwayat": board("32"),
        "Dokumentasi foto lama": board("33"),
        "Papan dokumentasi situs": board("15"),
        "Lembar informasi lapangan": board("16 (1)"),
        "Papan dokumentasi, detail 1": board("17 (1)"),
        "Papan dokumentasi, detail 2": board("17 (2)"),
        "Papan dokumentasi, detail 3": board("19"),
        "Papan dokumentasi, detail 4": board("21"),
        "Papan dokumentasi, detail 5": board("28"),
        "Papan dokumentasi, detail 6": board("30")
    };

    Tour.gallery = Object.entries(photos).map(([title, src]) => ({title, src}));
    Tour.featured = [
        ["Bangunan utama", "Bangunan Utama", "Susunan teras batu membentuk siluet berundak. Perhatikan pita relief di bagian kaki candi."],
        ["Relief 03", "Pahatan Relief", "Foto jarak dekat memperlihatkan figur dan ornamen pada panel batu."],
        ["Artefak sisi kanan", "Artefak di Halaman Kanan", "Arca dan Fragmen Batu dapat diamati dari area halaman kanan."],
        ["Pintu masuk bagian atas", "Ambang Pintu Bagian Atas", "Tangga membawa pandangan ke ambang pintu yang masih terlihat pada bagian atas."],
        ["Batu di area pemugaran", "Dokumentasi Pemugaran", "Foto lapangan memperlihatkan blok batu yang ditata di area pemugaran."],
        ["Papan sejarah Candi Jago", "Papan Informasi Situs", "Papan ini merangkum sejarah, arsitektur, dan riwayat pemugaran Candi Jago."]
    ].map(([key, title, text]) => ({src: photos[key], title, text}));

    Tour.sources = {
        pemugaran: "https://malangposcomedia.id/pemugaran-candi-jago-capai-lapisan-ke-59-ditarget-rampung-2027/",
        tahapDua: "https://www.detik.com/jatim/budaya/d-8650058/pemugaran-candi-jago-malang-masuk-tahap-2",
        relief: "https://repositori.kemendikdasmen.go.id/30739/",
        history: "https://repositori.kemendikdasmen.go.id/7690/1/ALBUM%20PENINGGALAN%20SEJARAH%20DAN%20PURBAKALA.pdf#page=108"
    };

    Tour.topics = {
        gerbangDepan: {
            narration: "Coba lihat pagar di depanmu. Di sebelahnya ada akses rumah warga. Saat foto ini diambil, pengunjung masuk lewat pintu belakang kanan. Di tur, kamu bisa memilih panah di pagar untuk melihat sisi dalam gerbang, atau langsung menuju pintu belakang kanan.",
            title: "Gerbang Depan dan Akses Sementara",
            text: "Di panorama ini, gerbang depan terlihat berpagar dan berdampingan dengan rumah warga. Pada dokumentasi kunjungan, akses masuk menggunakan Pintu Masuk Belakang Kanan. Di tur, pilih pintasan di pagar untuk melihat sisi dalam gerbang dan meneruskan perjalanan ke Jalan Masuk.",
            detail: ["Jalur di depan pagar juga bersinggungan dengan akses rumah warga. Panah ke sisi dalam gerbang dan panah menuju Pintu Masuk Belakang Kanan adalah pintasan antarfoto. Untuk kunjungan langsung, ikuti penunjuk dan arahan penjaga di lokasi karena akses dapat berubah."],
            photos: ["Pintu belakang kanan", "Pos jaga"]
        },
        gerbangBelakang: {
            narration: "Di sebelah bangunan jaga, terlihat jalur yang dipakai untuk masuk ketika foto ini diambil. Kalau ingin melihat bagian belakang candi, ikuti jalur dekat pos. Jalur berpaving di samping candi membawa kamu ke sisi kiri bangunan utama.",
            title: "Pintu Masuk Belakang Kanan",
            text: "Gerbang belakang kanan menjadi akses masuk pada dokumentasi tur selama pekerjaan pemugaran. Dari sini terlihat jalur di samping bangunan jaga dan halaman di sisi candi.",
            detail: ["Di panorama ini, ikuti jalur dekat pos untuk menuju Bangunan Utama bagian belakang. Panah di jalur berpaving di samping candi menuju Bangunan Utama · Kiri. Posisi gerbang dalam tur merekam kondisi saat pengambilan foto."],
            photos: ["Pintu belakang kanan", "Pos jaga"]
        },
        koridor: {
            narration: "Sekarang kamu berada di sisi dalam gerbang. Ikuti jalur berpaving di antara pagar dan tanaman. Dari sini, jalurnya membawa kamu ke halaman dan memberi pandangan yang makin terbuka ke arah candi.",
            title: "Koridor di Dalam Gerbang",
            text: "Panorama ini menghadap jalur berpaving di antara pagar dan tanaman. Dari sisi dalam gerbang, jalur ini berlanjut ke Jalan Masuk dan halaman situs.",
            detail: ["Saat gerbang depan tertutup, titik ini tetap bisa dilihat dalam tur. Akses kunjungan yang didokumentasikan berada di Pintu Masuk Belakang Kanan."],
            photos: ["Pintu belakang kanan"]
        },
        orientasi: {
            narration: "Perhatikan bagaimana jalur berpaving membelok di sekitar bangunan. Dari halaman depan, kamu bisa melihat bentuk candi secara keseluruhan. Kalau mendekat dari sisi kanan atau kiri, coba cari sambungan batu dan deretan pahatan yang sulit terlihat dari kejauhan.",
            title: "Jalur Mengelilingi Bangunan Utama",
            text: "Dari Jalan Masuk Tengah 02, tampak jalur berpaving yang membelok mengitari bangunan utama. Beberapa panah membawa langsung ke sudut pandang sisi depan, kanan, kiri, dan bagian belakang.",
            detail: ["Gunakan Halaman Depan untuk melihat fasad dari jarak yang lebih lebar. Dari sisi bangunan, posisi kamera yang lebih dekat memperlihatkan sambungan batu, baris pahatan, dan kondisi tepi teras."],
            photos: ["Bangunan utama", "Relief candi"]
        },
        halaman: {
            narration: "Pandang melewati batu bundar di depanmu. Kaki candi tampak seperti susunan teras yang makin kecil ke atas. Coba bandingkan bentuknya dengan foto lama pada papan informasi, lalu perhatikan undakan mana yang paling mudah dikenali dari kedua gambar.",
            title: "Halaman Depan dan Bangunan Utama",
            text: "Dari halaman depan, profil candi terlihat di balik unsur batu bundar di latar depan. Perhatikan bagaimana susunan kaki candi membentuk undakan yang mengecil ke atas.",
            detail: ["Bandingkan bentuk teras pada panorama dengan foto lama di papan informasi. Dari halaman, arah menuju bangunan mengambil jalur berpaving yang mengitari unsur batu di depan kamera."],
            photos: ["Bangunan utama", "Dokumentasi foto lama", "Papan sejarah Candi Jago"]
        },
        batuPemugaran: {
            narration: "Di dekat pagar, kamu bisa melihat beberapa unsur batu yang didokumentasikan di area pemugaran. Perhatikan sisi yang rata dan bagian yang bentuknya lebih rumit. Catatan pemugaran diperlukan untuk mengetahui fungsi dan letak asli setiap batu.",
            title: "Batu di Area Pemugaran",
            text: "Unsur batu yang terlihat di dekat pagar terdokumentasi di area pemugaran Candi Jago. Foto ini memperlihatkan bentuk serta letaknya saat pengambilan gambar.",
            detail: ["Dokumentasi memperlihatkan beberapa unsur dan blok batu di area kerja. Fungsi dan posisi asli setiap unsur memerlukan identifikasi berdasarkan catatan pemugaran."],
            photos: ["Area pemugaran 03", "Batu di area pemugaran"],
            references: ["tahapDua"]
        },
        strukturBelakang: {
            narration: "Kalau kamu menoleh ke dinding belakang, tampak perancah dan blok batu di sekitar area kerja. Laporan tahap kedua mencatat penataan blok andesit pengganti pada bagian tubuh candi. Bandingkan permukaan blok di foto dengan batu yang sudah tersusun di dinding.",
            title: "Struktur Belakang dalam Pemugaran",
            text: "Di sisi belakang, perancah terlihat di sekitar dinding batu dan area kerja. Dokumentasi lapangan memperlihatkan blok pengganti di dekat struktur candi.",
            detail: ["Menurut laporan September 2026, tahap kedua mencakup bagian tubuh candi. Tim menata blok andesit pengganti pada susunan yang dipugar. Bentuk blok dan perancah dapat dibandingkan lewat foto dokumentasi."],
            photos: ["Batu di area pemugaran", "Area pemugaran 02", "Area pemugaran 03"],
            references: ["tahapDua", "pemugaran"]
        },
        teras2: {
            narration: "Coba ikuti selasar batu ini dengan pandanganmu. Di sisi dalam, ada dasar dinding yang menonjol dan pita relief di atasnya. Saat menoleh ke luar, perhatikan bagaimana posisi teras ini membuat halaman di bawah terlihat lebih jauh.",
            title: "Selasar dan Pahatan Lantai 2",
            text: "Di sudut pandang ini, selasar batu mengitari dinding yang dihiasi pita relief. Pandangan ke luar dari teras membantu melihat hubungan antara bangunan bertingkat dan halaman di bawahnya.",
            detail: ["Amati perbedaan antara bidang lantai yang rata, profil batu yang menonjol di dasar dinding, dan panel pahatan di atasnya. Panah samping mengikuti selasar. Panah menuju lantai tiga berada di tengah pandangan depan."],
            photos: ["Relief candi", "Relief 02", "Relief 03", "Bangunan utama"]
        },
        teras3: {
            narration: "Dari selasar ini, kamu bisa mengamati tubuh candi dari dekat. Coba cari perbedaan antara bidang berpahat dan susunan blok yang tampak lebih terang. Dokumentasi pemugaran mencatat pekerjaan hingga dinding bilik dan ambang pintu.",
            title: "Lantai 3 dan Bagian Tubuh Candi",
            text: "Dari lantai tiga, bagian tubuh candi dan bidang selasar terlihat dari dekat. Pada foto tur, beberapa bagian menampakkan blok batu yang lebih terang dan perlengkapan pekerjaan.",
            detail: ["Laporan November 2026 menyebut pekerjaan pada susunan batu hingga dinding bilik dan ambang pintu. Lihat perbedaan antara area yang menampilkan pahatan dan bidang dengan susunan batu pengganti. Label lantai mengikuti nama dokumentasi tur."],
            photos: ["Pintu masuk bagian atas", "Sisi bagian atas", "Detail susunan batu"],
            references: ["pemugaran"]
        },
        sejarah: {
            narration: "Kalau kamu melihat papan informasi di situs, kamu akan menjumpai nama Jajaghu. Kakawin Nagarakretagama mengaitkan candi ini dengan pendharmaan Wisnuwardhana dari Singhasari. Beberapa dasawarsa kemudian, prasasti Manjusri dari tahun seribu tiga ratus empat puluh tiga memberi petunjuk tentang pekerjaan Adityawarman pada masa Majapahit. Coba bandingkan foto lama dengan panorama untuk melihat bagian candi yang masih bisa kamu kenali.",
            title: "Sejarah Candi Jago",
            text: "Candi Jago berada di Desa Tumpang, Kabupaten Malang. Menurut papan informasi situs, Nagarakretagama menyebut candi ini sebagai tempat pendharmaan Wisnuwardhana dari Singhasari. Prasasti Manjusri tahun 1343 menjadi rujukan renovasi pada masa Majapahit oleh Adityawarman.",
            detail: ["Pelat Cagar Budaya di lokasi menyebut nama Jajaghu dan mengaitkan pendirian candi dengan Kertanegara untuk menghormati Wisnuwardhana. Prasasti Manjusri memberi penanda waktu untuk pekerjaan pada masa Majapahit, beberapa dasawarsa sesudah masa Singhasari.","Foto lama pada papan informasi memperlihatkan perubahan kondisi candi dari waktu ke waktu. Bandingkan bentuk bertingkat di foto lama dengan teras dan ambang pintu pada panorama."],
            photos: ["Papan sejarah Candi Jago", "Pelat Cagar Budaya Indonesia", "Dokumentasi foto lama"]
        },
        relief: {
            narration: "Melihat relief itu mirip mengikuti cerita lewat sederet gambar. Mulailah dari satu panel, lalu amati perubahan pose, tokoh, dan hiasan ketika pandanganmu bergeser ke panel berikutnya. Papan di situs menyebut beberapa kisah, termasuk Tantri dan Arjunawiwaha. Gunakan foto dekat untuk mengamati pahatannya, karena identitas adegan pada tiap foto masih perlu dipastikan.",
            title: "Relief pada Kaki Candi",
            text: "Papan informasi situs mencatat adegan Tantri, Kunjarakarna, Parthayajna, Arjunawiwaha, dan Kresnayana pada sisi kaki candi. Perbesar foto untuk mengamati figur dan susunan panel.",
            detail: ["Relief naratif menyampaikan cerita lewat rangkaian adegan. Dalam foto dekat, perhatikan perubahan tokoh, pose, dan ornamen dari satu bidang batu ke bidang berikutnya.","Papan situs mencatat kisah-kisah dengan latar Hindu dan Buddha. Publikasi BPCB Jawa Timur membahas relief naratif Hindu sebagai bacaan pendamping. Foto detail tur digunakan untuk mengamati bentuk pahatan; identitas adegan pada setiap foto belum dipastikan."],
            photos: ["Relief candi", "Relief 02", "Relief 03", "Relief 04", "Relief 05", "Papan sejarah Candi Jago"]
        },
        arca: {
            narration: "Coba bandingkan artefak di halaman kanan dan kiri. Kamu bisa mulai dari bentuk, permukaan, dan bagian yang masih utuh. Papan situs membahas arca seperti Amoghapasa Awalokiteswara dan Manjusri dalam konteks tinggalan Candi Jago. Untuk menetapkan nama arca pada tiap foto, kita perlu keterangan objek yang lebih spesifik.",
            title: "Arca dan Fragmen Batu",
            text: "Papan informasi menyebut Amoghapasa Awalokiteswara beserta pengikutnya dan Manjusri dalam pembahasan tinggalan Candi Jago. Foto detail menunjukkan artefak di sisi kanan dan kiri halaman. Nama tokoh yang disebut papan merupakan konteks situs. Identitas objek pada masing-masing foto belum terkonfirmasi.",
            detail: ["Pelat informasi menempatkan Candi Jago dalam konteks Siwa-Buddha pada masa Singhasari. Papan situs menyebut arca Amoghapasa Awalokiteswara dan Manjusri sebagai bagian dari tinggalan yang dibahas.","Foto dari kedua sisi halaman memperlihatkan objek batu dengan bentuk dan letak yang berbeda. Gunakan foto untuk membandingkan permukaan, ukuran relatif, dan bagian yang masih utuh."],
            photos: ["Artefak sisi kanan", "Artefak sisi kiri", "Papan sejarah Candi Jago"]
        },
        arsitektur: {
            narration: "Lihat bagaimana kaki candi tersusun dari teras yang mengecil ke atas. Menurut papan informasi, bangunan dari batu andesit ini menghadap ke barat, dan kakinya memiliki tiga tingkat. Saat mendekati bagian atas lewat panorama, coba lihat ambang pintu dan arah pandang kembali ke halaman.",
            title: "Arsitektur Berundak",
            text: "Menurut papan informasi, Candi Jago dibangun dari batu andesit dan menghadap ke barat. Kaki bangunannya berundak tiga tingkat. Dua anak tangga menghubungkan antartingkat, sedangkan bagian badan yang tersisa mencakup ambang pintu.",
            detail: ["Dalam dokumentasi tur, beberapa sudut pandang berada di selasar yang mengelilingi tubuh bangunan. Papan menjelaskan orientasi bangunan terhadap barat serta susunan kaki berundak. Label lantai pada tur mengikuti nama panorama lapangan.","Dekat bagian atas, ambang pintu dan susunan batu di sekelilingnya terlihat dari beberapa sudut. Foto dari dalam memperlihatkan arah pandangan kembali ke halaman."],
            photos: ["Bangunan utama", "Pintu masuk bagian atas", "Sisi bagian atas", "Sisi kanan ambang pintu", "Sisi kiri ambang pintu", "Pandangan dari dalam", "Pandangan ke bawah", "Papan sejarah Candi Jago"]
        },
        pelestarian: {
            narration: "Perancah dan blok batu di sekitar candi merekam pekerjaan yang berlangsung saat situs difoto. Papan informasi mencatat kajian kerusakan struktur pada tahun dua ribu lima belas, lalu pekerjaan pemugaran pada kaki candi pada tahun dua ribu dua puluh lima. Dokumentasi tahap berikutnya menunjukkan pekerjaan pada tubuh candi. Coba lihat foto lama dan foto pemugaran secara berdampingan untuk memahami perubahan yang dicatat.",
            title: "Pemugaran dan Pelestarian",
            text: "Papan informasi mencatat kajian teknis kerusakan struktur pada 2015 dan pemugaran oleh Balai Pelestarian Kebudayaan Wilayah XI pada 2025. Lihat foto dokumentasi untuk mengamati susunan batu, perancah, dan kondisi situs saat pengambilan gambar.",
            detail: ["Pekerjaan yang terdokumentasi dimulai pada 2025 pada bagian kaki candi. Laporan September 2026 mencatat tahap kedua yang menangani bagian tubuh candi. Pada November 2026, tim masih mengerjakan susunan batu menuju bagian bilik dan ambang pintu.","Papan dekat area belakang merekam riwayat pemugaran melalui foto dan denah. Di sekitar candi, perancah, material, dan susunan batu pada panorama memperlihatkan kondisi ketika dokumentasi diambil."],
            references: ["pemugaran", "tahapDua"],
            photos: ["Papan pemugaran", "Denah dan riwayat", "Batu di area pemugaran", "Area pemugaran 02", "Area pemugaran 03", "Detail susunan batu"]
        },
        akses: {
            narration: "Perhatikan jalur yang menanjak di sisi tembok. Arahnya menuju gerbang depan Candi Jago, yang berada dekat dengan lingkungan warga Tumpang. Saat panorama ini diambil, akses kunjungan diarahkan ke pintu belakang kanan. Ikuti panah untuk melihat situasinya dari dekat.",
            title: "Akses Menuju Situs",
            text: "Dari Jalan Raya, jalur menanjak di sisi tembok mengarah ke gerbang depan situs. Panorama ini memperlihatkan hubungan situs dengan jalan lingkungan di Tumpang.",
            detail: ["Panorama Jalan Raya menghadap jalan menanjak di sisi tembok menuju gerbang depan. Gerbang depan terlihat berpagar pada dokumentasi. Rute masuk yang direkam beralih ke Pintu Masuk Belakang Kanan."],
            photos: ["Pos jaga", "Pintu belakang kanan"]
        }
    };

    // u dan v adalah pecahan posisi dari tepi kiri dan atas foto asli.
    // Setiap jalur punya dua jangkar karena arah pandang tiap foto berbeda.
    const scene = (id, title, file, u, topic, infoU, infoV = .48) => ({
        id, title, src: "assets/panoramas/" + id + ".jpg", original: panorama(file), u, topic, infoU, infoV, routes: []
    });

    Tour.scenes = [
        scene("raya", "Jalan Raya", "Jalan_Raya_Masuk_Menuju_Candi_Jago_", 0.218, "akses", 0.227, 0.533),
        scene("gerbang", "Pintu Masuk", "Pintu_Masuk_Candi_Jago", 0.207, "gerbangDepan", 0.204, 0.473),
        scene("gerbang-01", "Pintu Masuk 01", "Pintu_Masuk_Candi_Jago_01", 0.288, "koridor", 0.297, 0.502),
        scene("masuk", "Jalan Masuk", "Jalan_Masuk_Candi_Jago", 0.242, "sejarah", 0.228, 0.446),
        scene("tengah", "Jalan Masuk · Tengah", "Jalan_Masuk_Candi_Jago_(Tengah)", 0.231, "sejarah", 0.209, 0.437),
        scene("tengah-02", "Jalan Masuk · Tengah 02", "Jalan_Masuk_Candi_Jago_(Tengah_02)", 0.249, "orientasi", 0.253, 0.444),
        scene("halaman", "Halaman Depan", "Situs_Tengah_Depan_Bangunan_Utama", 0.242, "halaman", 0.25, 0.528),
        scene("halaman-kanan", "Halaman Kanan", "Situs_Kanan_Candi_Jago", .21, "arca", .21, .478),
        scene("halaman-kiri", "Halaman Kiri", "Situs_Kiri_Candi_Jago", .23, "arca", .23),
        scene("depan", "Bangunan Utama · Depan", "Situs_Utama_Bagian_Depan_", 0.225, "arsitektur", 0.222, 0.458),
        scene("kanan", "Bangunan Utama · Kanan", "Situs_Utama_Bagian_Kanan", 0.34, "relief", 0.23, 0.438),
        scene("kiri", "Bangunan Utama · Kiri", "Situs_Utama_Bagian_Kiri", 0.187, "relief", 0.29, 0.442),
        scene("belakang", "Bangunan Utama · Belakang", "Situs_Utama_Bagian_Belakang", 0.263, "pelestarian", 0.335, 0.476),
        scene("teras-2-depan", "Lantai 2 · Depan", "Bagian_Depan_Lt_2_Atas_Situs_Utama", 0.225, "teras2", 0.228, 0.441),
        scene("teras-2-kanan", "Lantai 2 · Kanan", "Bagian_Kanan_Lt_2_Situs_Utama", 0.343, "relief", 0.234, 0.422),
        scene("teras-2-kiri", "Lantai 2 · Kiri", "Bagian_Kiri_Lt_2_Situs_Utama", 0.365, "relief", 0.252, 0.43),
        scene("teras-2-belakang", "Lantai 2 · Belakang", "Bagian_Belakang_Lt_2_Situs_Utama", 0.302, "teras2", 0.188, 0.424),
        scene("teras-3-depan", "Lantai 3 · Depan", "Bagian_Depan_Lt_3_Situs_Utama", 0.225, "teras3", 0.225, 0.406),
        scene("teras-3-kanan", "Lantai 3 · Kanan", "Bagian_Kanan_Lt_3_Situs_Utama", 0.363, "relief", 0.237, 0.437),
        scene("teras-3-kiri", "Lantai 3 · Kiri", "Bagian_Kiri_Lt_3_Situs_Utama", 0.356, "teras3", 0.236, 0.442),
        scene("teras-3-belakang", "Lantai 3 · Belakang", "Bagian_Belakang_Lt_3_Situs_Utama", 0.303, "pelestarian", 0.232, 0.44),
        scene("teras-4", "Lantai 4 · Pintu Masuk", "Bagian_Depan_(Pintu_Masuk)_Lt4_Situs_Utama", .25, "arsitektur", .24, .43),
        scene("teras-5", "Lantai 5 · Bagian Dalam", "Bagian_Atas_Dalam_(Utama)_Lt5_Situs_Utama", .73, "arsitektur", .75, .49),
        scene("gerbang-belakang", "Pintu Masuk Belakang Kanan", "Pintu_Masuk_Kanan_Belakang_Candi_Jago", 0.212, "gerbangBelakang", 0.136, 0.483)
    ];

    Tour.byId = Object.fromEntries(Tour.scenes.map(item => [item.id, item]));
    function link(a, b, u, reverseU, dir = "up", reverseDir = "down", v = .62, reverseV = .62) {
        Tour.byId[a].routes.push({to: b, u, v, dir});
        Tour.byId[b].routes.push({to: a, u: reverseU, v: reverseV, dir: reverseDir});
    }

    // Akses fisik pada foto dan pintasan tur memakai jangkar masing-masing.
    function shortcut(from, to, u, v, dir) {
        Tour.byId[from].routes.push({to, u, v, dir, virtual: true});
    }

    link("raya", "gerbang", .219, .707, "up", "down", .616, .648);
    shortcut("gerbang", "gerbang-01", .206, .565, "up");
    shortcut("gerbang", "gerbang-belakang", .468, .605, "left");
    shortcut("gerbang-01", "gerbang", .766, .555, "down");
    link("gerbang-01", "masuk", .289, .771);
    link("masuk", "tengah", .255, .731);
    link("tengah", "tengah-02", .235, .797, "up", "down", .62, .634);
    link("tengah", "halaman-kiri", .815, .744, "right", "right", .734, .624);
    link("tengah", "halaman-kanan", .542, .719, "left", "up", .644, .632);
    link("tengah-02", "halaman", .086, .710, "up", "down", .615, .642);
    shortcut("tengah-02", "teras-2-depan", .296, .549, "up");
    shortcut("tengah-02", "depan", .113, .697, "up");
    shortcut("tengah-02", "kiri", .081, .535, "left");
    shortcut("tengah-02", "kanan", .499, .632, "right");
    shortcut("tengah-02", "belakang", .053, .713, "left");
    link("halaman", "depan", .157, .687, "up", "down", .626, .628);
    link("depan", "kanan", .449, .984, "right", "left", .622, .635);
    link("depan", "kiri", .071, .538, "left", "right", .620, .634);
    link("kanan", "belakang", .458, .824, "up", "right", .620, .659);
    link("kiri", "belakang", .081, .297, "up", "left", .620, .658);
    shortcut("kanan", "gerbang-belakang", .452, .705, "right");
    shortcut("kiri", "gerbang-belakang", .077, .706, "left");
    link("belakang", "gerbang-belakang", .314, .151, "up", "up", .59, .651);
    shortcut("gerbang-belakang", "kiri", .351, .541, "right");
    shortcut("gerbang-belakang", "gerbang", .614, .660, "down");

    link("depan", "teras-2-depan", .234, .712, "up", "down", .581, .721);
    link("teras-2-depan", "teras-2-kanan", .341, .946, "right", "left", .584, .629);
    link("teras-2-depan", "teras-2-kiri", .115, .489, "left", "right", .584, .644);
    link("teras-2-kanan", "teras-2-belakang", .454, .947, "right", "right", .627, .641);
    link("teras-2-kiri", "teras-2-belakang", .975, .456, "left", "left", .636, .638);
    link("teras-2-depan", "teras-3-depan", .225, .675, "up", "down", .574, .696);
    link("teras-3-depan", "teras-3-kanan", .338, .976, "right", "left", .584, .637);
    link("teras-3-depan", "teras-3-kiri", .118, .486, "left", "right", .583, .639);
    link("teras-3-kanan", "teras-3-belakang", .503, .937, "right", "right", .638, .639);
    link("teras-3-kiri", "teras-3-belakang", .961, .423, "left", "left", .646, .664);
    link("teras-3-depan", "teras-4", .235, .75, "up", "down", .548);
    link("teras-4", "teras-5", .25, .73, "up", "down", .50, .54);

    Tour.byId.belakang.extraInfo = [
        {topic: "strukturBelakang", u: .095, v: .453},
        {topic: "batuPemugaran", u: .404, v: .587}
    ];

    Tour.questions = [
        ["Siapa yang diperingati melalui pendharmaan di Candi Jago?", ["Wisnuwardhana", "Hayam Wuruk", "Airlangga"], 0, "Papan situs merujuk Nagarakretagama untuk pendharmaan Wisnuwardhana.", "sejarah"],
        ["Apa bahan utama bangunan Candi Jago?", ["Bata merah", "Batu andesit", "Marmer"], 1, "Papan informasi menyebut batu andesit sebagai bahan bangunan.", "arsitektur"],
        ["Ke arah mana bangunan utama menghadap?", ["Utara", "Timur", "Barat"], 2, "Arah hadap yang dicatat pada papan informasi adalah barat.", "arsitektur"],
        ["Kisah mana yang disebut pada daftar relief Candi Jago?", ["Kunjarakarna", "Sangkuriang", "Malin Kundang"], 0, "Kunjarakarna tercantum pada daftar relief di papan informasi.", "relief"],
        ["Tahun berapa pemugaran oleh BPK Wilayah XI disebut pada papan situs?", ["1343", "2025", "2015"], 1, "Papan mencatat kajian teknis pada 2015 dan pemugaran pada 2025.", "pelestarian"],
        ["Candi Jago berada di kecamatan mana?", ["Tumpang", "Singosari", "Kepanjen"], 0, "Candi Jago berada di Desa Tumpang, Kabupaten Malang.", "sejarah"],
        ["Siapa yang dikaitkan dengan renovasi masa Majapahit pada papan situs?", ["Wisnuwardhana", "Adityawarman", "Ken Arok"], 1, "Papan situs merujuk Prasasti Manjusri tahun 1343 untuk renovasi oleh Adityawarman.", "sejarah"],
        ["Berapa tingkat pada kaki candi menurut papan informasi?", ["Dua", "Tiga", "Lima"], 1, "Papan menjelaskan kaki candi berundak tiga tingkat.", "arsitektur"],
        ["Apa yang diperlihatkan dalam foto ini?", ["Relief pada batu", "Papan sejarah", "Pos jaga"], 0, "Figur dan ornamen terlihat pada permukaan panel batu yang dipahat.", "relief", {photo: "Relief 03", alt: "Foto jarak dekat permukaan batu berukir"}],
        ["Foto mana yang memperlihatkan ambang pintu pada bagian atas bangunan?", ["Artefak sisi kiri", "Pintu masuk bagian atas", "Pos jaga"], 1, "Foto ambang pintu memperlihatkan bukaan pintu di atas tangga batu.", "arsitektur", {choices: true}],
        ["Apa yang terlihat di dalam foto ini?", ["Artefak di halaman kanan", "Tangga menuju ambang pintu", "Blok batu yang ditata di area pemugaran"], 2, "Susunan blok batu tersebut didokumentasikan di area pemugaran.", "pelestarian", {photo: "Batu di area pemugaran", alt: "Deretan blok batu di depan pagar"}],
        ["Manakah foto papan sejarah yang memuat ringkasan tentang Candi Jago?", ["Pandangan dari dalam", "Artefak sisi kanan", "Papan sejarah Candi Jago"], 2, "Papan sejarah berjudul Candi Jago dan memuat uraian tentang situs.", "sejarah", {choices: true}]
    ];
})();





