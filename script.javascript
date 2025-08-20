const questions = [
    {
        question: "ICAO Annex 17 mengatur tentang ….",
        options: ["Aerodromes", "Heliport", "Security", "Avation Security Manual"],
        answer: "Security"
    },
    {
        question: "Penerbangan sipil diatur dalam undang - undang …",
        options: ["1 Tahun 2009", "22 Tahun 2009", "17 Tahun 2008", "23 Tahun 2007"],
        answer: "1 Tahun 2009"
    },
    {
        question: "Program Keamanan Penerbangan Nasional diatur dalam..",
        options: ["PM 80 Tahun 2017", "PM 51 Tahun 2020", "KM 211 Tahun 2020", "PM 137 Tahun 2015"],
        answer: "KM 211 Tahun 2020"
    },
    {
        question: "Dokumen tertulis yang memuat peraturan, prosedur dan langkah - langkah pengamanan yang diambil untuk melindungi penerbangan dari tindakan melawan hukum., merupakan pengertian dari ….",
        options: ["Program Keamanan Penerbangan Nasional", "Program Keamanan Bandar Udara", "Program Keamanan Angkutan Udara", "Program Keamanan Navigasi Penerbangan"],
        answer: "Program Keamanan Penerbangan Nasional"
    },
    {
        question: "Manakah dari pilihan berikut yang wajib memiliki program keamanan penerbangan …",
        options: ["Bandar Udara", "Airlines", "Penyelenggara Navigasi Penerbangan", "Jawaban A, B, dan C benar"],
        answer: "Jawaban A, B, dan C benar"
    },
    {
        question: "Kawasan di daratan dan/atau perairan dengan batas - batas tertentu yang digunakan sebagai tempat pesawat udara mendarat dan lepas landas, naik turun penumpang, bongkar muat barang, dan tempat perpindahan intra dan antarmoda transportasi, yang dilengkapi dengan fasilitas keselamatan dan Keamanan Penerbangan, serta fasilitas pokok dan fasilitas penunjang lainnya, merupakan pengertian dari…",
        options: ["Bandar Udara", "Heliport", "Lapangan terbang", "Helideck"],
        answer: "Bandar Udara"
    },
    {
        question: "Apron adalah…",
        options: [
            "suatu area bandar udara di darat yang telah ditentukan untuk mengakomodasi pesawat udara dengan tujuan naik turun penumpang, bongkar muat kargo, penumpang, surat, pengisian bahan bakar, parkir, atau pemeliharaan pesawat udara.",
            "bagian dari bandar udara yang digunakan untuk lepas landas (take - off), pendaratan (landing) dan taxiing pesawat udara.",
            "kawasan di daratan dan/atau perairan dengan batas - batas tertentu yang hanya digunakan sebagai tempat pesawat udara mendarat dan lepas landas",
            "bagian dari bandar udara yang dipergunakan sebagai tempat pemeliharaan atau pekerjaan pembangunan/konstruksi yang sedang berjalan yang dapat membahayakan keselamatan operasi pesawat udara"
        ],
        answer: "suatu area bandar udara di darat yang telah ditentukan untuk mengakomodasi pesawat udara dengan tujuan naik turun penumpang, bongkar muat kargo, penumpang, surat, pengisian bahan bakar, parkir, atau pemeliharaan pesawat udara."
    },
    {
        question: "Daerah pergerakan pesawat udara (movement area) adalah..",
        options: [
            "bagian bandar udara yang digunakan untuk lepas landas (take - off), mendarat (landing) dan taxiing pesawat udara, yang terdiri dari daerah manuver dan apron.",
            "bagian dari bandar udara yang digunakan untuk lepas landas (take - off), pendaratan (landing) dan taxiing pesawat udara, tidak termasuk apron.",
            "bagian dari bandar udara yang dipergunakan sebagai tempat pemeliharaan atau pekerjaan pembangunan/konstruksi yang sedang berjalan yang dapat membahayakan keselamatan operasi pesawat udara.",
            "area bandar udara di darat yang telah ditentukan untuk mengakomodasi pesawat udara dengan tujuan naik turun penumpang, bongkar muat kargo, penumpang, surat, pengisian bahan bakar, parkir, atau pemeliharaan pesawat udara"
        ],
        answer: "bagian dari bandar udara yang digunakan untuk lepas landas (take - off), pendaratan (landing) dan taxiing pesawat udara, tidak termasuk apron."
    },
    {
        question: "Berikut ini yang bukan merupakan fasilitas sisi udara bandar udara adalah…",
        options: ["Area lapor diri (check in area)", "Apron (ramp)", "Hangar", "R.E.S.A"],
        answer: "Area lapor diri (check in area)"
    },
    {
        question: "Berikut ini adalah definisi sabotase menurut program keamanan penerbangan nasional adalah…",
        options: [
            "suatu ancaman lisan atau tulisan dari seseorang yang tidak diketahui atau sebaliknya, yang menyarankan atau menyatakan, apakah benar atau tidak, bahwa keselamatan dari sebuah pesawat udara yang dalam penerbangan atau di darat, atau bandar udara atau fasilitas penerbangan, atau seseorang mungkin dalam bahaya",
            "suatu tindakan pengrusakan atau penghilangan terhadap harta benda, yang dapat mengancam atau menyebabkan terjadinya tindakan melawan hukum pada penerbangan dan fasilitasnya.",
            "Jawaban A dan B benar",
            "Jawaban A, B, dan C salah."
        ],
        answer: "suatu tindakan pengrusakan atau penghilangan terhadap harta benda, yang dapat mengancam atau menyebabkan terjadinya tindakan melawan hukum pada penerbangan dan fasilitasnya."
    },
    {
        question: "Daerah steril adalah…",
        options: [
            "daerah di antara tempat pemeriksaan penumpang atau tempat pemeriksaan keamanan dan Pesawat Udara, yang mana aksesnya dikendalikan secara ketat.",
            "daerah tertentu di area fasilitas navigasi penerbangan dimana setiap orang yang masuk dilakukanlangkah - langkah pengendalian keamanan.",
            "daerah di Bandar Udara dan gedung-gedung dimana penumpang dan non-penumpang mempunyai akses tanpa batas.",
            "daerah pergerakan di Bandar Udara, termasuk daerah sekitarnya dan gedung-gedung atau bagiannya dimana akses masuk daerah tersebut dikendalikan"
        ],
        answer: "daerah di antara tempat pemeriksaan penumpang atau tempat pemeriksaan keamanan dan Pesawat Udara, yang mana aksesnya dikendalikan secara ketat."
    },
    {
        question: "Daerah terbatas (restricted area) adalah…",
        options: [
            "daerah di antara tempat pemeriksaan penumpang atau tempat pemeriksaan keamanan dan Pesawat Udara, yang mana aksesnya dikendalikan secara ketat.",
            "daerah tertentu di area fasilitas navigasi penerbangan dimana setiap orang yang masuk dilakukan langkah - langkah pengendalian keamanan.",
            "daerah di Bandar Udara dan gedung-gedung dimana penumpang dan non-penumpang mempunyai akses tanpa batas.",
            "daerah pergerakan di Bandar Udara, termasuk daerah sekitarnya dan gedung-gedung atau bagiannya dimana akses masuk daerah tersebut"
        ],
        answer: "daerah tertentu di area fasilitas navigasi penerbangan dimana setiap orang yang masuk dilakukan langkah - langkah pengendalian keamanan."
    },
    {
        question: "Lisensi adalah …",
        options: [
            "surat izin yang diberikan kepada seseorang yang telah memenuhi persyaratan tertentu untuk melakukan pekerjaan di bidangnya dalam jangka waktu tertentu.",
            "tanda bukti kewenangan Personel Fasilitas Keamanan Penerbangan untuk melakukan penilaian dalam pemeliharaan dan pengujian fungsi jenis peralatan Keamanan Penerbangan.",
            "tanda bukti kewenangan yang diberikan kepada seseorang yang telah memenuhi persyaratan tertentu untuk melakukan penilaian dalam pemeliharaan dan pengujian fungsi jenis peralatan Keamanan Penerbangan.",
            "tanda bukti kewenangan yang diberikan kepada seseorang yang telah memenuhi persyaratan tertentu untuk melakukan pekerjaan di bidangnya dalam jangka waktu tertentu."
        ],
        answer: "surat izin yang diberikan kepada seseorang yang telah memenuhi persyaratan tertentu untuk melakukan pekerjaan di bidangnya dalam jangka waktu tertentu."
    },
    {
        question: "Berikut ini adalah daerah keamanan terbatas pada bandar udara kecuali …",
        options: ["Daerah service road", "Hangar.", "Baggage make up area.", "Halaman parkir kendaraan bermotor"],
        answer: "Halaman parkir kendaraan bermotor"
    },
    {
        question: "Berikut ini adalah kategori dari barang - barang dilarang (prohibited item), kecuali…",
        options: ["alat peledak (explosive device)", "senjata (weapon);", "alat - alat berbahaya (dangerous devices);", "bahan cairan"],
        answer: "bahan cairan"
    },
    {
        question: "Pada pilihan di bawah ini adalah tempat - tempat tertentu di bandar udara yang tidak diperbolehkan untuk mengambil foto, kecuali..",
        options: ["tempat pemeriksaan keamanan penerbangan;", "tempat pengendalian keamanan penerbangan;", "check in counter;", "tempat pelayanan kepabeanan"],
        answer: "check in counter;"
    },
    {
        question: "Berikut ini adalah prosedur perlindungan daerah steril, kecuali…",
        options: [
            "Daerah Steril yang berupa ruangan harus dilindungi dengan pembatas fisik yang nyata untuk mencegah disusupkanya barang dilarang.",
            "Daerah Steril yang digunakan untuk kegiatan konsesioner tidak perlu dilakukan pengendalian namun harus dibuat prosedur langkah - langkah keamanan.",
            "Daerah Steril harus dilindungi, dikendalikan dan diawasi oleh personel keamanan bandar udara;",
            "Untuk masuk ke Daerah Steril, setiap orang harus memiliki izin masuk yang sah dan dilakukan pemeriksaan keamanan."
        ],
        answer: "Untuk masuk ke Daerah Steril, setiap orang harus memiliki izin masuk yang sah dan dilakukan pemeriksaan keamanan."
    },
    {
        question: "Berikut ini adalah perlindungan area lapor diri (check in area) kecuali ….",
        options: ["Patroli;", "Mendirikan posko reaksi cepat;", "pemasangan peralatan pemantau lalu lintas orang (CCTV)", "pemberian informasi budaya keamanan"],
        answer: "Mendirikan posko reaksi cepat;"
    },
    {
        question: "Berikut ini adalah perlindungan area lobby terminal kedatangan dan keberangkatan, kecuali ….",
        options: ["Pengaturan lalu lintas kendaraan;", "Mendirikan posko reaksi cepat;", "pemasangan peralatan pemantau lalu lintas orang (CCTV)", "pemasangan penghalang penerobos kendaraan (bollard)"],
        answer: "Pengaturan lalu lintas kendaraan;"
    },
    {
        question: "Berikut ini adalah perlindungan area penurunan penumpang, area penjemputan, dan fasilitas penghubung antarmoda, kecuali ….",
        options: [
            "Pengaturan lalu lintas kendaraan;",
            "Mendirikan posko reaksi cepatpemasangan pembatas kecepatan kendaraan;",
            "Pemantauan pergerakan orang dan kendaraan;",
            "pemasangan penghalang penerobos kendaraan (bollard)"
        ],
        answer: "pemasangan penghalang penerobos kendaraan (bollard)"
    },
    {
        question: "Izin masuk ke daerah keamanan terbatas (DKT) berupa ….",
        options: ["Dokumen Angkutan Udara;", "Tanda Izin Masuk Daerah Keamanan Terbatas ;", "Jawaban A dan B benar ;", "jawaban A dan B salah;"],
        answer: "Jawaban A dan B benar ;"
    },
    {
        question: "Berikut ini adalah Tanda Izin Masuk Daerah Keamanan Terbatas, kecuali …",
        options: ["PAS bandar udara untuk orang;", "PAS bandar udara untuk kendaraan;", "identitas penerbang dan personel kabin (ID Card Crew);", "Surat Muatan Udara;"],
        answer: "Surat Muatan Udara;"
    },
    {
        question: "Pas bandara untuk orang dan kendaraan diterbitkan oleh…",
        options: ["Kepala Kantor Otoritas Bandar Udara;", "Kepala Bandar Udara;", "Badan Usaha Angkutan Udara;", "Kepolisian."],
        answer: "Kepala Kantor Otoritas Bandar Udara;"
    },
    {
        question: "Pemeriksaan kendaraan dilakukan terhadap muatan kendaraan, kecuali…",
        options: [
            "Muatan kendaraan yang telah dilakukan pemeriksaan oleh regulated agents",
            "Muatan kendaraan yang telah dilakukan pemeriksaan oleh known consignor;",
            "Muatan kendaraan yang berasal dari luar daerah keamanan terbatas yang badan usahanya telah memiliki prosedur keamanan penerbangan yang telah melalui proses validasi oleh badan usaha bandar udara atau unit penyelenggara bandar udara sesuai program keamanan bandar udara.",
            "Muatan kendaraan yang telah diperiksa oleh penyedia layanan kargo pesawat udara."
        ],
        answer: "Muatan kendaraan yang telah diperiksa oleh penyedia layanan kargo pesawat udara."
    },
    {
        question: "Berikut ini adalah langkah - langkah perlindungan pesawat udara dalam kondisi normal, kecuali …",
        options: [
            "pesawat yang akan digunakan dilakukan penyisiran (aircraft security search)",
            "setiap petugas yang akan melakukan kegiatan perawatan dan/ atau pembersihan pesawat udara harus dilakukan pemeriksaan keamanan sebelum memasuki pesawat udara",
            "Pemeriksaan Keamanan dan/atau pengendalian terhadap peralatan, barang, makanan, dan minuman yang akan masuk pesawat udara;",
            "memastikan penerbang dan personel kabin yang bertugas harus memiliki dan menggunakan kartu identitas penerbang dan personel kabin;"
        ],
        answer: "pesawat yang akan digunakan dilakukan penyisiran (aircraft security search)"
    },
    {
        question: "Berikuti ini adalah perlindungan terhadap pesawat udara yang tidak digunakan lebih dari 12 jam atau tidak dalam pengawasan, Badan Usaha Angkutan Udara dan Perusahaan Angkutan Udara Asing kecuali…",
        options: [
            "menutup semua pintu masuk ke pesawat udara;",
            "memasang tanda/label (seal) di pintu pesawat udara;",
            "melepas semua fasilitas dan peralatan penunjang pelayanan darat pesawat udara kecuali tangga pesawat;",
            "memarkirkan pesawat udara di tempat yang memiliki penerangan yang cukup"
        ],
        answer: "melepas semua fasilitas dan peralatan penunjang pelayanan darat pesawat udara kecuali tangga pesawat;"
    },
    {
        question: "Berikut ini adalah hal - hal yang dilakukan oleh Badan Usaha Angkutan Udara dan Perusahaan Angkutan Udara Asing bila diketahui keberadaan seseorang tanpa izin kecuali:",
        options: [
            "menginstruksikan kepada semua penumpang untuk turun dan membawa bagasi kabinnya untuk dilakukan pemeriksaan keamanan ulang;",
            "melakukan Penyisiran Keamanan Pesawat Udara;",
            "melaporkan kejadian dan menyerahkan pelaku kepada Kepala Bandar Udara",
            "melaporkan kejadian dan menyerahkan pelaku kepada Kepolisian."
        ],
        answer: "melaporkan kejadian dan menyerahkan pelaku kepada Kepolisian."
    },
    {
        question: "Berikut ini adalah perlindungan ruang kendali pesawat udara untuk pesawat udara kategori transport selama dalam penerbangan, kecuali…",
        options: [
            "pintu ruang kendali pesawat harus dikunci sejak dari akhir proses boarding sampai dengan dibuka saat kedatangan;",
            "pintu ruang kendali pesawat harus dikunci selama dalam penerbangan kecuali personel operasipesawat udara dan personel kabin serta personel lain yang akan masuk setelah mendapat persetujuan kapten penerbang;",
            "membuat prosedur penggunaan dan pengawasan pinturuang kendali pesawat dan dimuatdalam program keamanan angkutan udara.",
            "pintu ruang kendali pesawat harus dikunci sejak dari akhir proses boarding sampai pesawat udara mencapai ketinggian jelajah dan dikunci kembali saat akan landing sampai dengan saat kedatangan."
        ],
        answer: "pintu ruang kendali pesawat harus dikunci sejak dari akhir proses boarding sampai pesawat udara mencapai ketinggian jelajah dan dikunci kembali saat akan landing sampai dengan saat kedatangan."
    },
    {
        question: "Unit Penyelenggara Bandar Udara dan Badan Usaha Bandar Udara harus mengidentifikasi fasilitas dan instalasi penting pendukung operasional penerbangan yang berada di luar Daerah Keamanan Terbatas bandar udara yang ditetapkan sebagai Daerah Terkendali (controlled area). Yang dimaksud dengan fasilitas dan instalasi penting pendukung operasional penerbangan sesuai dengan Program Keamanan Penerbangan Nasional adalah..",
        options: [
            "sistem catu daya kelistrikan (power supply);",
            "tempat penimbunan bahan bakar pesawat udara (fuel tank);",
            "pengolahan air (water treatment); dan",
            "jawaban A, B, dan C benar."
        ],
        answer: "jawaban A, B, dan C benar."
    },
    {
        question: "Badan Usaha Angkutan Udara dan Perusahaan Angkutan Udara Asing harus melakukan pemeriksaan dokumen angkutan udara calon penumpang. Dokumen angkutan udara sebagaimana dapat berbentuk cetak atau elektronik. Berikut ini adalah tata cara pemeriksaan terhadap dokumen angkutan udara dalam bentuk cetak, kecuali …",
        options: [
            "setiap calon penumpang yang akan lapor diri harus dilakukan pencocokan kesesuaian antara dokumen angkutan udara dengan identitas penumpang oleh personel Badan Usaha Angkutan Udara atau Perusahaan Angkutan Udara Asing;",
            "tempat lapor diri dibuka selambat - lambatnya 2 jam sebelum jadwal penerbangan dan ditutup 30 menit sebelum jadwal penerbangan;",
            "dalam hal terjadi kepadatan penumpang, kerusakan peralatan keamanan, peningkatan pemeriksaan keamanan atau sebab lain yang memperlambat lapor diri , tempat lapor diri dapat dibuka lebih awal;",
            "Badan Usaha Bandar Udara wajib melaksanakan pengecekan profil terhadap penumpang dan Bagasi Tercatat pada saat lapor diri ."
        ],
        answer: "Badan Usaha Bandar Udara wajib melaksanakan pengecekan profil terhadap penumpang dan Bagasi Tercatat pada saat lapor diri ."
    },
    {
        question: "Berikut ini adalah pertimbangan untuk dilakukan pemeriksaan tersendiri (private screening) atas permintaan penumpang, kecuali",
        options: ["Kondisi kesehatan", "Kondisi fisik", "Membawa barang berharga", "Kondisi politik"],
        answer: "Kondisi politik"
    },
    {
        question: "Regulated Agent dan Pengirim pabrikan (known shipper/known consignor) harus melakukan pengendalian keamanan terhadap orang dan barang yang akan masuk ke daerah aman (Secure Area) Regulated Agent atau Daerah Aman (Secure Area) Known Consignor dengan cara :",
        options: [
            "menetapkan daerah keamanan terbatas Regulated Agent atau Known Consignor;",
            "menerbitkan izin masuk berupa PAS Regulated Agent atau PAS Pengirim Pabrikan (Known Shipper/Known Consignor);",
            "melakukan pemeriksaan izin masuk dan pemeriksaan keamanan terhadap orang dan barang; dan",
            "membuat perlindungan fisik di sekeliling daerah aman (Secure Area) Regulated Agent atau Daerah Aman (Secure Area) Known Consignor."
        ],
        answer: "menetapkan daerah keamanan terbatas Regulated Agent atau Known Consignor;"
    },
    {
        question: "Kargo dan pos yang berisiko tinggi (high risk cargo) adalah kargo dan pos yang diterima dari pengirim yang tidak dikenal (unknown shipper) atau yang menunjukan tanda kerusakan dengan mempertimbangkan antara lain:",
        options: [
            "adanya informasi intelijen yang menyatakan bahwa kiriman kargo berpotensi mengancam keamanan penerbangan;",
            "menunjukan kejanggalan atau mencurigakan;",
            "merupakan jenis barang yang dapat membahayakan pesawat",
            "jawaban A, B, dan C benar"
        ],
        answer: "jawaban A, B, dan C benar"
    },
    {
        question: "Badan Usaha Angkutan Udara dan Perusahaan Angkutan Udara Asing harus meningkatkan langkah - langkah keamanan terhadap kargo dan pos yang berisiko tinggi (high risk cargo) dan melakukan mitigasi terhadap ancaman yang ditimbulkan. Langkah - langkah mitigasi dimaksud antara lain :",
        options: [
            "Pemeriksaan dengan menggunakan pendeteksi bahan peledak;",
            "Pemeriksaan dengan menggunakan anjing (K - 9)",
            "Pemeriksaan menggunakan HHMD;",
            "Jawaban A dan B benar"
        ],
        answer: "Pemeriksaan dengan menggunakan anjing (K - 9)"
    },
    {
        question: "Definisi senjata sesuai dengan Program Keamanan Penerbangan Nasional adalah …",
        options: [
            "Benda atau alat yang dirancang untuk membunuh, melukai, melumpuhkan, dan membuat orang tidak berdaya",
            "Barang atau bahan yang dapat membahayakan kesehatan, keselamatan, harta benda dan lingkungan",
            "Alat atau benda tumpul yang dapat digunakan untuk mengancam, mencederai, melumpuhkan,membuat orang tidak berdaya",
            "Senjata atau alat berbahaya yang dilarang dibawa ke dalam kabin pesawat udara dan hanya diizinkan sebagai bagasi tercatat atau disimpan dalam kotak khusus (security item box) yang cukup kuat dan terkunci."
        ],
        answer: "Benda atau alat yang dirancang untuk membunuh, melukai, melumpuhkan, dan membuat orang tidak berdaya"
    },
    {
        question: "Berikut ini merupakan definisi bahan peledak (explosive) yang paling tepat, yakni…",
        options: [
            "Suatu bahan atau zat yang apabila dikenai suatu aksi akan berubah secara kimiawi menjadi zat - zat yang sebagian besar atau seluruhnya berbentuk gas dan perubahan tersebut berlangsung cepat dan disertai suatu efek dan tekanan yang sangat tinggi.",
            "Suatu bahan atau zat berbentuk padat, cair, gas atau campurannya yang apabila dikenai suatu aksi berupa panas, benturan, gesekan atau gelombang elektromagnetik akan berubah secara kimiawi menjadi zat - zat yang sebagian besar atau seluruhnya berbentuk gas dan perubahan tersebut berlangsung cepat dan disertai suatu efek dan tekanan yang sangat tinggi.",
            "Suatu bahan atau zat berbentuk padat, cair, atau gas yang apabila dikenai suatu aksi berupa panas, benturan, gesekan akan berubah menjadi zat - zat yang sebagian besar atau seluruhnya berbentuk gas dan perubahan tersebut berlangsung cepat dan disertai suatu efek dan tekanan yang sangat tinggi.",
            "Suatu bahan atau zat berbentuk padat,cair,gas atau campurannya yang apabila dikenai suatu aksi berupa panas, benturan, dan gesekan akan berubah menjadi zat - zat berbentuk gas dan perubahan tersebut berlangsung cepat dan disertai suatu efek dan tekanan yang sangat tinggi."
        ],
        answer: "Suatu bahan atau zat berbentuk padat, cair, gas atau campurannya yang apabila dikenai suatu aksi berupa panas, benturan, gesekan atau gelombang elektromagnetik akan berubah secara kimiawi menjadi zat - zat yang sebagian besar atau seluruhnya berbentuk gas dan perubahan tersebut berlangsung cepat dan disertai suatu efek dan tekanan yang sangat tinggi."
    },
    {
        question: "Bahan peledak berdasarkan komponennya dibagi menjadi …",
        options: ["Senyawa ganda", "Bahan peledak campuran", "Bahan peledak penghantar (booster)", "Bahan peledak penghancur (main charge explosive)"],
        answer: "Senyawa ganda"
    },
    {
        question: "Komponen senjata api terdiri atas …",
        options: ["Hammer atau striker", "Laras (barrel)", "Pelatuk", "Jawaban A, B, dan C benar"],
        answer: "Jawaban A, B, dan C benar"
    },
    {
        question: "Bahan peledak dengan kecepatan rambat reaksinya rendah (umumnya dibawah 1.000 m/dtk), umumnya digunakan sebagai bahan pendorong atau propelan tergolong …",
        options: ["Bahan Peledak Rendah (Low Explosives)", "Bahan Peledak Tinggi (High Explosives)", "Bahan Peledak Penghantar (Booster)", "Bahan Peledak Penghancur (Main Charge Explosives)"],
        answer: "Bahan Peledak Rendah (Low Explosives)"
    },
    {
        question: "Komponen tersebut pada intinya merupakan suatu rangkaian mekanisme yang berfungsi untuk mendukung mekanisme penembakan proyektil. Sedangkan proyektil adalah bagian dari suatu sistem yang disebut cartridge, beroperasi dengan bantuan senjata api berdasarkan azas teori Kinematika dan Hidrodinamika Gas. Konstruksi cartridge terdiri atas rangkaian:",
        options: [
            "Peluru (bullet), selongsong (case/shell), propellant, dan percussion cap/primer",
            "Peluru (bullet), selongsong (case/shell), inhibitor, dan percussion cap/primer",
            "Peluru (bullet), magasin, propellant, dan percussion cap/primer",
            "Peluru (bullet), selongsog (case/shell), propellant, dan bayonet"
        ],
        answer: "Peluru (bullet), selongsong (case/shell), propellant, dan percussion cap/primer"
    },
    {
        question: "Berikut ini adalah tujuan access control point …",
        options: [
            "Pengendalian keamanan ke daerah keamanan terbatas dan daerah steril;",
            "Pengendalian keamanan kendaraan dari dan ke Daerah Keamanan Terbatas;",
            "Mencegah aksi/tindakan melawan hokum",
            "Jawaban A, B, dan C benar"
        ],
        answer: "Jawaban A, B, dan C benar"
    },
    {
        question: "Penerapan suatu teknik atau tindakan untuk mencegah disusupkannya/ terbawanya barang dilarang (Prohibited Items) yang dapat digunakan untuk melakukan tindakan melawan hukum, disebut dengan…",
        options: ["Pengendalian keamanan", "Pemeriksaan keamanan", "Pemeriksaan acak", "Pemeriksaan definitif"],
        answer: "Pengendalian keamanan"
    },
    {
        question: "Daerah - daerah tertentu di dalam bandar udara maupun di luar Bandar Udara yang diidentifikasi sebagai daerah berisiko tinggi untuk digunakan kepentingan Keamanan Penerbangan, penyelenggara bandar udara, dan kepentingan lain untuk digunakan kepentingan penerbangan dimana derah tersebut dilakukan pengawasan dan untuk masuk dilakukan Pemeriksaan Keamanan, disebut dengan …",
        options: ["Daerah keamanan terbatas", "Daerah steril", "Daerah terbatas", "Daerah public"],
        answer: "Daerah keamanan terbatas"
    },
    {
        question: "Daerah tertentu di dalam daerah keamanan terbatas (Security Restricted Area) yang merupakan daerah pergerakan penumpang sampai dengan naik ke pesawat udara dan daerah tersebut selalu dalam pengendalian dan pengawasan, disebut dengan …",
        options: ["Daerah keamanan terbatas", "Daerah steril", "Daerah terbatas", "Daerah public"],
        answer: "Daerah steril"
    },
    {
        question: "Daerah tertentu di area fasilitas navigasi penerbangan dimana setiap orang yang masuk dilakukan langkah - langkah pengendalian keamanan, disebut dengan …",
        options: ["Daerah keamanan terbatas", "Daerah steril", "Daerah terbatas", "Daerah public"],
        answer: "Daerah terbatas"
    },
    {
        question: "Daerah - daerah pada Bandar Udara yang terbuka untuk umum/publik, disebut dengan …",
        options: ["Daerah keamanan terbatas", "Daerah steril", "Daerah terbatas", "Daerah public"],
        answer: "Daerah public"
    },
    {
        question: "Untuk kepentingan Keamanan Penerbangan, Unit Penyelenggara Bandar Udara dan Badan Usaha Bandar Udara harus mengidentifikasi daerah - daerah yang digunakan untuk kepentingan operasional penerbangan dan menetapkan sebagai daerah keamanan bandar udara, berikut ini adalah daerah keamanan bandar udara, kecuali :",
        options: ["Daerah Keamanan Terbatas (Security Restricted Area);", "Daerah Steril (Sterile Area);", "Daerah Terbatas (Restricted Area);", "Daerah Publik (Public Area)."],
        answer: "Daerah Terbatas (Restricted Area);"
    },
    {
        question: "Berikut ini adalah pembatas fisik pada perimeter untuk bandar udara domestik, kecuali…",
        options: [
            "Dilengkapi degan tembok dan/atau pagar",
            "Tidak ada celah dari bawah sampai atas untuk disusupi orang, termasuk pemberian teralis pada drainase atau saluran pembuangan air;",
            "Diberi lampu penerangan pada titik tertentu atau tempat rawan penyusupan;",
            "Dilengkapi sistem kamera pemantau (closed circuit television)."
        ],
        answer: "Dilengkapi sistem kamera pemantau (closed circuit television)."
    },
    {
        question: "Untuk keselamatan dan alasan operasional, pada daerah take off dan landing di ujung runway terhadap pembatas fisik pada perimeter dapat kurang ketinggiannya dari persyaratan dengan dilakukan langkah - langkah keamanan tambahan (mitigation plan). Berikut ini langkah - langkah keamanan tambahan (mitigation plan) minimal untuk bandar udara domestic adalah:",
        options: [
            "Patroli lebih intensif dan pemasangan sign board peringatan;",
            "Lampu penerangan yang cukup dan tersedia sistem kamera pemantau (closed circuit television) yang menjangkau perimeter di area take off dan landing;",
            "Lampu penerangan yang cukup dan tersedia penyusup perimeter (perimeter intruder detection system/ PIDS).",
            "Lampu penerangan yang cukup dan sign board peringatan."
        ],
        answer: "Patroli lebih intensif dan pemasangan sign board peringatan;"
    },
    {
        question: "Untuk keselamatan dan alasan operasional, pada daerah take off dan landing di ujung runway terhadap pembatas fisik pada perimeter dapat kurang ketinggiannya dari persyaratan dengan dilakukan langkah - langkah keamanan tambahan (mitigation plan). Berikut ini langkah - langkah keamanan tambahan (mitigation plan) minimal untuk bandar udara internasional, kecuali:",
        options: [
            "Patroli lebih intensif dan pemasangan sign board peringatan;",
            "Lampu penerangan yang cukup dan tersedia sistem kamera pemantau (closed circuit television) yang menjangkau perimeter di area take off dan landing;",
            "Lampu penerangan yang cukup dan tersedia penyusup perimeter (perimeter intruder detection system/ PIDS).",
            "Lampu penerangan yang cukup dan sign board peringatan."
        ],
        answer: "Patroli lebih intensif dan pemasangan sign board peringatan;"
    },
    {
        question: "Berikut ini adalah persyaratan untuk tanda peringatan (sign board) sebagaimana dimaksud untuk daerah perimeter take off dan landing pesawat udara, kecuali",
        options: [
            "dapat terbaca dengan jelas pada jarak minimal 5 meter;",
            "dapat terbaca dengan jelas pada jarak minimal 5 kaki;",
            "ditempatkan pada posisi - posisi strategis dan sesuai peruntukannya;",
            "ditempatkan sepanjang perimeter dengan interval jarak tertentu;"
        ],
        answer: "dapat terbaca dengan jelas pada jarak minimal 5 kaki;"
    },
    {
        question: "Penerapan langkah - langkah pengendalian keamanan (security control) untuk pengendalian jalan masuk (access control) ke daerah keamanan terbatas harus memperhatikan hal - hal sebagai berikut kecuali :",
        options: [
            "Desain keamanan bandar udara",
            "Ketersediaan fasilitas keamanan penerbangan",
            "Ketersediaan personel keamanan penerbangan",
            "Ketersediaan walk through metal detector"
        ],
        answer: "Ketersediaan walk through metal detector"
    },
    {
        question: "Berikut ini adalah hal - hal yang harus dipersiapkan di akses control kendaraan kecuali …",
        options: [
            "Menyediakan personel sesuai dengan kompetensinya",
            "Menyediakan peralatan keamanan penerbangan antara lain X - Ray, WTMD/HHMD, alat pendeteksi kendaraan, mirror detector/cermin/senter, alat komunikasi, dan peralatan safety;",
            "Menyediakan SOP, stop list, dan log books",
            "Jawaban A, B, dan C benar"
        ],
        answer: "Jawaban A, B, dan C benar"
    },
    {
        question: "Prosedur pemeriksaan kendaraan yang akan memasuki daerah keamanan terbatas sekurang - kurangnya dilakukan sebagai berikut, kecuali:",
        options: [
            "Stiker / ijin kendaraan harus di pasang pada bagian depan yang mudah di lihat dan di baca petugas. Ijin kendaraan meliputi : Nama Bandar udara, Wilayah kerja, Masa berlaku, dan Nomor regristrasi",
            "Kesesuaian wilayah kerja",
            "Pemeriksaan berlakunya izin kendaraan",
            "Kendaraan yang beroperasi di wilayah kargo mendapatkan kode wilayah kerja “K”"
        ],
        answer: "Kendaraan yang beroperasi di wilayah kargo mendapatkan kode wilayah kerja “K”"
    },
    {
        question: "Berikut ini adalah kode wilayah kerja yang benar yang tertera pada stiker/izin kendaraan, kecuali…",
        options: [
            "“A” untuk kendaraan yang beroperasi di wilayah service road di sisi udara",
            "“P” untuk kendaraan yang beroperasi di sisi udara",
            "“K” untuk kendaraan yang beroperasi di wilayah kargo",
            "“P” untuk kendaraan yang beroperasi di sisi darat"
        ],
        answer: "“P” untuk kendaraan yang beroperasi di sisi darat"
    },
    {
        question: "Berikut ini adalah bagian - bagian kendaraan yang harus diperiksa kecuali:",
        options: ["Kompartemen penumpang", "Kompartemen mesin kendaraan", "Bagian atas dan bawah kendaraan", "Jawaban A, B, dan C salah"],
        answer: "Jawaban A, B, dan C salah"
    },
    {
        question: "Tujuan access control kendaraan adalah…",
        options: [
            "Menunjang kegiatan operasional khusunya pelayanan kepada pesawat udara/airlines",
            "Pengendalian keamanan operasional di sisi udara",
            "Pengendalian keselamatan dan kelancaran operasional di sisi udara",
            "Jawaban A, B, dan C benar"
        ],
        answer: "Jawaban A, B, dan C benar"
    },
    {
        question: "Tindakan yang dilakukan petugas avsec bila dalam pemeriksaan kendaraan diketemukan peledak/explosives adalah…",
        options: [
            "Jangan panik dan jangan disentuh",
            "Evakuasi orang di sekitar TKP",
            "Laporkan kepada pimpinan/kepolisian",
            "Jawaban A, B, dan C benar"
        ],
        answer: "Jawaban A, B, dan C benar"
    },
    {
        question: "Petugas yang berada di akses control memiliki kewajiban untuk mengenal aktivitas yang mungkin mencurigakan seperti hal - hal dibawah ini, kecuali…",
        options: [
            "Orang tidak dikenal/tanpa ijin dalam kendaraan;",
            "Mencoba memasuki daerah keamanan terbatasa;",
            "Membawa barang mencurigakan dan alat - alat berbahaya.",
            "Orang memasuki daerah keamanan terbatas dengan membawa ijin yang sah."
        ],
        answer: "Orang memasuki daerah keamanan terbatas dengan membawa ijin yang sah."
    },
    {
        question: "Pemeriksaan berlakuknya izin kendaraan yang akan memasuki akses control dilakukan terhadap hal - hal berikut:",
        options: [
            "Pencocokan nomor kendaraan",
            "Nama perusahaan/agent resmi",
            "Zona dan masa berlaku izin operasi",
            "Jawaban A, B, dan C salah"
        ],
        answer: "Jawaban A, B, dan C salah"
    },
    {
        question: "Setiap penumpang, personel pesawat udara dan orang perseorangan yang memasuki daerah keamanan terbatas harus mempunyai izin masuk yang berlaku. Berikut ini adalah izin masuk dimaksud kecuali:",
        options: [
            "tiket penumpang atau pas masuk pesawat udara (boarding pass) sesuai dengan identitas diri yang sah;",
            "pas bandar udara;",
            "Kartu Tanda Penduduk (KTP) yang masih berlaku",
            "tanda pengenal inspektor penerbangan Direktorat Jenderal."
        ],
        answer: "Kartu Tanda Penduduk (KTP) yang masih berlaku"
    },
    {
        question: "Salah satu tugas dari personel keamanan penerbangan adalah mencegah terangkutnya …. oleh pesawat udara. Pernyataan paling tepat untuk mengisi titik - titik tersebut adalah:",
        options: ["Barang berbahaya (dangerous goods)", "Barang dilarang (prohibited items)", "Senjata (weapons)", "Dangerous articles"],
        answer: "Barang dilarang (prohibited items)"
    },
    {
        question: "Jalur pemeriksaan pada security check point 1 (SCP - 1) sekurang - kurangnya harus memiliki peralatan keamanan meliputi:",
        options: [
            "X Ray Bagasi Tercatat, Walk Through Metal Detector, dan Hand Held Metal Detector",
            "X Ray Bagasi Kabin, Walk Through Metal Detector, dan Hand Held Metal Detector",
            "X Ray Bagasi Tercatat, Explosive Trace Detector, dan Hand Held Metal Detector",
            "X Ray Bagasi Kabin, Explosive Trace Detector, dan Hand Held Metal Detector"
        ],
        answer: "X Ray Bagasi Tercatat, Walk Through Metal Detector, dan Hand Held Metal Detector"
    },
    {
        question: "Bagasi tercatat yang telah dilakukan pemeriksaan keamanan di tempat pemeriksaan keamanan sebelum area lapor diri (check in area) tidak boleh diserah terimakan kembali kepada pemiliknya. Pernyataan ini adalah…",
        options: ["Benar", "Salah"],
        answer: "Benar"
    },
    {
        question: "Badan Usaha Angkutan Udara dan Perusahaan Angkutan Udara Asing harus memastikan bahwa Bagasi Tercatat tidak dimuat ke Pesawat Udara apabila pemiliknya tidak ikut naik Pesawat Udara yang sama kecuali …",
        options: [
            "Penumpang yang memiliki bagasi tercatat tersebut telah melaporkan tidak berangkat, dan Bagasi Tercatat tersebut dapat tetap diangkut setelah dilakukan Pemeriksaan Keamanan tambahan.",
            "Penumpang yang memiliki bagasi tercatat tidak melaporkan untuk tidak berangkat;",
            "Penumpang yang memiliki bagasi tercatat tersebut telah melaporkan tidak berangkat, dan Bagasi Tercatat tersebut dapat tetap diangkut namun tidak dilakukan.",
            "Penumpang yang memiliki bagasi tercatat tidak melaporkan untuk tidak berangkat dan Bagasi Tercatat tersebut dapat tetap diangkut namun tidak dilakukan."
        ],
        answer: "Penumpang yang memiliki bagasi tercatat tersebut telah melaporkan tidak berangkat, dan Bagasi Tercatat tersebut dapat tetap diangkut setelah dilakukan Pemeriksaan Keamanan tambahan."
    },
    {
        question: "Setiap bandar udara dan badan usaha bandar udara wajib menunjuk personel keamanan bandar udara sebagai pengawas (supervisor). Berikut ini yang merupakan tugas dari seorang supervisor avsec adalah…",
        options: [
            "mengatur serta mengawasi personel keamanan bandar udara dalam melaksanakan tugas dan fungsinya",
            "operator mesin x - ray;",
            "pemeriksa bagasi;",
            "pemeriksa penumpang, personel pesawat udara dan orang perseorangan serta barang bawaan."
        ],
        answer: "mengatur serta mengawasi personel keamanan bandar udara dalam melaksanakan tugas dan fungsinya"
    },
    {
        question: "Berikut ini adalah langkah - langkah pemeriksaan keamanan untuk memastikan bagasi atau barang bawaan yang dikategorikan mencurigakan, kecuali…",
        options: [
            "memastikan kepemilikan bagasi atau barang bawaan;",
            "memerintahkan pemilik untuk membuka bagasi dengan memperhatikan reaksi dari pemilik;",
            "melakukan pemeriksaan bagasi dengan seijin dan disaksikan pemilik;",
            "membiarkan bagasi atau barang bawaan tersebut lewat tanpa dilakukan pemeriksaan."
        ],
        answer: "membiarkan bagasi atau barang bawaan tersebut lewat tanpa dilakukan pemeriksaan."
    },
    {
        question: "Pemeriksaan bagasi dan barang bawaan yang berupa perangkat elektronik yang tidak diperiksa melalui mesin x - ray harus dilakukan pemeriksaan secara manual dengan langkah - langkah antara lain…",
        options: [
            "pemilik menghidupkan perangkat elektronik tersebut;",
            "pemilik mengoperasikan perangkat elektronik tersebut;",
            "personel keamanan mengawasi dan melihat hasil pemeriksaan dari perangkat tersebut.",
            "jawaban A, B, dan C benar"
        ],
        answer: "jawaban A, B, dan C benar"
    },
    {
        question: "Personel keamanan yang memeriksa bagasi tercatat harus memasang label security check. Label dimaksud harus …",
        options: [
            "terlekat kuat, dan tidak dapat digunakan untuk kedua kalinya apabila bagasi tercatat dibuka.",
            "disimpan pada tempat/kotak tertutup untuk menghindari penggunaan secara melawan hukum.",
            "jawaban A dan B benar",
            "jawaban A dan B salah"
        ],
        answer: "jawaban A dan B benar"
    },
    {
        question: "Berikut ini adalah kewajiban Badan Usaha Angkutan Udara terhadap bagasi tercatat, kecuali ..",
        options: [
            "memastikan bagasi tercatat terpasang label security check dalam kondisi utuh;",
            "menolak bagasi tercatat yang label security check dalam kondisi rusak atau tidak terpasang",
            "jawaban A dan B benar",
            "jawaban A dan B salah"
        ],
        answer: "jawaban A dan B salah"
    },
    {
        question: "Pihak yang bertanggung jawab untuk memastikan bus khusus yang digunakan untuk mengangkut penumpang dan barang bawaan dari daerah keamanan terbatas ke pesawat udara telah dilakukan penyisiran keamanan adalah..",
        options: ["Badan Usaha Bandar Udara", "Badan Usaha Angkutan Udara", "Pelayanan Navigasi Penerbangan", "Regulated Agents"],
        answer: "Badan Usaha Angkutan Udara"
    },
    {
        question: "Bagasi tercatat adalah …",
        options: [
            "barang yang dibawa oleh penumpang dan berada dalam pengawasan penumpang itu sendiri;",
            "barang yang dibawa oleh orang atau penumpang yang memasuki Daerah Keamanan Terbatas dan/atau yang akan diangkut dengan pesawat udara",
            "barang penumpang yang diserahkan oleh penumpang kepada pengangkut untuk diangkut dengan pesawat udara yang sama",
            "barang yang diangkut oleh pesawat udara selain benda pos, barang kebutuhan pesawat selama penerbangan yang habis pakai, dan bagasi yang tidak ada pemiliknya atau bagasi yang salah penanganan."
        ],
        answer: "barang penumpang yang diserahkan oleh penumpang kepada pengangkut untuk diangkut dengan pesawat udara yang sama"
    },
    {
        question: "Barang yang dibawa oleh penumpang dan berada dalam pengawasan penumpang itu sendiri disebut dengan…",
        options: ["Bagasi tercatat", "Bagasi kabin", "Barang bawaan", "Kargo"],
        answer: "Bagasi kabin"
    },
    {
        question: "Barang bawaan adalah …",
        options: [
            "barang yang dibawa oleh penumpang dan berada dalam pengawasan penumpang itu sendiri;",
            "barang yang dibawa oleh orang atau penumpang yang memasuki Daerah Keamanan Terbatas dan/atau yang akan diangkut dengan pesawat udara",
            "barang penumpang yang diserahkan oleh penumpang kepada pengangkut untuk diangkut dengan pesawat udara yang sama",
            "barang yang diangkut oleh pesawat udara selain benda pos, barang kebutuhan pesawat selama penerbangan yang habis pakai, dan bagasi yang tidak ada pemiliknya atau bagasi yang salah penanganan."
        ],
        answer: "barang yang dibawa oleh orang atau penumpang yang memasuki Daerah Keamanan Terbatas dan/atau yang akan diangkut dengan pesawat udara"
    },
    {
        question: "Kargo adalah …",
        options: [
            "barang yang dibawa oleh penumpang dan berada dalam pengawasan penumpang itu sendiri;",
            "barang yang dibawa oleh orang atau penumpang yang memasuki Daerah Keamanan Terbatas dan/atau yang akan diangkut dengan pesawat udara",
            "barang penumpang yang diserahkan oleh penumpang kepada pengangkut untuk diangkut dengan pesawat udara yang sama",
            "barang yang diangkut oleh pesawat udara selain benda pos, barang kebutuhan pesawat selama penerbangan yang habis pakai, dan bagasi yang tidak ada pemiliknya atau bagasi yang salah penanganan."
        ],
        answer: "barang yang diangkut oleh pesawat udara selain benda pos, barang kebutuhan pesawat selama penerbangan yang habis pakai, dan bagasi yang tidak ada pemiliknya atau bagasi yang salah penanganan."
    },
    {
        question: "Mengawasi dan melindungi keamanan bagasi tercatat penumpang sejak diterima personel Badan Usaha Angkutan Udara di tempat lapor diri (check in counter) sampai dengan diterima penumpang di Bandar Udara tujuan merupakan tugas dari …",
        options: ["Badan Usaha Bandar Udara", "Badan Usaha Angkutan Udara", "Penyedia Layanan Navigasi Penerbangan", "Regulated Agent"],
        answer: "Badan Usaha Angkutan Udara"
    },
    {
        question: "Barang dilarang (prohibited items) seperti senjata (weapons) dan alat - alat berbahaya (dangerous articles) yang dibawa oleh penumpang diberlakukan sebagai …",
        options: ["Bagasi tercatat", "Bagasi kabin", "Barang bawaan", "Kargo"],
        answer: "Bagasi tercatat"
    },
    {
        question: "Bagasi tercatat yang pemiiliknya tidak ikut naik ke pesawat udara yang sama diperbolehkan untuk tetap diangkut bila…",
        options: [
            "penumpang yang memiliki Bagasi Tercatat tersebut telah melaporkan tidak berangkat, dan Bagasi Tercatat tersebut dapat tetap diangkut setelah dilakukan Pemeriksaan Keamanan tambahan",
            "penumpang yang memiliki Bagasi Tercatat tersebut tidak melaporkan tidak berangkat namun Bagasi Tercatat tersebut dapat tetap diangkut setelah dilakukan Pemeriksaan Keamanan tambahan",
            "penumpang yang memiliki Bagasi Tercatat tersebut telah melaporkan tidak berangkat, dan Bagasi Tercatat tersebut dapat tetap diangkut tanpa dilakukan Pemeriksaan Keamanan tambahan",
            "penumpang yang memiliki Bagasi Tercatat tersebut telah melaporkan tidak berangkat, sehingga Bagasi Tercatat tersebut dapat tetap diangkut tanpa dilakukan Pemeriksaan Keamanan tambahan"
        ],
        answer: "penumpang yang memiliki Bagasi Tercatat tersebut telah melaporkan tidak berangkat, dan Bagasi Tercatat tersebut dapat tetap diangkut setelah dilakukan Pemeriksaan Keamanan tambahan"
    },
    {
        question: "Kewajiban untuk menyediakan tempat penyimpanan bagasi tercatat yang tidak diambil oleh pemiliknya, sebelum diteruskan ke pemiliknya atau dihapuskan sesuai prosedur yang berlaku, merupakan kewajiban dari ..",
        options: ["Badan Usaha Bandar Udara", "Badan Usaha Angkutan Udara", "Penyedia Layanan Navigasi Penerbangan", "Regulated Agent"],
        answer: "Badan Usaha Angkutan Udara"
    },
    {
        question: "Berikut ini adalah langkah - langkah yang harus dilakukan Badan Usaha Angkutan Udara dan Perusahaan Angkutan Udara Asing sebelum mengangkut bagasi tercatat, kecuali…",
        options: [
            "mengidentifikasi bagasi sebagai bagasi yang diangkut dengan pemiliknya (accompanied) atau tidak bersama pemiliknya (unaccompanied).",
            "melakukan pemeriksaan keamanan;",
            "mengeluarkan persetujuan untuk diangkut;",
            "membiarkan bagasi tercatat tersebut untuk diangkut tanpa dilakukan pemeriksaan keamanan."
        ],
        answer: "membiarkan bagasi tercatat tersebut untuk diangkut tanpa dilakukan pemeriksaan keamanan."
    },
    {
        question: "Kewajiban melakukan profiling terhadap penumpang dan bagasi tercatat merupakan kewajiban dari …",
        options: ["Badan Usaha Bandar Udara", "Badan Usaha Angkutan Udara", "Penyedia Layanan Navigasi Penerbangan", "Regulated Agent"],
        answer: "Badan Usaha Angkutan Udara"
    },
    {
        question: "Kewajiban melakukan pemeriksaan keamanan bagasi tercatat yang akan dimuat dalam pesawat udara sebelum masuk ke Daerah Keamanan Terbatas, merupakan kewajiban dari…",
        options: ["Badan Usaha Bandar Udara", "Badan Usaha Angkutan Udara", "Penyedia Layanan Navigasi Penerbangan", "Regulated Agent"],
        answer: "Badan Usaha Bandar Udara"
    },
    {
        question: "Pemeriksaan Keamanan ulang dengan menggunakan alat dan/atau secara manual terhadap Bagasi Tercatat yang dicurigai dilakukan penyusupan merupakan kewajiban dari…",
        options: ["Badan Usaha Bandar Udara", "Badan Usaha Angkutan Udara", "Penyedia Layanan Navigasi Penerbangan", "Regulated Agent"],
        answer: "Badan Usaha Angkutan Udara"
    },
    {
        question: "Bagasi tercatat penumpang transfer wajib dilakukan pemeriksaan keamanan ulang, kecuali …",
        options: [
            "Bagasi penumpang berasal dari bandar udara internasional atau domestic berskala besar.",
            "Bagasi penumpang diangkut oleh perusahaan yang sama",
            "Telah dilakukan langkah - langkah validasi dan pelaksanaan penilaian secara rutin",
            "Jawaban B dan C benar"
        ],
        answer: "Jawaban B dan C benar"
    },
    {
        question: "Label security check harus terpasang pada ..",
        options: ["Bagasi tercatat", "Bagasi kabin", "Barang bawaan", "Security Item"],
        answer: "Bagasi tercatat"
    },
    {
        question: "Langkah - langkah validasi pada bagasi tercatat penumpang transfer harus dibuat bentuk nota kesepahaman antara …",
        options: [
            "Badan Usaha Angkutan Udara dengan Badan Usaha Angkutan Udara",
            "Badan Usaha Angkutan Udara dengan Perusahaan Angkutan Udara Asing",
            "Badan Usaha Angkutan Udara dengan Perusahaan Angkutan Udara Asing",
            "Jawaban A, B, dan C benar"
        ],
        answer: "Jawaban A, B, dan C benar"
    },
    {
        question: "Yang termasuk dalam barang berbahaya ( Dangerous Goods ) berikut ini adalah, KECUALI :",
        options: [
            "Minuman bera lkohol dengan kandungan alkohollebih dari 7 0%",
            "Cat kayu, p litur, p ernish, s oda a pi",
            "Accu, mercury, thermometer, p oison",
            "Durian, madu"
        ],
        answer: "Durian, madu"
    },
    {
        question: "Barang bahan dan peralatan yang dibawa oleh penumpang pesawat udara harus diproses sebagai Bagasi Tercatat atau Security Item sesuai ketentuan adalah :",
        options: [
            "Barang Dilarang ( Prohibited Items )",
            "Senjata (Weapons)",
            "Alat - alat Berbahaya (Dangerous Articles)",
            "jawaban A , B dan C benar"
        ],
        answer: "jawaban A , B dan C benar"
    },
    {
        question: "Barang berbahaya ( Dangerous Goods ) adalah :",
        options: [
            "Semua barang dan/atau bahan yang dilarang diangkut dengan pesawat udara",
            "Bahan bahan yang dapat membahayakan kesehatan, keselamatan jiwa dan harta benda serta keselamatan pesawat udara",
            "Semua barang/ bahan yang dilarang diangkut tanpa persetujuan pilot",
            "Sesuatu yang diangkut dengan pesawat udara selain penumpang dan awak pesawat"
        ],
        answer: "Bahan bahan yang dapat membahayakan kesehatan, keselamatan jiwa dan harta benda serta keselamatan pesawat udara"
    },
    {
        question: "Dalam hal TINDAKAN AWAL penanganan barang berbahaya/ Emergency Dangerous Goods , beberapa langkah utama yang perlu diperhatikan antara lain sebagai berikut :",
        options: [
            "Disentuh paket tersebut",
            "Isolasi daerah sekitar paket tersebut",
            "Paket dibawa keluar bandara",
            "Paket tersebut dibuka"
        ],
        answer: "Isolasi daerah sekitar paket tersebut"
    },
    {
        question: "Dalam pengangkutan Dangerous Goods secara normal, hal - hal yang perlu diperhatikan, KECUALI :",
        options: [
            "Klasifikasi barang/bahan",
            "Kemasan yang digunakan",
            "Label dan Markanya",
            "Perizinan atas produksinya"
        ],
        answer: "Perizinan atas produksinya"
    },
    {
        question: "Setiap pegawai/karyawan yang terlibat dalam kegiatan penerbangan harus mengikuti sosialisasi kepedulian terhadap pengamanan penerbangan dalam pelatihan:",
        options: ["Security Awareness", "Crisis Management", "Risk Management", "Basic Aviation Security"],
        answer: "Security Awareness"
    },
    {
        question: "Bilamana anda menemukan kamera yang dibawa oleh penumpang yang anda curigai untuk tindak kejahatan, langkah apa yang dilakukan oleh seorang pemeriksa barang :",
        options: [
            "Dilarang untuk dibawa ke bagasi / kabin pesawat",
            "Diserahkan ke Supervisor dan di laporkan sebagai Security Item",
            "Diperiksa dgn menggunakan detektor logam genggam ( Hand Held Metal Detector / HHMD )",
            "Memeriksa dan mempersilakan penumpang tersebut untuk membidikkan kameranya 1 (satu) kali"
        ],
        answer: "Memeriksa dan mempersilakan penumpang tersebut untuk membidikkan kameranya 1 (satu) kali"
    },
    {
        question: "Alat yang dapat dipicu untuk meledak adalah?",
        options: ["Dangerous Articles", "Dangerous Goods", "Explosive", "Weapons"],
        answer: "Explosive"
    },
    {
        question: "Apabila detektor logam genggam (Hand Held Metal Detector / HHMD) tidak berfungsi, jika Walk Through Metal Detector (WTMD) berbunyi maka pemeriksaan yang dilakukan terhadap penumpang adalah :",
        options: ["Pemeriksaan rutin", "Pemeriksaan acak", "Pemeriksaan terbatas", "Pemeriksaan manual ( hand search )"],
        answer: "Pemeriksaan manual ( hand search )"
    },
    {
        question: "Berikut ini adalah peralatan yang digunakan dalam perimeter sekuriti, KECUALI :",
        options: ["Closed circuit television (CCTV)", "Patroli", "Perimeter Intruder Detection System (PIDS)", "Kendaraan"],
        answer: "Patroli"
    },
    {
        question: "Perlindungan Daerah Keamanan Terbatas di bandar udara dilakukan dengan cara, KECUALI",
        options: [
            "Mencegah orang yang tidak memiliki kepentingan masuk ke Daerah Keamanan Terbatas",
            "Mengawasi dan menjaga jalan menuju Daerah Keamanan Terbatas",
            "Melaksanakan sistem perizinan untuk masuk ke Daerah Keamanan Terbatas",
            "Mengizinkan setiap orang masuk ke Daerah Keamanan Terbatas tanpa Pemeriksaan"
        ],
        answer: "Mengizinkan setiap orang masuk ke Daerah Keamanan Terbatas tanpa Pemeriksaan"
    },
    {
        question: "Dokumen yang diperlukan untuk pengangkutan kargo mengandung substansi NUBIKARA (Nuklir Biologi Kimia dan Radioaktif) adalah",
        options: [
            "Pernyataan pengiriman dan lembar data keselamatan barang untuk barang berbahaya",
            "Surat izin kepemilikan /penggunaan nuklir, biologi, kimia dan radioaktif dari instansi berwenang",
            "Surat izin karantina",
            "Jawaban A dan B benar"
        ],
        answer: "Jawaban A dan B benar"
    },
    {
        question: "Jika operator Mesin X - ray menemukan bagasi tercatat / barang bawaan penumpang yang mencurigakan, maka dilakukan pemeriksaan keamanan sebagai berikut, KECUALI",
        options: [
            "Memastikan kepemilikan bagasi atau barang bawaan",
            "Membuka bagasi atau barang bawaan tanpa seizin pemiliknya",
            "Melakukan pemeriksaan bagasi secara keseluruhan dari luar ke dalam untuk menemukan benda yang diinformasikan oleh operator X - ray",
            "Apabila bagasi telah diperiksa, seluruh barang dikembalikan ke dalam tas"
        ],
        answer: "Membuka bagasi atau barang bawaan tanpa seizin pemiliknya"
    }
];

