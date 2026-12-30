/**
 * DATA PORTAL EKSKUL ROBOTIKA SMP NEGERI 1 MANONJAYA
 * -------------------------------------------------------------------
 * Semua data sekolah, statistik, galeri, 12 pertemuan LKPD, naskah
 * podcast 30 detik, kelompok siswa, dan peran ada di file ini agar
 * sangat mudah diedit oleh pembina tanpa menyentuh kode logika.
 */

window.PORTAL_DATA = {
  sekolah: {
    nama: 'SMP Negeri 1 Manonjaya',
    ekskul: 'Ekstrakurikuler Robotika',
    judulPortal: 'Portal Belajar & LKPD Interaktif Robotika',
    tahunAjaran: 'Semester Ganjil / Genap · 1 Semester (12 Pertemuan)',
    lokasi: 'Manonjaya, Kabupaten Tasikmalaya',
    tagline:
      'Jembatan belajar terarah dari logika blok Scratch menuju Python dan praktik nyata Arduino Uno untuk siswa SMP.',
    pejabat: {
      kepalaSekolah: {
        jabatan: 'Kepala Sekolah',
        label: 'Mengetahui,',
        nama: 'Asep Nurulloh',
        nip: 'NIP. ....................',
      },
      pembina: {
        jabatan: 'Pembina Ekskul Robotika',
        label: 'Manonjaya, ....................',
        nama: 'Tata Iswadi',
        nip: 'NIP. ....................',
      },
    },
  },

  pengumuman: {
    id: 'pengumuman-p1-p2-aktif',
    judul: 'Modul Aktif Semester Ini',
    isi: 'LKPD Pertemuan 1 (Logika Urutan) dan Pertemuan 2 (Hello Arduino: LED) sudah aktif dan siap digunakan oleh seluruh kelompok.',
    tautan: [
      {label: 'Buka Pertemuan 1', href: 'lkpd/pertemuan-1.html'},
      {label: 'Buka Pertemuan 2', href: 'lkpd/pertemuan-2.html'},
    ],
  },

  statistik: [
    {
      angka: '25',
      satuan: 'Siswa',
      judul: 'Peserta aktif',
      keterangan: 'Terlibat penuh dalam praktik pemrograman & perakitan',
    },
    {
      angka: '5',
      satuan: 'Kelompok',
      judul: 'Kit Arduino Uno',
      keterangan: 'Masing-masing 5 siswa dengan 1 kit perangkat lengkap',
    },
    {
      angka: '12',
      satuan: 'Pertemuan',
      judul: 'Program 1 semester',
      keterangan: 'Durasi 90 menit per sesi terstruktur setiap pekan',
    },
    {
      angka: '3',
      satuan: 'Level',
      judul: 'Piagam otomatis',
      keterangan: 'Tahap Dasar, Sensor, dan Proyek akhir semester',
    },
  ],

  timelineSesi: [
    {
      tahap: '01',
      judul: 'Briefing & Podcast',
      durasi: 10,
      persen: 11,
      warna: 'sky',
      ringkasan:
        'Apersepsi singkat, putar atau baca naskah podcast 30 detik, pembagian peran, dan cek kelengkapan kit Arduino.',
    },
    {
      tahap: '02',
      judul: 'LKPD & Simulasi',
      durasi: 30,
      persen: 33,
      warna: 'teal',
      ringkasan:
        'Diskusi konsep lewat Scratch ke Python, menyusun alur logika (flowchart), dan simulasi rangkaian di laptop.',
    },
    {
      tahap: '03',
      judul: 'Praktik Arduino',
      durasi: 35,
      persen: 39,
      warna: 'indigo',
      ringkasan:
        'Perakit memasang komponen pada breadboard, Programmer mengunggah kode, Penguji memastikan hasil berjalan tepat.',
    },
    {
      tahap: '04',
      judul: 'Demo & Piagam',
      durasi: 15,
      persen: 17,
      warna: 'amber',
      ringkasan:
        'Demonstrasi singkat tiap kelompok, catatan Dokumentator, centang tracker progres, dan pencatatan target piagam.',
    },
  ],

  galeri: [
    {
      id: 'galeri-1',
      gambar: 'src/assets/images/gallery_arduino_led_1798259884384.jpg',
      judul: 'Praktik Rangkaian LED Arduino Uno',
      keterangan:
        'Siswa memasang LED hijau, resistor, dan kabel jumper pada breadboard saat sesi pengenalan output digital.',
      kategori: 'Pertemuan 2 · Dasar',
    },
    {
      id: 'galeri-2',
      gambar: 'src/assets/images/gallery_scratch_coding_1798259884004.jpg',
      judul: 'Transisi Logika Scratch ke Python',
      keterangan:
        'Kolaborasi Programmer dan Ketua menyusun alur logika blok sebelum menerjemahkannya ke sintaks kode teks.',
      kategori: 'Pertemuan 1 · Dasar',
    },
    {
      id: 'galeri-3',
      gambar: 'src/assets/images/gallery_ultrasonic_sensor_1798259883403.jpg',
      judul: 'Eksperimen Sensor & Aktuator Mini',
      keterangan:
        'Pengujian prototipe sasis akrilik dengan modul OLED, motor servo mikro, dan koneksi pin Arduino Uno.',
      kategori: 'Pertemuan 8–9 · Sensor',
    },
    {
      id: 'galeri-4',
      gambar: 'src/assets/images/gallery_team_showcase_1798259883472.jpg',
      judul: 'Demo Kelompok & Uji Lintasan',
      keterangan:
        'Lima anggota kelompok bersama-sama mendemonstrasikan robot prototipe hasil proyek akhir di laboratorium sekolah.',
      kategori: 'Pertemuan 12 · Proyek',
    },
  ],

  peranList: [
    {
      nama: 'Ketua',
      singkat: 'KT',
      tugas: 'Memimpin diskusi, membagi waktu 90 menit, dan presentasi demo.',
    },
    {
      nama: 'Programmer',
      singkat: 'PR',
      tugas: 'Menyusun blok Scratch, menerjemahkan ke Python/Arduino, dan upload kode.',
    },
    {
      nama: 'Perakit',
      singkat: 'RK',
      tugas: 'Merangkai komponen di breadboard, kabel jumper, serta kerapian kit.',
    },
    {
      nama: 'Penguji',
      singkat: 'PG',
      tugas: 'Memverifikasi kabel, mencari bug logika, dan menguji keamanan daya.',
    },
    {
      nama: 'Dokumentator',
      singkat: 'DK',
      tugas: 'Mencatat hasil uji di LKPD, memfoto rangkaian, dan mengisi refleksi tim.',
    },
  ],

  // 25 siswa terbagi dalam 5 kelompok (silakan sesuaikan nama asli siswa di sini atau lewat tombol Ubah Nama di halaman)
  kelompok: [
    {
      id: 1,
      nama: 'Kelompok 1',
      julukan: 'Tim Servo Alpha',
      kit: 'Kit Arduino Uno #1',
      anggota: [
        'Ahmad Fauzan',
        'Alya Putri Rahma',
        'Bima Pratama',
        'Citra Lestari',
        'Daffa Ramadhan',
      ],
    },
    {
      id: 2,
      nama: 'Kelompok 2',
      julukan: 'Tim Sensor Beta',
      kit: 'Kit Arduino Uno #2',
      anggota: [
        'Dewi Anggraini',
        'Fajar Nugroho',
        'Gita Maharani',
        'Hafiz Maulana',
        'Intan Permata',
      ],
    },
    {
      id: 3,
      nama: 'Kelompok 3',
      julukan: 'Tim Logika Gamma',
      kit: 'Kit Arduino Uno #3',
      anggota: [
        'Kaila Salsabila',
        'Lukman Hakim',
        'Maya Puspita',
        'Nabil Saputra',
        'Putri Ayu Ningsih',
      ],
    },
    {
      id: 4,
      nama: 'Kelompok 4',
      julukan: 'Tim Sirkuit Delta',
      kit: 'Kit Arduino Uno #4',
      anggota: [
        'Rafi Hidayat',
        'Raisa Nuraini',
        'Reza Kurniawan',
        'Salma Azzahra',
        'Tegar Wijaya',
      ],
    },
    {
      id: 5,
      nama: 'Kelompok 5',
      julukan: 'Tim Proyek Epsilon',
      kit: 'Kit Arduino Uno #5',
      anggota: [
        'Tiara Safitri',
        'Vina Oktaviani',
        'Wahyu Setiawan',
        'Zahra Amelia',
        'Zaki Mubarok',
      ],
    },
  ],

  // 12 Pertemuan LKPD: gunakan tersedia: true agar tautan aktif
  pertemuan: [
    {
      id: 1,
      kode: 'P01',
      judul: 'Logika Urutan',
      level: 'Dasar',
      tersedia: true,
      url: 'lkpd/pertemuan-1.html',
      durasi: '90 menit',
      ringkasan:
        'Memahami algoritma berurutan, dekomposisi langkah, dan menerjemahkan blok perintah Scratch menjadi pseudocode Python.',
      fokusKode: 'Scratch ke Python',
      tujuan:
        'Siswa mampu menyusun langkah algoritma berurutan secara tepat dan mengenali kesalahan urutan (bug).',
      komponen: 'Laptop, kartu alur algoritma, lembar LKPD digital',
      podcast: {
        judul: 'Mengapa Robot Butuh Urutan yang Tepat?',
        durasi: '30 detik',
        pembicara: 'Pembina Robotika',
        naskah:
          'Halo sobat robotika SMP Negeri 1 Manonjaya! Pernah bayangkan apa jadinya kalau kita menuang teh sebelum air panas? Robot juga begitu. Di pertemuan pertama ini, kita akan belajar logika urutan atau sequence. Sebelum menyentuh kabel Arduino, kita melatih otak dulu lewat blok Scratch dan langkah sederhana ala Python. Ingat: robot itu super cepat, tapi hanya patuh pada urutan perintah yang kita tulis. Siapkan kelompokmu, pastikan peran aktif, dan mari pecahkan tantangan pertama hari ini!',
      },
    },
    {
      id: 2,
      kode: 'P02',
      judul: 'Hello Arduino: LED',
      level: 'Dasar',
      tersedia: true,
      url: 'lkpd/pertemuan-2.html',
      durasi: '90 menit',
      ringkasan:
        'Mengenal bagian papan Arduino Uno, breadboard, polaritas LED, resistor pelindung, dan kode berkedip pertama (Blink).',
      fokusKode: 'Python ke Arduino',
      tujuan:
        'Siswa mampu merangkai LED dengan resistor 220 ohm secara aman dan memprogram LED berkedip dengan pin digital.',
      komponen: 'Arduino Uno, kabel USB, breadboard, LED merah/hijau, resistor 220Ω, jumper',
      podcast: {
        judul: 'Menyalakan Cahaya Pertama dengan Kode',
        durasi: '30 detik',
        pembicara: 'Pembina Robotika',
        naskah:
          'Selamat datang kembali, tim robotika! Hari ini adalah momen bersejarah: untuk pertama kalinya kode buatan kalian akan menyalakan perangkat nyata. Kita akan kenalan dengan papan Arduino Uno, kaki panjang dan pendek LED, serta fungsi resistor supaya LED tidak rusak. Perakit fokus pada rangkaian breadboard, Programmer siapkan perintah nyala dan mati, lalu Penguji cek sambungan sebelum kabel USB dicolokkan. Yuk buat lampu LED kelompokmu berkedip rapi sesuai ritme yang diminta!',
      },
    },
    {
      id: 3,
      kode: 'P03',
      judul: 'Lampu Lalu Lintas (Loop)',
      level: 'Dasar',
      tersedia: false,
      url: '',
      durasi: '90 menit',
      ringkasan:
        'Mengendalikan 3 LED (merah, kuning, hijau) secara berulang menggunakan perulangan dan pengaturan waktu delay.',
      fokusKode: 'Perulangan (Loop)',
      tujuan:
        'Siswa mampu mengendalikan banyak output digital secara bergantian menggunakan logika pengulangan waktu.',
      komponen: 'Arduino Uno, 3 LED (merah/kuning/hijau), 3 resistor 220Ω, breadboard, jumper',
      podcast: {
        judul: 'Rahasia Ketertiban di Persimpangan Jalan',
        durasi: '30 detik',
        pembicara: 'Pembina Robotika',
        naskah:
          'Halo semuanya! Saat menyeberang jalan, kita percaya pada lampu lalu lintas yang tidak pernah lelah berganti warna. Bagaimana caranya? Jawabannya ada di konsep perulangan atau loop. Hari ini setiap kelompok akan merakit tiga LED sekaligus dan mengatur jeda waktu yang aman agar merah, kuning, dan hijau tidak menyala bersamaan. Perhatikan pola angkanya, hitung durasi dalam milidetik, dan uji ketepatan waktunya bersama Penguji!',
      },
    },
    {
      id: 4,
      kode: 'P04',
      judul: 'Tombol & Logika Jika-Maka',
      level: 'Dasar',
      tersedia: false,
      url: '',
      durasi: '90 menit',
      ringkasan:
        'Membaca input push button dan mengambil keputusan otomatis memakai percabangan if-else dari Scratch ke Arduino.',
      fokusKode: 'Percabangan (If-Else)',
      tujuan:
        'Siswa mampu membaca sinyal digital HIGH/LOW dari tombol dan menghubungkannya ke respons LED.',
      komponen: 'Arduino Uno, push button, LED, resistor 220Ω & 10kΩ (atau INPUT_PULLUP), jumper',
      podcast: {
        judul: 'Saat Robot Mulai Mengambil Keputusan',
        durasi: '30 detik',
        pembicara: 'Pembina Robotika',
        naskah:
          'Tim hebat Manonjaya, sampai minggu lalu robot kita hanya berjalan satu arah. Hari ini kita naik level! Dengan satu tombol kecil, program kalian akan belajar berkata: jika tombol ditekan, maka lakukan aksi. Ini adalah fondasi kecerdasan dasar pada setiap perangkat elektronik di rumah kita, mulai dari bel pintu sampai mesin cuci. Ayo rangkai dengan teliti dan pastikan tidak ada pin yang salah tancap!',
      },
    },
    {
      id: 5,
      kode: 'P05',
      judul: 'Buzzer & Melodi Sederhana',
      level: 'Dasar',
      tersedia: false,
      url: '',
      durasi: '90 menit',
      ringkasan:
        'Menghasilkan nada suara dengan frekuensi berbeda menggunakan buzzer pasif serta membuat alarm tanda peringatan.',
      fokusKode: 'Fungsi & Variabel',
      tujuan:
        'Siswa mampu memanfaatkan variabel frekuensi nada dan fungsi sederhana untuk menyusun pola bunyi.',
      komponen: 'Arduino Uno, buzzer pasif/aktif, push button, LED indikator, jumper',
      podcast: {
        judul: 'Mengubah Angka Frekuensi Menjadi Musik',
        durasi: '30 detik',
        pembicara: 'Pembina Robotika',
        naskah:
          'Hai para kreator! Kali ini robot kalian tidak hanya bisa berkedip, tapi juga bisa bersuara. Dengan modul buzzer, angka frekuensi yang kalian tulis di kode akan berubah menjadi nada pendek atau panjang. Coba susun irama alarm sederhana atau potongan lagu pendek untuk merayakan keberhasilan timmu. Jangan lupa atur jeda antar nada supaya bunyinya terdengar jernih dan nyaman di telinga!',
      },
    },
    {
      id: 6,
      kode: 'P06',
      judul: 'Sensor Cahaya (LDR)',
      level: 'Sensor',
      tersedia: false,
      url: '',
      durasi: '90 menit',
      ringkasan:
        'Mempelajari input analog dengan sensor LDR untuk membangun prototipe lampu jalan otomatis saat ruangan gelap.',
      fokusKode: 'Input Analog',
      tujuan:
        'Siswa mampu membaca rentang nilai analog 0–1023 dan menentukan nilai ambang batas (threshold).',
      komponen: 'Arduino Uno, sensor LDR, resistor 10kΩ, LED putih/kuning, breadboard, jumper',
      podcast: {
        judul: 'Lampu Jalan yang Tahu Kapan Malam Tiba',
        durasi: '30 detik',
        pembicara: 'Pembina Robotika',
        naskah:
          'Selamat datang di level Sensor! Pernah perhatikan lampu taman yang otomatis menyala saat magrib? Rahasianya adalah sensor cahaya LDR. Berbeda dengan tombol yang hanya punya kondisi hidup atau mati, sensor analog membaca gradasi terang dan redup. Hari ini kita akan membaca angka sensornya dan menentukan batas kapan LED harus menyala sendiri. Tutup sensor dengan tangan kalian, dan lihat keajaiban otomatisasi bekerja!',
      },
    },
    {
      id: 7,
      kode: 'P07',
      judul: 'Sensor Suhu & Kelembapan',
      level: 'Sensor',
      tersedia: false,
      url: '',
      durasi: '90 menit',
      ringkasan:
        'Membaca data suhu udara ruangan menggunakan sensor DHT11/LM35 dan menampilkan indikator peringatan panas.',
      fokusKode: 'Library & Data',
      tujuan:
        'Siswa mampu memakai library sensor untuk membaca suhu derajat Celsius dan menyalakan indikator status.',
      komponen: 'Arduino Uno, sensor DHT11/LM35, LED hijau & merah, buzzer, jumper',
      podcast: {
        judul: 'Mengukur Panas Ruangan Secara Digital',
        durasi: '30 detik',
        pembicara: 'Pembina Robotika',
        naskah:
          'Halo sobat teknologi! Bagaimana AC di kantor atau gedung tahu kapan harus mendinginkan ruangan? Semuanya berawal dari sensor suhu. Hari ini kelompok kalian akan membaca kondisi udara sekitar dalam satuan derajat Celsius langsung dari papan Arduino. Bila suhu melewati batas nyaman yang kalian atur, indikator peringatan akan menyala otomatis. Dokumentator jangan lupa catat perubahan suhu saat uji coba!',
      },
    },
    {
      id: 8,
      kode: 'P08',
      judul: 'Sensor Jarak Ultrasonik',
      level: 'Sensor',
      tersedia: false,
      url: '',
      durasi: '90 menit',
      ringkasan:
        'Mengukur jarak benda di depan sensor HC-SR04 menggunakan prinsip pantulan gelombang suara seperti kelelawar.',
      fokusKode: 'Rumus & Kalibrasi',
      tujuan:
        'Siswa mampu menghitung jarak dalam sentimeter dari waktu pantul gelombang ultrasonik dan membandingkannya dengan penggaris.',
      komponen: 'Arduino Uno, sensor HC-SR04, buzzer, LED, penggaris 30 cm, jumper',
      podcast: {
        judul: 'Melihat Dunia dengan Pantulan Suara',
        durasi: '30 detik',
        pembicara: 'Pembina Robotika',
        naskah:
          'Tahukah kalian kalau sensor jarak ultrasonik bekerja persis seperti cara kelelawar terbang di kegelapan? Modul HC-SR04 mengirim gelombang suara yang tidak terdengar manusia, lalu menghitung waktu pantulannya untuk tahu seberapa dekat sebuah objek. Hari ini kita akan menguji akurasinya menggunakan penggaris sungguhan. Siap mengubah robot kalian menjadi pendeteksi rintangan?',
      },
    },
    {
      id: 9,
      kode: 'P09',
      judul: 'Motor Servo & Gerak Sudut',
      level: 'Sensor',
      tersedia: false,
      url: '',
      durasi: '90 menit',
      ringkasan:
        'Menggerakkan lengan servo mikro pada sudut 0° sampai 180° untuk membuat palang pintu otomatis berbasis sensor.',
      fokusKode: 'Kontrol Aktuator',
      tujuan:
        'Siswa mampu mengendalikan sudut gerak servo mikro berdasarkan pembacaan sensor jarak secara halus.',
      komponen: 'Arduino Uno, micro servo SG90, sensor HC-SR04, stik es krim/karton, jumper',
      podcast: {
        judul: 'Mengubah Sinyal Menjadi Gerakan Nyata',
        durasi: '30 detik',
        pembicara: 'Pembina Robotika',
        naskah:
          'Halo semuanya! Setelah mampu melihat, mendengar, dan berpikir, sekarang saatnya robot kita bergerak. Dengan motor servo mikro, kalian bisa memerintahkan sudut putar yang presisi dari nol hingga seratus delapan puluh derajat. Bayangkan palang parkir otomatis atau tempat sampah tanpa sentuh—hari ini kalian akan merakit prinsip kerjanya langsung di meja praktik!',
      },
    },
    {
      id: 10,
      kode: 'P10',
      judul: 'Serial Monitor & Tampilan Data',
      level: 'Sensor',
      tersedia: false,
      url: '',
      durasi: '90 menit',
      ringkasan:
        'Menampilkan data pembacaan sensor dan pesan diagnostik rapi pada Serial Monitor untuk memudahkan debugging proyek.',
      fokusKode: 'Komunikasi Serial',
      tujuan:
        'Siswa mampu mengirim dan memformat data angka/teks dari Arduino ke komputer sebagai alat pemantau.',
      komponen: 'Arduino Uno, kabel USB, sensor pilihan kelompok, laptop, LKPD catatan data',
      podcast: {
        judul: 'Berbicara Langsung dengan Papan Arduino',
        durasi: '30 detik',
        pembicara: 'Pembina Robotika',
        naskah:
          'Hai tim robotika! Pernah bingung kenapa rangkaian tidak jalan padahal kabel sudah rapi? Rahasianya adalah Serial Monitor. Lewat jendela ini, Arduino bisa bercerita langsung kepada kita tentang angka sensor dan langkah mana yang sedang dijalankan. Hari ini kita belajar membaca pesan mesin dengan cepat supaya saat masuk tahap proyek nanti, kalian bisa memperbaiki bug seperti insinyur sungguhan!',
      },
    },
    {
      id: 11,
      kode: 'P11',
      judul: 'Perakitan Proyek Mini',
      level: 'Proyek',
      tersedia: false,
      url: '',
      durasi: '90 menit',
      ringkasan:
        'Menggabungkan minimal satu sensor, logika keputusan, dan aktuator menjadi satu karya terapan siap uji coba.',
      fokusKode: 'Integrasi Sistem',
      tujuan:
        'Siswa mampu merancang, merakit, menguji, dan mendokumentasikan prototipe robotika tematik bersama kelompok.',
      komponen: 'Kit Arduino lengkap, kardus/akrilik daur ulang, selotip, sensor & aktuator pilihan',
      podcast: {
        judul: 'Dari Komponen Kecil Menjadi Karya Besar',
        durasi: '30 detik',
        pembicara: 'Pembina Robotika',
        naskah:
          'Akhirnya kita masuk ke level Proyek! Semua keterampilan dari pertemuan satu sampai sepuluh akan bersatu hari ini. Pilih satu ide sederhana yang bermanfaat: palang pintu otomatis, lampu kelas hemat energi, atau alarm jarak aman. Bagi tugas sesuai peran masing-masing, rakit casing yang rapi dan aman, lalu pastikan prototipe siap diuji pada pertemuan puncak minggu depan. Semangat berkarya!',
      },
    },
    {
      id: 12,
      kode: 'P12',
      judul: 'Demo Proyek & Piagam Otomatis',
      level: 'Proyek',
      tersedia: false,
      url: '',
      durasi: '90 menit',
      ringkasan:
        'Presentasi karya akhir 5 kelompok, uji performa di depan kelas, refleksi semester, dan penerbitan piagam penyelesaian.',
      fokusKode: 'Presentasi & Evaluasi',
      tujuan:
        'Siswa mampu mempresentasikan cara kerja, alur kode, serta tantangan penyelesaian proyek secara percaya diri.',
      komponen: 'Prototipe proyek kelompok, laptop, lembar rubrik uji, piagam otomatis portal',
      podcast: {
        judul: 'Rayakan Proses dan Karya Terbaik Timmu',
        durasi: '30 detik',
        pembicara: 'Pembina Robotika',
        naskah:
          'Selamat atas perjalanan luar biasa satu semester ini di Ekskul Robotika SMP Negeri 1 Manonjaya! Hari ini bukan sekadar demo alat, tapi perayaan atas rasa ingin tahu, kerja sama tim, dan keberanian kalian mencoba hal baru meski sempat gagal saat debugging. Jelaskan cara kerja alatmu dengan jelas, dengarkan kelompok lain dengan hormat, dan bersiaplah menerima piagam apresiasi kalian!',
      },
    },
  ],
};