let currentQuestionIndex = 0;
let userAnswers = new Array(questions.length).fill(null);
let skippedQuestions = [];
let timerInterval;
const TIME_PER_QUESTION = 35; // seconds
let timeLeft = TIME_PER_QUESTION;

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const timerDisplay = document.querySelector('#timer span');
const prevButton = document.getElementById('prev-button');
const nextButton = document.getElementById('next-button');
const skipButton = document.getElementById('skip-button');
const submitButton = document.getElementById('submit-button');
const quizSection = document.getElementById('question-section');
const resultSection = document.getElementById('result-section');
const totalQuestionsResult = document.getElementById('total-questions-result');
const correctAnswersResult = document.getElementById('correct-answers-result');
const wrongAnswersResult = document.getElementById('wrong-answers-result');
const reviewButton = document.getElementById('review-button');
const reviewContainer = document.getElementById('review-container');
const wrongAnswersReview = document.getElementById('wrong-answers-review');

function startTimer() {
    clearInterval(timerInterval); // Clear any existing timer
    timeLeft = TIME_PER_QUESTION;
    timerDisplay.textContent = timeLeft;

    timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            // Automatically move to the next question if time runs out
            moveToNextQuestion();
        }
    }, 1000);
}

function displayQuestion() {
    if (currentQuestionIndex < questions.length) {
        const question = questions[currentQuestionIndex];
        questionText.textContent = `${currentQuestionIndex + 1}. ${question.question}`;
        optionsContainer.innerHTML = '';

        question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.classList.add('option-button');
            button.textContent = option;
            button.onclick = () => selectOption(option, button);
            optionsContainer.appendChild(button);

            // If user has already answered this question, show their selection
            if (userAnswers[currentQuestionIndex] === option) {
                button.classList.add('selected');
            }
        });

        updateNavigationButtons();
        startTimer();
    } else {
        // All questions answered, show results
        showResults();
    }
}

function selectOption(selectedOption, clickedButton) {
    // Remove 'selected' class from all options for the current question
    Array.from(optionsContainer.children).forEach(button => {
        button.classList.remove('selected');
    });

    // Add 'selected' class to the clicked button
    clickedButton.classList.add('selected');
    userAnswers[currentQuestionIndex] = selectedOption;
}

function updateNavigationButtons() {
    prevButton.style.display = currentQuestionIndex > 0 ? 'inline-block' : 'none';
    nextButton.style.display = currentQuestionIndex < questions.length - 1 ? 'inline-block' : 'none';
    skipButton.style.display = currentQuestionIndex < questions.length - 1 ? 'inline-block' : 'none';
    submitButton.style.display = currentQuestionIndex === questions.length - 1 ? 'inline-block' : 'none';
}

function moveToNextQuestion() {
    // If current question was skipped, remove it from skipped list
    const skippedIndex = skippedQuestions.indexOf(currentQuestionIndex);
    if (skippedIndex > -1) {
        skippedQuestions.splice(skippedIndex, 1);
    }

    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        displayQuestion();
    } else if (skippedQuestions.length > 0) {
        // If all initial questions are done, move to skipped questions
        currentQuestionIndex = skippedQuestions.shift(); // Get the first skipped question
        displayQuestion();
    } else {
        showResults();
    }
}

function moveToPrevQuestion() {
    currentQuestionIndex--;
    displayQuestion();
}

function skipQuestion() {
    if (userAnswers[currentQuestionIndex] === null) { // Only skip if not already answered
        skippedQuestions.push(currentQuestionIndex);
    }
    moveToNextQuestion();
}

function showResults() {
    clearInterval(timerInterval); // Stop the timer
    quizSection.style.display = 'none';
    resultSection.style.display = 'block';

    let correctCount = 0;
    let wrongCount = 0;
    let wrongAnswersDetails = [];

    questions.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        if (userAnswer === question.answer) {
            correctCount++;
        } else {
            wrongCount++;
            wrongAnswersDetails.push({
                question: question.question,
                yourAnswer: userAnswer || "Tidak dijawab / Dilewati",
                correctAnswer: question.answer
            });
        }
    });

    totalQuestionsResult.textContent = questions.length;
    correctAnswersResult.textContent = correctCount;
    wrongAnswersResult.textContent = wrongCount;

    wrongAnswersReview.innerHTML = '';
    if (wrongAnswersDetails.length > 0) {
        wrongAnswersDetails.forEach(detail => {
            const reviewItem = document.createElement('div');
            reviewItem.classList.add('review-item');
            reviewItem.innerHTML = `
                <p class="question">Soal: ${detail.question}</p>
                <p>Jawaban Anda: <span class="your-answer">${detail.yourAnswer}</span></p>
                <p>Jawaban Benar: <span class="correct-answer">${detail.correctAnswer}</span></p>
            `;
            wrongAnswersReview.appendChild(reviewItem);
        });
    } else {
        wrongAnswersReview.innerHTML = '<p>Selamat! Tidak ada jawaban yang salah.</p>';
    }
}

// Event Listeners
nextButton.addEventListener('click', moveToNextQuestion);
prevButton.addEventListener('click', moveToPrevQuestion);
skipButton.addEventListener('click', skipQuestion);
submitButton.addEventListener('click', showResults);
reviewButton.addEventListener('click', () => {
    reviewContainer.style.display = reviewContainer.style.display === 'none' ? 'block' : 'none';
});

// Initial display
displayQuestion();

