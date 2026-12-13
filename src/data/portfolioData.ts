import type {
  EducationItem,
  ExpertiseCell,
  PortfolioItem,
  ProfileData,
  SkillCategory,
} from '@/types/portfolio';

export const profileData: ProfileData = {
  badge: 'OPEN TO WORK & COLLABORATION • RF, NETWORK & AIoT ENGINEERING',
  nameFirst: 'Muhammad Ilman',
  nameLast: 'Khakima',
  fullName: 'Muhammad Ilman Khakima',
  slogan: 'Engineering Reliable Signals.',
  headline: 'Telecommunications & RF Engineer • Network Operations & AIoT Developer',
  subHeadline:
    'Mahasiswa Sarjana Terapan (D4) Teknik Telekomunikasi Politeknik Negeri Semarang (IPK 3.70/4.00) dengan sertifikasi kompetensi BNSP RF Engineer dan Cisco CCNA. Berpengalaman sebagai Application Engineer Intern di Rohde & Schwarz Indonesia dalam pengujian instrumen RF, otomasi pengukuran berbasis Python/SCPI, serta pengembangan sistem tertanam IoT, AIoT, dan PCB robotika.',
  email: 'ilmankima@gmail.com',
  whatsappDisplay: '+62 896-5918-0009',
  whatsappUrl: 'https://wa.me/6289659180009',
  linkedinUrl: 'https://linkedin.com/in/muhammadilmankhakima',
  linkedinHandle: 'linkedin.com/in/muhammadilmankhakima',
  location: 'Kendal / Semarang, Jawa Tengah, Indonesia',
  locationClockLabel: 'Semarang',
  cvUrl: '/CV Muhammad Ilman Khakima.pdf',
  photoUrl: '/profile.jpg',
  aboutHeadline: 'RF & Network Engineer',
  aboutSubheadline:
    'Menghubungkan teori sistem telekomunikasi dengan pengujian instrumen RF, jaringan enterprise, dan rekayasa perangkat keras tertanam.',
  aboutParagraphs: [
    'Menempuh pendidikan Sarjana Terapan (D4) Teknik Telekomunikasi di Politeknik Negeri Semarang (2023 – Present, IPK 3.70/4.00) di atas fondasi SMK Negeri 2 Kendal jurusan Teknik Otomasi Industri (rata-rata 88/100), memadukan rekayasa Radio Frekuensi (RF), pemrosesan sinyal digital, jaringan komputer, dan komunikasi serat optik dengan sistem tertanam serta otomasi.',
    'Teruji melalui pengalaman industri sebagai Application Engineer Intern di Rohde & Schwarz Indonesia, kepemimpinan Departemen IT & Media PPNH, unit manufaktur digital D3KAT, riset kelistrikan robot KRSRI, serta berbagai hibah dan prestasi tingkat nasional maupun internasional.',
  ],
  aboutChips: [
    'RF Test & Measurement',
    'Python & SCPI Automation',
    'Cisco CCNA & MikroTik',
    'Embedded IoT & Edge AIoT',
    'PCB Power Distribution',
    '3D Printing & Laser Cutting',
  ],
  aboutBadge: 'BNSP RF Engineer • Cisco CCNA',
  metrics: [
    {
      value: '3.70 / 4.00',
      label: 'GPA D4 Telecom Engineering',
      detail: 'Politeknik Negeri Semarang',
      targetSection: 'experience',
    },
    {
      value: '6 Months',
      label: 'Application Engineer Intern, R&S',
      detail: 'Rohde & Schwarz Indonesia',
      targetSection: 'experience',
    },
    {
      value: 'BNSP & CCNA',
      label: 'Certified RF & Network Engineer',
      detail: 'Kompetensi Nasional & Cisco',
      targetSection: 'awards',
    },
    {
      value: '13+ Honors & Certs',
      label: 'Awards, Grants & HAKI',
      detail: 'IIIEX, PIMNAS, FIM 3, PKM, DJKI',
      targetSection: 'awards',
    },
  ],
  footerCopyright:
    'Â© 2026 Muhammad Ilman Khakima • Telecommunications, RF & AIoT Engineering Portfolio',
};

export const educationItems: EducationItem[] = [
  {
    id: 'edu-polines',
    institution: 'Politeknik Negeri Semarang',
    program: 'D4 Teknik Telekomunikasi (Sarjana Terapan)',
    period: '2023 – Present',
    scoreLabel: 'IPK',
    scoreValue: '3.70 / 4.00',
    active: true,
    logoText: 'POLINES',
    logoSrc: '/logos/polines.png',
    location: 'Semarang, Jawa Tengah',
    subjects: [
      'Radio Frekuensi',
      'IoT',
      'Elektrikal Telekomunikasi',
      'Jaringan Komputer',
      'Sistem Telekomunikasi',
      'Pemrosesan Sinyal Digital',
      'Komunikasi Serat Optik',
    ],
    summary:
      'Fokus pada rekayasa frekuensi radio, sistem telekomunikasi modern, jaringan komputer, DSP, serat optik, dan implementasi sistem IoT.',
  },
  {
    id: 'edu-smk',
    institution: 'SMK Negeri 2 Kendal',
    program: 'Teknik Otomasi Industri',
    period: '2019 – 2023',
    scoreLabel: 'Nilai Rata-rata',
    scoreValue: '88 / 100',
    active: false,
    logoText: 'SMKN2',
    logoSrc: '/logos/smkn2.png',
    location: 'Kendal, Jawa Tengah',
    subjects: ['Mikrokontroler', 'Elektronika', 'IoT', 'Gambar Teknik'],
    summary:
      'Fondasi kuat dalam otomasi industri, pemrograman mikrokontroler, elektronika dasar, konektivitas IoT, serta gambar teknik CAD.',
  },
];

export const workItems: PortfolioItem[] = [
  {
    id: 'work-rs',
    slug: 'rohde-schwarz-intern',
    kind: 'work',
    category: 'RF & Test Measurement',
    title: 'Application Engineer Intern',
    issuer: 'Rohde & Schwarz Indonesia',
    location: 'Jakarta Selatan',
    period: 'Februari 2026 – Juli 2026',
    logoText: 'R&S',
    logoSrc: '/logos/rs.png',
    summary:
      'Pengujian, verifikasi, dan konfigurasi instrumen Test & Measurement RF serta otomasi pengukuran berbasis Python dan SCPI melalui LAN.',
    overview:
      'Menjalani program magang selama 6 bulan pada perusahaan global instrumen Test & Measurement RF dan telekomunikasi. Berperan langsung dalam memastikan kesiapan teknis Spectrum Analyzer, Oscilloscope, dan Signal Generator sebelum demonstrasi pelanggan maupun pengiriman unit.',
    execution: [
      'Menguji parameter, mengonfigurasi, dan memverifikasi Spectrum Analyzer, Oscilloscope, serta Signal Generator sebelum sesi demo atau pengiriman.',
      'Membangun skrip otomasi pengukuran dan remote control instrumen berbasis Python, perintah SCPI, dan antarmuka LAN/TCP-IP.',
      'Mendukung pelaksanaan product demonstration, customer training, serta penyelesaian kebutuhan proyek teknis tim aplikasi.',
    ],
    tools: ['Python', 'SCPI', 'LAN/TCP-IP', 'RF Test & Measurement', 'Instrument Verification'],
    outcomes: [
      'Mempercepat verifikasi parameter instrumen sebelum demo dan pengiriman dengan prosedur terstruktur.',
      'Menyediakan modul otomasi pengukuran SCPI lewat LAN untuk mengurangi pencatatan manual berulang.',
    ],
    photos: [
      { src: '/docs/rs-1.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/rs-2.jpg', caption: 'Dokumentasi 2' },
    ],
  },
  {
    id: 'work-ppnh',
    slug: 'ppnh-it-media',
    kind: 'work',
    category: 'IT Infrastructure & Leadership',
    title: 'Ketua Departemen IT dan Media',
    issuer: 'PPNH',
    location: 'Semarang, Jawa Tengah',
    period: '2024 – Present',
    active: true,
    logoText: 'PPNH',
    logoSrc: '/logos/ppnh.png',
    summary:
      'Memimpin Departemen IT dan Media dalam mengelola infrastruktur jaringan internet lingkungan instansi PPNH (±150 pengguna aktif harian) sekaligus mengatur koordinasi tim kreatif untuk jadwal publikasi media sosial.',
    overview:
      'Memimpin Departemen IT dan Media dalam mengelola infrastruktur jaringan internet lingkungan instansi PPNH (±150 pengguna aktif harian) sekaligus mengatur koordinasi tim kreatif untuk jadwal publikasi media sosial.',
    execution: [
      'Merancang, mengonfigurasi, dan memelihara jaringan internet terpusat berbasis MikroTik RouterOS dan Ruijie Reyee Cloud (4 Managed Switch & 15 Access Point) untuk melayani ±150 pengguna aktif, termasuk manajemen bandwidth per subnet (Ndalem, Media, IoT, Santri).',
      'Mengatur alur kerja tim, menyusun jadwal posting (content scheduling), dan mengoordinasikan publikasi konten media sosial resmi PPNH secara berkala.',
    ],
    tools: [
      'MikroTik RouterOS',
      'Ruijie Reyee Cloud',
      'Network Administration',
      'Team Coordination',
      'Social Media Content Scheduling',
    ],
    outcomes: [
      'Infrastruktur internet instansi berjalan stabil untuk ±150 pengguna aktif harian dengan pembagian bandwidth terstruktur.',
      'Alur publikasi konten media sosial resmi PPNH berjalan terjadwal dan konsisten.',
    ],
    photos: [
      { src: '/docs/ppnh-ruijie.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/ppnh-mikrotik.jpg', caption: 'Dokumentasi 2' },
    ],
  },
  {
    id: 'work-d3kat',
    slug: 'd3kat-ceo-operator',
    kind: 'work',
    category: 'Digital Fabrication & Venture',
    title: 'CEO & Technical Operator',
    issuer: 'Desain, 3D Printing, dan Cutting Akrilik Terbaik (D3KAT)',
    location: 'Semarang',
    period: 'Agustus 2024 – Present',
    active: true,
    logoText: 'D3K',
    logoSrc: '/logos/d3kat.png',
    summary:
      'Mendirikan dan memimpin usaha manufaktur digital untuk layanan desain CAD, 3D printing presisi, dan pemotongan akrilik.',
    overview:
      'Mendirikan sekaligus mengoperasikan D3KAT sebagai unit bisnis manufaktur digital di Semarang. Menangani keseluruhan alur teknis mulai dari pemodelan CAD 2D/3D, optimasi parameter produksi, hingga perawatan mesin secara berkelanjutan.',
    execution: [
      'Mengelola alur kerja desain 3D/2D hingga produk jadi untuk kebutuhan purwarupa rekayasa maupun pesanan kustom.',
      'Mengoperasikan, mengkalibrasi, dan merawat armada 3D printer serta mesin pemotong akrilik agar presisi dimensi terjaga.',
      'Memimpin operasional bisnis, penjadwalan produksi, serta pengembangan kapasitas melalui dukungan hibah inkubasi PMW POLINES.',
    ],
    tools: ['3D Printing', 'Acrylic Laser Cutting', 'CAD', 'Rapid Prototyping', 'Operations Management'],
    outcomes: [
      'Memperoleh pendanaan inkubasi Hibah PMW POLINES untuk ekspansi mesin dan operasional.',
      'Menghasilkan komponen enclosure dan mekanik presisi untuk berbagai purwarupa IoT, AIoT, dan proyek riset.',
    ],
    photos: [
      { src: '/docs/d3kat-1.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/d3kat-2.jpg', caption: 'Dokumentasi 2' },
    ],
  },
  {
    id: 'work-mebel',
    slug: 'mebel-internasional-electrical',
    kind: 'work',
    category: 'Industrial Electrical',
    title: 'Teknisi & Perawatan',
    issuer: 'CV. Mebel Internasional',
    location: 'Semarang',
    period: 'Mei 2022 – Desember 2022',
    logoText: 'MI',
    logoSrc: '/logos/mebel.png',
    summary:
      'Perancangan jalur instalasi listrik kantor dan mesin produksi, pengelolaan CCTV tiap ruangan, penarikan kabel telepon antar gedung, serta pemeliharaan preventif.',
    overview:
      'Bertanggung jawab atas keandalan sistem kelistrikan dan infrastruktur komunikasi/keamanan operasional di lingkungan manufaktur furnitur. Menangani instalasi listrik, pengelolaan CCTV di tiap ruangan, jaringan kabel telepon antar gedung, serta pemeliharaan rutin.',
    execution: [
      'Merancang dan membuat jalur instalasi kelistrikan untuk kebutuhan area kantor dan mesin-mesin produksi.',
      'Mengelola, memasang, dan merawat sistem CCTV di tiap ruangan serta jaringan kabel telepon antar gedung.',
      'Melakukan inspeksi berkala, pemeliharaan preventif panel distribusi, dan perbaikan cepat saat terjadi gangguan.',
    ],
    tools: ['Industrial Electrical', 'CCTV Installation', 'Inter-Building Telephony', 'Panel Wiring', 'Preventive Maintenance'],
    outcomes: [
      'Memastikan jalur distribusi daya kantor dan mesin produksi beroperasi aman dan tertata.',
      'Menekan waktu henti gangguan kelistrikan melalui pemeriksaan rutin.',
    ],
    photos: [],
  },
];

export const organizationItems: PortfolioItem[] = [
  {
    id: 'org-krsri',
    slug: 'krsri-airones-fx',
    kind: 'organization',
    category: 'Robotics & Embedded Hardware',
    title: 'Divisi Elektrikal — Tim KRSRI (Airones FX)',
    issuer: 'Polines Robotic Evolution',
    location: 'Semarang',
    period: 'Desember 2023 – Present',
    active: true,
    logoText: 'KRSRI',
    logoSrc: '/logos/krsri.png',
    summary:
      'Riset kelistrikan robot berkaki SAR, desain skematik dan layout PCB khusus, serta integrasi sensor dan aktuator lintas divisi.',
    overview:
      'Anggota Divisi Elektrikal pada tim Kontes Robot SAR Indonesia (KRSRI) Airones FX di bawah naungan Polines Robotic Evolution. Fokus utama pada keandalan distribusi daya dan kebersihan sinyal kontrol untuk robot berkaki.',
    execution: [
      'Melakukan riset arsitektur kelistrikan robot berkaki untuk skenario misi pencarian dan penyelamatan (SAR).',
      'Merancang skematik dan layout custom PCB guna mengintegrasikan sistem daya baterai, aktuator servo, sensor, dan mikrokontroler.',
      'Melaksanakan pengujian integrasi perangkat keras secara intensif bersama divisi mekanik dan pemrograman.',
    ],
    tools: ['PCB Design', 'Power Distribution', 'Embedded Robotics', 'Hardware Integration'],
    outcomes: [
      'Menghasilkan sistem distribusi daya dan PCB custom yang memisahkan jalur arus tinggi servo dari jalur sinyal mikrokontroler.',
      'Meningkatkan stabilitas pembacaan sensor serta keandalan komunikasi internal robot saat manuver berat.',
    ],
    photos: [
      { src: '/docs/project-pcb-1.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/project-pcb-2.jpg', caption: 'Dokumentasi 2' },
    ],
  },
  {
    id: 'org-imaken',
    slug: 'imaken-polines-pr',
    kind: 'organization',
    category: 'Public Relations & Organization',
    title: 'Divisi Hubungan Masyarakat',
    issuer: 'Ikatan Mahasiswa Kendal Politeknik Negeri Semarang',
    location: 'Semarang',
    period: 'Desember 2023 – Agustus 2025',
    logoText: 'IMK',
    logoSrc: '/logos/imaken.png',
    summary:
      'Mengelola komunikasi eksternal, membangun kemitraan strategis, serta memublikasikan program dan kegiatan organisasi mahasiswa daerah.',
    overview:
      'Berperan sebagai penghubung antara organisasi mahasiswa daerah Ikatan Mahasiswa Kendal (IMAKEN) Polines dengan pihak eksternal, mitra kelembagaan, dan komunitas mahasiswa.',
    execution: [
      'Menyusun dan menjalankan strategi komunikasi eksternal untuk sosialisasi program kerja dan kegiatan kemasyarakatan.',
      'Membangun relasi kemitraan dengan organisasi eksternal, pemangku kepentingan kampus, serta mitra pendukung acara.',
      'Mengelola publikasi media kegiatan secara konsisten dan komunikatif.',
    ],
    tools: ['Public Relations', 'External Communication', 'Media Publication'],
    outcomes: [
      'Memperluas jangkauan publikasi kegiatan organisasi dan menjaga koordinasi kemitraan eksternal tetap solid.',
    ],
    photos: [
      { src: '/docs/imaken-1.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/imaken-2.jpg', caption: 'Dokumentasi 2' },
    ],
  },
];

export const projectItems: PortfolioItem[] = [
  {
    id: 'proj-rf',
    slug: 'rf-automation',
    kind: 'project',
    category: 'RF & Telecom',
    title: 'Automated RF Instrument Control & Measurement Data Logging (Python + SCPI)',
    issuer: 'Rohde & Schwarz Indonesia / RF Lab Automation',
    location: 'Jakarta Selatan',
    period: '2026',
    summary:
      'Otomasi pengendalian instrumen Test & Measurement jarak jauh menggunakan Python, protokol SCPI, dan komunikasi LAN untuk akuisisi data RF secara otomatis dan presisi.',
    overview:
      'Mengatasi lamanya pengujian berulang dan risiko kesalahan pencatatan manual dengan skrip Python modular berbasis protokol SCPI untuk konfigurasi parameter instrumen (frekuensi, span, level daya) dan ekspor hasil pengukuran otomatis.',
    execution: [
      'Merancang skrip Python modular berbasis protokol SCPI melalui antarmuka LAN/TCP-IP untuk kendali instrumen Test & Measurement.',
      'Mengotomatiskan konfigurasi parameter frekuensi, span, dan level daya sebelum akuisisi pengukuran.',
      'Membangun pipeline ekspor hasil pengukuran otomatis agar bebas dari kesalahan pencatatan manual.',
    ],
    tools: ['Python', 'SCPI Protocol', 'LAN Control', 'RF Instrumentation', 'Test Automation'],
    outcomes: [
      'Mengatasi lamanya pengujian berulang sekaligus mengeliminasi risiko kesalahan pencatatan manual.',
      'Menghasilkan log pengukuran RF terstruktur dan presisi secara otomatis.',
    ],
    photos: [
      { src: '/docs/project-rf-1.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/project-rf-2.jpg', caption: 'Dokumentasi 2' },
    ],
    flow: {
      input: 'Control PC (Python + SCPI)',
      process: 'LAN / TCP-IP ⇄ RF Test Instrument',
      output: 'Automated Data Logger',
    },
  },
  {
    id: 'proj-thermavisiona',
    slug: 'thermavisiona',
    kind: 'project',
    category: 'IoT & AIoT',
    title: 'Thermavisiona — AIoT Adaptive AC Control System Based on Edge Occupancy Detection',
    issuer: 'AIoT Energy Efficiency Research',
    location: 'Semarang',
    period: '2025 – 2026',
    summary:
      'Sistem kendali suhu dan operasional AC adaptif berbasis AIoT menggunakan algoritma Edge Impulse FOMO pada ESP32-S3 dan kamera OV5647 untuk deteksi jumlah penghuni ruangan secara real-time guna efisiensi energi.',
    overview:
      'Integrasi 4 node perangkat fisik (TH-Sense berbasis ESP32-S3 + kamera 5MP OV5647 dengan model Edge Impulse FOMO, TH-Sensor suhu/kelembaban SHT30, TH-Supervise kendali AC Infrared, dan TH-Socket smart relay + sensor daya HLW8032) yang terhubung melalui broker MQTT Mosquitto VPS ke Web Dashboard & aplikasi Android.',
    execution: [
      'Melatih dan men-deploy model deteksi okupansi Edge Impulse FOMO pada ESP32-S3 dengan kamera 5MP OV5647 (TH-Sense).',
      'Mengintegrasikan node TH-Sensor (SHT30), TH-Supervise (kendali Infrared AC), dan TH-Socket (smart relay + sensor daya HLW8032).',
      'Menghubungkan seluruh node melalui Mosquitto MQTT Broker di VPS menuju Web Dashboard & aplikasi Android via WebSocket/HTTP.',
    ],
    tools: [
      'ESP32-S3',
      'Edge Impulse FOMO',
      'MQTT Mosquitto',
      'OV5647 Vision',
      'SHT30 & HLW8032',
      'AIoT Energy Efficiency',
    ],
    outcomes: [
      'Mengoptimalkan suhu dan operasional AC secara adaptif sesuai jumlah penghuni ruangan real-time.',
      'Menyediakan pemantauan konsumsi daya (HLW8032) dan kontrol jarak jauh terintegrasi.',
    ],
    photos: [
      { src: '/docs/thermavisiona-1.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/thermavisiona-2.jpg', caption: 'Dokumentasi 2' },
    ],
    flow: {
      input: 'TH-Sense (ESP32-S3 + OV5647 FOMO) & TH-Sensor (SHT30)',
      process: 'Mosquitto MQTT Broker (VPS) ⇄ WebSocket / HTTP',
      output: 'Web & Android Dashboard + TH-Supervise (IR) & TH-Socket (HLW8032)',
    },
  },
  {
    id: 'proj-tofusi',
    slug: 'tofusi',
    kind: 'project',
    category: 'IoT & AIoT',
    title: 'Tofusi — Automated Timer-Based Tofu Sieving Machine (PKM-PI, PIMNAS 37, HAKI & IIIEX Gold)',
    issuer: 'PKM-PI Kemendikbudristek, DJKI & IIIEX',
    location: 'Semarang / Surabaya',
    period: '2024 – 2025',
    summary:
      'Inovasi mesin pengayak sari kedelai otomatis berbasis kontrol timer presisi dari program PKM Penerapan IPTEK (PKM-PI) Kemendikbudristek, Finalis Poster PIMNAS ke-37, terdaftar HAKI, dan meraih Gold Medal IIIEX 2025.',
    overview:
      'Menggantikan proses pengayakan tahu manual pada mitra UMKM melalui program PKM Penerapan IPTEK (PKM-PI) dengan sistem elektromekanis otomatis berbasis kontrol timer presisi. Inovasi ini lolos hingga Finalis Poster Digital PIMNAS ke-37 UNAIR, memperoleh sertifikat HAKI (Hak Cipta), serta meraih Gold Medal pada IIIEX 2025 dengan keunggulan pada aspek manajemen dan strategi penjualan.',
    execution: [
      'Merancang unit kendali timer terprogram beserta sistem proteksi AC & safety breaker untuk lingkungan produksi UMKM.',
      'Mengintegrasikan penggerak motor dengan mekanisme ayakan sari kedelai agar penyaringan higienis dan seragam.',
      'Menyelesaikan implementasi mitra PKM-PI, pelaporan PIMNAS ke-37, pendaftaran HAKI DJKI, serta pitching IIIEX 2025.',
    ],
    tools: [
      'PKM Penerapan IPTEK',
      'PIMNAS 37',
      'HAKI Certified',
      'Gold Medal IIIEX 2025',
      'Appropriate Tech',
    ],
    outcomes: [
      'Meningkatkan efisiensi dan konsistensi pengayakan sari kedelai pada mitra UMKM tahu.',
      'Meraih pendanaan PKM-PI, Finalis Poster PIMNAS 37, Sertifikat HAKI DJKI, dan Gold Medal IIIEX 2025.',
    ],
    photos: [
      { src: '/docs/tofusi-1.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/tofusi-2.jpg', caption: 'Dokumentasi 2' },
    ],
    flow: {
      input: 'AC Power & Safety Breaker',
      process: 'Programmable Timer Control Unit',
      output: 'Motor Drive & Sieving Mechanism',
    },
  },
  {
    id: 'proj-ppnh-network',
    slug: 'ppnh-network',
    kind: 'project',
    category: 'RF & Telecom',
    title: 'Institutional Wi-Fi & MikroTik Bandwidth Management Architecture (PPNH)',
    issuer: 'PPNH',
    location: 'Semarang, Jawa Tengah',
    period: '2024 – Present',
    summary:
      'Perancangan, implementasi, dan pemeliharaan infrastruktur jaringan internet instansi PPNH untuk ±150 pengguna aktif menggunakan MikroTik RouterOS, 4 Managed Switch, dan 15 Access Point Ruijie Reyee.',
    overview:
      'Konfigurasi manajemen bandwidth Simple Queues 215 Mbps di MikroTik RouterOS dengan segmentasi 4 subnet independen (Ndalem 172.16.50.0/24 - 50M, Media 172.16.4.0/24 - 150M/100M, IoT 172.17.1.0/24 - 30M, dan Santri 172.16.0.0/22 - 200M) serta pengelolaan terpusat 4 Switch dan 15 AP melalui Ruijie Reyee Cloud.',
    execution: [
      'Mengonfigurasi manajemen bandwidth Simple Queues 215 Mbps di MikroTik RouterOS dengan segmentasi 4 subnet independen.',
      'Mengintegrasikan 4x Ruijie Managed Switches serta 15x Access Points (1x EAP602, 9x RAP2200-E, 5x RAP2200-F).',
      'Melakukan monitoring, pemeliharaan berkala, dan optimasi cakupan Wi-Fi melalui Ruijie Reyee Cloud.',
    ],
    tools: [
      'MikroTik RouterOS',
      'Simple Queues',
      'Ruijie Reyee Cloud',
      'Enterprise Wi-Fi',
      'Subnetting',
      'Network Operations',
    ],
    outcomes: [
      'Melayani ±150 pengguna aktif harian secara stabil tanpa bottleneck antar-subnet.',
      'Visibilitas dan kontrol terpusat seluruh perangkat switch dan access point melalui cloud.',
    ],
    photos: [
      { src: '/docs/ppnh-mikrotik.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/ppnh-ruijie.jpg', caption: 'Dokumentasi 2' },
    ],
    flow: {
      input: 'ISP Gateway (215 Mbps)',
      process: 'MikroTik RouterOS (Simple Queues & 4 Subnets) → 4x Ruijie Managed Switches',
      output: '15x Access Points (1x EAP602, 9x RAP2200-E, 5x RAP2200-F) → ±150 Active Users',
    },
  },
  {
    id: 'proj-ooca',
    slug: 'ooca',
    kind: 'project',
    category: 'IoT & AIoT',
    title: 'OOCA — Boneka Interaktif AIoT untuk Perkembangan Stimulus Bicara Anak (Bronze Medal NEIRA3 UGM)',
    issuer: 'NEIRA3 HIMA Kehutanan UGM',
    location: 'Yogyakarta',
    period: '2026',
    summary:
      'Inovasi perangkat pendamping edukatif berbentuk boneka interaktif berbasis Artificial Intelligence of Things (AIoT) untuk membantu menstimulasi kemampuan komunikasi dan perkembangan bicara anak secara interaktif.',
    overview:
      'Perancangan sistem tertanam berbasis mikrokontroler dan pemrosesan suara cerdas yang merespons interaksi anak secara edukatif dan ramah anak, dilengkapi perencanaan model bisnis yang meraih Bronze Medal pada Kompetisi Business Plan NEIRA3 HIMA Kehutanan UGM 2026.',
    execution: [
      'Merancang arsitektur input audio & sensor sentuh berbasis ESP32 dengan pemrosesan suara cerdas.',
      'Menghubungkan sistem respons suara interaktif dengan fitur pemantauan orang tua melalui Wi-Fi / Cloud AI.',
      'Menyusun model bisnis dan mempresentasikan kelayakan komersialisasi pada kompetisi NEIRA3 UGM.',
    ],
    tools: [
      'ESP32',
      'AIoT Voice Interaction',
      'Edge AI',
      'Bronze Medal NEIRA3 UGM',
      'Smart Toy Prototype',
    ],
    outcomes: [
      'Menghasilkan purwarupa boneka interaktif edukatif untuk stimulasi komunikasi anak.',
      'Meraih Bronze Medal pada Kompetisi Business Plan NEIRA3 UGM 2026.',
    ],
    photos: [
      { src: '/docs/ooca-1.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/ooca-2.jpg', caption: 'Dokumentasi 2' },
    ],
    flow: {
      input: 'Audio & Touch Sensor Input',
      process: 'ESP32 / Edge AI Voice Processing ⇄ Wi-Fi / Cloud AI',
      output: 'Interactive Voice Response & Parent Monitoring',
    },
  },
  {
    id: 'proj-luminaguard',
    slug: 'luminaguard',
    kind: 'project',
    category: 'IoT & AIoT',
    title: 'LuminaGuard — Smart Bathroom Energy Automation & Carbon Monoxide (CO) Safety System',
    issuer: 'Embedded IoT & Safety Engineering',
    location: 'Semarang',
    period: '2025',
    summary:
      'Sistem IoT berbasis ESP32 yang menggabungkan sensor gerak PIR, sensor gas MQ-7, dan umpan balik PhotoTransistor untuk otomatisasi pencahayaan hemat energi sekaligus deteksi dini gas karbon monoksida (CO) dengan monitoring web real-time.',
    overview:
      'Mengatasi bahaya kebocoran gas CO tak berbau pada ruang tertutup serta pemborosan listrik lampu melalui logika counter PIR (timeout 15 detik), verifikasi nyala lampu via PhotoTransistor, aktivasi otomatis exhaust fan & alarm buzzer saat kadar CO > 300 ppm, desain PCB kustom di EasyEDA, dan dasbor web monitoring real-time.',
    execution: [
      'Mengintegrasikan sensor PIR (logika counter timeout 15 detik), MQ-7 CO sensor, dan PhotoTransistor pada ESP32.',
      'Merancang papan PCB kustom menggunakan EasyEDA serta sistem relay untuk lampu, exhaust fan, dan buzzer.',
      'Membangun HTTP/JSON API menuju Web Monitoring Dashboard real-time untuk pemantauan status dan kadar CO.',
    ],
    tools: [
      'ESP32',
      'MQ-7 CO Sensor',
      'PIR Sensor',
      'EasyEDA PCB',
      'Real-Time Web Dashboard',
      'IoT Safety',
    ],
    outcomes: [
      'Otomatisasi pencahayaan hemat energi dengan verifikasi fisik status lampu.',
      'Aktivasi otomatis exhaust fan & alarm buzzer saat kadar gas CO melebihi ambang 300 ppm.',
    ],
    photos: [
      { src: '/docs/luminaguard-1.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/luminaguard-2.jpg', caption: 'Dokumentasi 2' },
    ],
    flow: {
      input: 'PIR + MQ-7 Gas + PhotoTransistor',
      process: 'ESP32 Microcontroller + Custom EasyEDA PCB ⇄ HTTP/JSON API',
      output: 'Web Monitoring Dashboard + Relay (Lampu, Exhaust Fan, Buzzer)',
    },
  },
  {
    id: 'proj-pcb',
    slug: 'krsri-pcb',
    kind: 'project',
    category: 'Robotics & PCB',
    title: 'KRSRI Autonomous Rescue Robot Electrical & Custom PCB System (Airones FX)',
    issuer: 'Polines Robotic Evolution — Tim KRSRI',
    location: 'Semarang',
    period: '2023 – Present',
    summary:
      'Rekayasa subsistem kelistrikan dan perancangan papan sirkuit cetak (PCB) kustom untuk robot berkaki penyelamat SAR (Kontes Robot SAR Indonesia) tim Polines Robotic Evolution.',
    overview:
      'Pembuatan skematik rangkaian dan routing PCB yang memisahkan jalur distribusi daya arus tinggi aktuator servo dari jalur sinyal mikrokontroler/sensor guna menekan derau elektromagnetik serta meningkatkan keandalan robot saat pertandingan.',
    execution: [
      'Memetakan anggaran daya dan kebutuhan proteksi baterai LiPo untuk seluruh subsistem aktuator dan kontrol.',
      'Merancang skematik dan layout custom PCB dengan pemisahan fisik antara jalur daya arus tinggi servo dan bus sinyal sensor/MCU.',
      'Mengintegrasikan konektor modular dan melakukan pengujian sirkuit untuk kesiapan pertandingan KRSRI.',
    ],
    tools: ['PCB Design', 'Embedded Hardware', 'Power Management', 'KRSRI Robotics', 'Circuit Testing'],
    outcomes: [
      'Menekan derau elektromagnetik serta penurunan tegangan pada bus mikrokontroler dan sensor.',
      'Meningkatkan keandalan robot berkaki Airones FX saat sesi pertandingan KRSRI.',
    ],
    photos: [
      { src: '/docs/project-pcb-1.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/project-pcb-2.jpg', caption: 'Dokumentasi 2' },
    ],
    flow: {
      input: 'LiPo Battery & Protection',
      process: 'Custom Power Distribution PCB',
      output: 'Servo Actuators & Isolated Sensor/MCU Bus',
    },
  },
  {
    id: 'proj-lte-atoll',
    slug: 'lte-atoll',
    kind: 'project',
    category: 'RF & Telecom',
    title: 'LTE Cellular Network Coverage Planning & Blind Spot Optimization using Atoll',
    issuer: 'RF Network Planning & Simulation',
    location: 'Semarang',
    period: '2025',
    summary:
      'Perencanaan dan optimasi jaringan seluler 4G LTE menggunakan software Forsk Atoll dan Google Earth melalui penambahan 5 site BTS baru serta tuning parameter mechanical azimuth dan downtilt antena.',
    overview:
      'Pemodelan propagasi jaringan LTE menggunakan proyeksi WGS 84 / UTM zone 49S, model propagasi Cost-Hata, Automatic Frequency Planning (AFP), penempatan 5 site tambahan untuk mengatasi area blank spot, serta penyesuaian sudut mechanical azimuth dan downtilt antena hingga seluruh area target tercover sinyal RSRP secara optimal.',
    execution: [
      'Mengimpor data geospasial (Clutter, Elevation DEM, Vector Maps) pada proyeksi WGS 84 / UTM zone 49S di Forsk Atoll.',
      'Menjalankan simulasi propagasi Cost-Hata, Automatic Frequency Planning (AFP), dan alokasi neighbour cell.',
      'Menempatkan 5 site BTS baru serta melakukan tuning mechanical azimuth & downtilt dengan validasi cakupan RSRP di Google Earth.',
    ],
    tools: [
      'Forsk Atoll',
      '4G LTE RF Planning',
      'Cost-Hata Propagation',
      'RSRP Coverage',
      'Azimuth & Downtilt Tuning',
      'Google Earth GIS',
    ],
    outcomes: [
      'Menghilangkan area blank spot melalui penambahan 5 site baru yang teroptimasi.',
      'Seluruh area target tercover sinyal RSRP secara optimal dan tervalidasi di Google Earth.',
    ],
    photos: [
      { src: '/docs/atoll-1.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/atoll-2.jpg', caption: 'Dokumentasi 2' },
    ],
    flow: {
      input: 'Geo Data: Clutter, Elevation DEM, Vector Maps (WGS84 UTM 49S)',
      process: 'Atoll LTE Simulation (Cost-Hata, AFP) → 5 New Sites + Azimuth/Downtilt Tuning',
      output: 'Google Earth RSRP Coverage Validation',
    },
  },
];

export const awardItems: PortfolioItem[] = [
  {
    id: 'award-iiiex',
    slug: 'iiiex-gold-medal-2025',
    kind: 'award',
    category: 'International Invention Expo',
    title: 'Gold Medal — Indonesia International Invention Expo (IIIEX)',
    issuer: 'Indonesia International Invention Expo (IIIEX)',
    location: 'Indonesia',
    period: '2025',
    year: '2025',
    summary:
      'Meraih Medali Emas tingkat internasional dengan membawakan inovasi "Tofusi: Alat Pengayak Tahu Otomatis Menggunakan Timer", unggul khususnya pada aspek manajemen operasional dan strategi penjualan produk teknologi tepat guna bagi pelaku UMKM.',
    overview:
      'Meraih Medali Emas tingkat internasional dengan membawakan inovasi "Tofusi: Alat Pengayak Tahu Otomatis Menggunakan Timer", unggul khususnya pada aspek manajemen operasional dan strategi penjualan produk teknologi tepat guna bagi pelaku UMKM.',
    execution: [
      'Mempresentasikan purwarupa Tofusi dan memaparkan manajemen operasional produksi di hadapan juri internasional.',
      'Menonjolkan strategi penjualan dan dampak penerapan teknologi tepat guna bagi pelaku UMKM.',
    ],
    tools: ['Tofusi Prototype', 'Operations Management', 'Sales Strategy', 'International Pitching'],
    outcomes: ['Berhasil meraih Gold Medal pada ajang Indonesia International Invention Expo (IIIEX) 2025.'],
    photos: [
      { src: '/docs/iiiex-1.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/iiiex-2.jpg', caption: 'Dokumentasi 2' },
    ],
  },
  {
    id: 'award-pkm',
    slug: 'pkm-pi-kemendikbudristek-2024',
    kind: 'award',
    category: 'National Research Grant',
    title: 'Program Kreativitas Mahasiswa Bidang Penerapan IPTEK (PKM-PI) — Kemendikbudristek',
    issuer: 'Kemendikbudristek',
    location: 'Indonesia',
    period: '2024',
    year: '2024',
    summary:
      'Lolos pendanaan hibah nasional PKM bidang Penerapan IPTEK dengan mengimplementasikan mesin "Tofusi: Alat Pengayak Tahu Otomatis Menggunakan Timer" untuk meningkatkan kapasitas produksi dan efisiensi kerja mitra UMKM tahu.',
    overview:
      'Lolos pendanaan hibah nasional PKM bidang Penerapan IPTEK dengan mengimplementasikan mesin "Tofusi: Alat Pengayak Tahu Otomatis Menggunakan Timer" untuk meningkatkan kapasitas produksi dan efisiensi kerja mitra UMKM tahu.',
    execution: [
      'Merancang dan memfabrikasi mesin pengayak tahu otomatis berbasis kontrol timer presisi sesuai kebutuhan mitra UMKM.',
      'Melaksanakan uji penerapan langsung bersama mitra dan menyusun laporan ilmiah nasional.',
    ],
    tools: ['PKM-PI', 'Appropriate Technology', 'SME Implementation', 'Scientific Reporting'],
    outcomes: ['Meningkatkan kapasitas produksi dan efisiensi kerja mitra UMKM tahu serta lolos menuju PIMNAS ke-37.'],
    photos: [
      { src: '/docs/pkm-1.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/pkm-2.jpg', caption: 'Dokumentasi 2' },
    ],
  },
  {
    id: 'award-pimnas',
    slug: 'pimnas-37-finalist-2024',
    kind: 'award',
    category: 'National Scientific Week',
    title: 'Finalis Kompetisi Poster Digital — PIMNAS ke-37, UNAIR Surabaya',
    issuer: 'UNAIR Surabaya / Kemendikbudristek',
    location: 'Surabaya',
    period: '2024',
    year: '2024',
    summary:
      'Terpilih sebagai finalis tingkat nasional pada Pekan Ilmiah Mahasiswa Nasional (PIMNAS) ke-37 di Universitas Airlangga sebagai kelanjutan luaran dari program PKM-PI Tofusi.',
    overview:
      'Terpilih sebagai finalis tingkat nasional pada Pekan Ilmiah Mahasiswa Nasional (PIMNAS) ke-37 di Universitas Airlangga sebagai kelanjutan luaran dari program PKM-PI Tofusi, mempresentasikan visualisasi data teknis dan dampak penerapan IPTEK di hadapan dewan juri.',
    execution: [
      'Menyusun poster ilmiah visualisasi data teknis dan dampak penerapan IPTEK mesin Tofusi.',
      'Mempresentasikan capaian luaran program PKM-PI di hadapan dewan juri PIMNAS ke-37.',
    ],
    tools: ['Scientific Poster', 'Data Visualization', 'PKM-PI Output'],
    outcomes: ['Finalis Nasional Kompetisi Poster Digital PIMNAS ke-37 di UNAIR Surabaya.'],
    photos: [
      { src: '/docs/pimnas-1.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/pimnas-2.jpg', caption: 'Dokumentasi 2' },
    ],
  },
  {
    id: 'award-fim3',
    slug: 'fim-3-silver-medal-2025',
    kind: 'award',
    category: 'National Technology Essay',
    title: 'Silver Medal Bidang Teknologi — Essay Competition Forum Indonesia Muda (FIM 3), BEM Fakultas Psikologi Univ. Muhammadiyah Malang',
    issuer: 'BEM Fakultas Psikologi Univ. Muhammadiyah Malang',
    location: 'Malang',
    period: '2025',
    year: '2025',
    summary:
      'Meraih Medali Perak (Silver Medal) bidang teknologi dengan inovasi "SEMARKALCER" — konsep sistem kapal cerdas bagi nelayan kecil (< 5 GT) di pesisir Tambak Lorok Semarang.',
    overview:
      'Meraih Medali Perak (Silver Medal) bidang teknologi dengan inovasi "SEMARKALCER" — konsep sistem kapal cerdas bagi nelayan kecil (< 5 GT) di pesisir Tambak Lorok Semarang yang mengintegrasikan energi hibrida (panel surya 150 Wp & turbin angin Savonius, baterai LiFePO4, surplus daya 236 Wh/hari), mikrokontroler ESP32, coolbox aktif 2–4°C, sensor keselamatan MPU6050 & BMP280, GPS, serta komunikasi satelit Iridium untuk sinyal darurat SOS.',
    execution: [
      'Merancang arsitektur sistem energi hibrida surya 150 Wp + turbin angin Savonius dengan baterai LiFePO4 (surplus 236 Wh/hari).',
      'Mengintegrasikan ESP32, coolbox aktif 2–4°C, sensor MPU6050 & BMP280, GPS, dan komunikasi satelit Iridium SOS.',
    ],
    tools: ['ESP32', 'Hybrid Renewable Energy', 'Iridium Satellite SOS', 'MPU6050 & BMP280', 'GPS'],
    outcomes: ['Berhasil meraih Silver Medal Bidang Teknologi pada ajang FIM 3 UMM tahun 2025.'],
    photos: [
      { src: '/docs/fim3-1.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/fim3-2.jpg', caption: 'Dokumentasi 2' },
    ],
  },
  {
    id: 'award-neira3',
    slug: 'neira3-bronze-medal-2026',
    kind: 'award',
    category: 'National Business Plan',
    title: 'Bronze Medal — Kompetisi Business Plan NEIRA3, HIMA Kehutanan UGM',
    issuer: 'HIMA Kehutanan UGM',
    location: 'Yogyakarta',
    period: '2026',
    year: '2026',
    summary:
      'Meraih Juara 3 (Bronze Medal) pada kompetisi perencanaan bisnis tingkat nasional di Universitas Gadjah Mada dengan membawakan produk "OOCA: Boneka Interaktif AIoT untuk Perkembangan Stimulus Bicara Anak".',
    overview:
      'Meraih Juara 3 (Bronze Medal) pada kompetisi perencanaan bisnis tingkat nasional di Universitas Gadjah Mada dengan membawakan produk "OOCA: Boneka Interaktif AIoT untuk Perkembangan Stimulus Bicara Anak".',
    execution: [
      'Mengembangkan konsep produk boneka interaktif AIoT OOCA dan proposisi nilai edukatifnya.',
      'Mempresentasikan model bisnis, proyeksi pasar, dan kelayakan implementasi di hadapan juri UGM.',
    ],
    tools: ['OOCA AIoT', 'Business Plan', 'Market Strategy', 'Pitching'],
    outcomes: ['Meraih Juara 3 (Bronze Medal) pada Kompetisi Business Plan NEIRA3 UGM 2026.'],
    photos: [
      { src: '/docs/neira-1.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/neira-2.jpg', caption: 'Dokumentasi 2' },
    ],
  },
  {
    id: 'award-nec',
    slug: 'nec-unnes-finalist',
    kind: 'award',
    category: 'National Essay Competition',
    title: 'Finalis — National Essay Competition (NEC), UKM USC UNNES',
    issuer: 'UKM USC Universitas Negeri Semarang',
    location: 'Semarang',
    period: '2024',
    year: '2024',
    summary:
      'Terpilih sebagai finalis pada ajang National Essay Competition yang diselenggarakan oleh UKM USC Universitas Negeri Semarang dengan karya pemanfaatan AI dalam pendidikan.',
    overview:
      'Terpilih sebagai finalis pada ajang National Essay Competition yang diselenggarakan oleh UKM USC Universitas Negeri Semarang dengan membawakan karya berjudul "Pemanfaatan AI dalam Kelas: Peran AI pada Aspek Kognitif sehingga Guru Berfokus dalam Pembentukan Karakter Siswa untuk Menunjang Indonesia Emas 2045".',
    execution: [
      'Menyusun esai ilmiah mengenai pembagian peran AI pada aspek kognitif dan fokus guru pada pembentukan karakter.',
      'Mempresentasikan gagasan pada tahap final di Universitas Negeri Semarang.',
    ],
    tools: ['Scientific Writing', 'AI in Education', 'Public Speaking'],
    outcomes: ['Terpilih sebagai Finalis National Essay Competition (NEC) UKM USC UNNES.'],
    photos: [
      { src: '/docs/nec-1.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/nec-2.jpg', caption: 'Dokumentasi 2' },
    ],
  },
  {
    id: 'award-pmw-2024',
    slug: 'hibah-pmw-polines-2024-d3kat',
    kind: 'award',
    category: 'Entrepreneurship Grant • 2024',
    title: 'Penerima Hibah Program Mahasiswa Wirausaha (PMW) POLINES — D3KAT',
    issuer: 'Politeknik Negeri Semarang (POLINES)',
    location: 'Semarang',
    period: '2024 – Present',
    year: '2024',
    summary:
      'Lolos pendanaan inkubasi wirausaha Politeknik Negeri Semarang tahun 2024 untuk pengembangan unit bisnis fabrikasi digital dan purwarupa kreatif D3KAT (Desain, 3D Printing, dan Cutting Akrilik Terbaik).',
    overview:
      'Lolos pendanaan inkubasi wirausaha Politeknik Negeri Semarang tahun 2024 untuk pengembangan unit bisnis fabrikasi digital dan purwarupa kreatif D3KAT (Desain, 3D Printing, dan Cutting Akrilik Terbaik).',
    execution: [
      'Mengelola dana hibah untuk pengadaan mesin 3D printing dan pemotongan akrilik serta kalibrasi operasional.',
      'Mengeksekusi desain CAD dan fabrikasi purwarupa fisik bagi mahasiswa teknik dan umum.',
    ],
    tools: ['Digital Fabrication', '3D Printing', 'Acrylic Laser Cutting', 'CAD Prototyping', 'Production Management'],
    outcomes: ['Usaha D3KAT terus berjalan aktif (2024 – Present) mendukung kebutuhan purwarupa riset dan kompetisi.'],
    photos: [
      { src: '/docs/pmw-d3kat-1.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/pmw-d3kat-2.jpg', caption: 'Dokumentasi 2' },
    ],
  },
  {
    id: 'award-pmw-2025',
    slug: 'hibah-pmw-polines-2025-labubu',
    kind: 'award',
    category: 'Entrepreneurship Grant • 2025',
    title: 'Penerima Hibah Program Mahasiswa Wirausaha (PMW) POLINES — Labubu (Latte Ubi Ungu Buat Kamu)',
    issuer: 'Politeknik Negeri Semarang (POLINES)',
    location: 'Semarang',
    period: '2025 – Awal 2026',
    year: '2025',
    summary:
      'Lolos pendanaan inkubasi wirausaha Politeknik Negeri Semarang tahun 2025 untuk bisnis minuman olahan lokal Labubu (Latte Ubi Ungu Buat Kamu), berhasil mencatatkan penjualan lebih dari 1.000 cup dalam satu bulan.',
    overview:
      'Lolos pendanaan inkubasi wirausaha Politeknik Negeri Semarang tahun 2025 untuk bisnis minuman olahan lokal Labubu (Latte Ubi Ungu Buat Kamu), berhasil mencatatkan penjualan lebih dari 1.000 cup dalam satu bulan sekaligus mengasah kemampuan manajemen tim, operasional, dan rantai pasok.',
    execution: [
      'Memimpin perencanaan bisnis, manajemen rantai pasok bahan baku, dan standardisasi resep produk.',
      'Menjalankan strategi pemasaran digital dan penjualan langsung serta pengelolaan arus kas tim.',
    ],
    tools: ['Business & Operations Management', 'Supply Chain & Inventory', 'Financial Tracking', 'Team Leadership', 'Sales Execution'],
    outcomes: ['Mencatatkan penjualan lebih dari 1.000 cup dalam satu bulan pada masa puncak operasional.'],
    photos: [
      { src: '/docs/pmw-labubu-1.jpg', caption: 'Dokumentasi 1' },
      { src: '/docs/pmw-labubu-2.jpg', caption: 'Dokumentasi 2' },
    ],
  },
];

export const certificationItems: PortfolioItem[] = [
  {
    id: 'cert-bnsp',
    slug: 'bnsp-rf-engineer',
    kind: 'certification',
    category: 'National Competency Certification',
    title: 'Radio Frequency (RF) Engineer — Badan Nasional Sertifikasi Profesi (BNSP)',
    issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    period: 'Sertifikat Kompetensi Aktif',
    year: 'BNSP',
    summary:
      'Sertifikasi kompetensi profesi resmi negara pada skema Radio Frequency (RF) Engineer, mencakup pengukuran parameter RF, analisis spektrum sinyal, dan pengujian sistem komunikasi nirkabel.',
    overview:
      'Sertifikasi kompetensi profesi resmi negara pada skema Radio Frequency (RF) Engineer, mencakup pengukuran parameter RF, analisis spektrum sinyal, dan pengujian sistem komunikasi nirkabel.',
    execution: [
      'Menjalani asesmen pengukuran parameter RF dan analisis spektrum sinyal.',
      'Membuktikan kecakapan pengujian sistem komunikasi nirkabel sesuai standar profesi nasional.',
    ],
    tools: ['RF Parameter Measurement', 'Spectrum Analysis', 'Wireless System Testing'],
    outcomes: ['Tersertifikasi resmi negara sebagai Radio Frequency (RF) Engineer oleh BNSP.'],
    photos: [
      { src: '/docs/bnsp-1.jpg', caption: 'Dokumentasi 1' },
    ],
  },
  {
    id: 'cert-ccna-1',
    slug: 'ccna-introduction-to-networks',
    kind: 'certification',
    category: 'Cisco Networking Academy',
    title: 'CCNA: Introduction to Networks — Cisco Networking Academy',
    issuer: 'Cisco Networking Academy',
    period: 'Sertifikat Kompetensi Aktif',
    year: 'CCNA 1',
    summary:
      'Sertifikasi kompetensi dasar arsitektur jaringan komputer, protokol TCP/IP, pengalamatan IPv4/IPv6, konfigurasi dasar switch dan router Cisco, serta lapisan fisik hingga aplikasi jaringan.',
    overview:
      'Sertifikasi kompetensi dasar arsitektur jaringan komputer, protokol TCP/IP, pengalamatan IPv4/IPv6, konfigurasi dasar switch dan router Cisco, serta lapisan fisik hingga aplikasi jaringan.',
    execution: [
      'Menguasai arsitektur jaringan TCP/IP, subnetting IPv4/IPv6, dan lapisan fisik hingga aplikasi.',
      'Melakukan konfigurasi dasar switch dan router Cisco untuk konektivitas jaringan.',
    ],
    tools: ['TCP/IP', 'IPv4/IPv6 Subnetting', 'Cisco IOS Basics', 'Network Architecture'],
    outcomes: ['Meraih kredensial resmi CCNA: Introduction to Networks dari Cisco Networking Academy.'],
    photos: [
      { src: '/docs/ccna1-1.jpg', caption: 'Dokumentasi 1' },
    ],
  },
  {
    id: 'cert-ccna-2',
    slug: 'ccna-switching-routing-wireless',
    kind: 'certification',
    category: 'Cisco Networking Academy',
    title: 'CCNA: Switching, Routing, and Wireless Essentials — Cisco Networking Academy',
    issuer: 'Cisco Networking Academy',
    period: 'Sertifikat Kompetensi Aktif',
    year: 'CCNA 2',
    summary:
      'Sertifikasi kompetensi konfigurasi VLAN, Inter-VLAN Routing, Spanning Tree Protocol (STP), keamanan jaringan layer 2, routing statis/dinamis, serta implementasi jaringan nirkabel (WLAN).',
    overview:
      'Sertifikasi kompetensi konfigurasi VLAN, Inter-VLAN Routing, Spanning Tree Protocol (STP), keamanan jaringan layer 2, routing statis/dinamis, serta implementasi jaringan nirkabel (WLAN).',
    execution: [
      'Mengonfigurasi VLAN, Inter-VLAN Routing, Spanning Tree Protocol (STP), dan keamanan Layer 2.',
      'Mengimplementasikan routing statis/dinamis serta konfigurasi jaringan nirkabel (WLAN).',
    ],
    tools: ['VLAN & Inter-VLAN', 'STP', 'Layer 2 Security', 'Static/Dynamic Routing', 'WLAN'],
    outcomes: ['Meraih kredensial resmi CCNA: Switching, Routing, and Wireless Essentials.'],
    photos: [
      { src: '/docs/ccna2-1.jpg', caption: 'Dokumentasi 1' },
    ],
  },
  {
    id: 'cert-ccna-3',
    slug: 'ccna-enterprise-networking-security-automation',
    kind: 'certification',
    category: 'Cisco Networking Academy',
    title: 'CCNA: Enterprise Networking, Security, and Automation — Cisco Networking Academy',
    issuer: 'Cisco Networking Academy',
    period: 'Sertifikat Kompetensi Aktif',
    year: 'CCNA 3',
    summary:
      'Sertifikasi kompetensi jaringan skala enterprise mencakup routing dinamis OSPF multi-area, Access Control Lists (ACL), NAT, konsep WAN/VPN, QoS, virtualisasi jaringan, serta dasar otomasi jaringan menggunakan API.',
    overview:
      'Sertifikasi kompetensi jaringan skala enterprise mencakup routing dinamis OSPF multi-area, Access Control Lists (ACL), NAT, konsep WAN/VPN, QoS, virtualisasi jaringan, serta dasar otomasi jaringan menggunakan API.',
    execution: [
      'Mengonfigurasi OSPF multi-area, Access Control Lists (ACL), NAT, serta konsep WAN/VPN dan QoS.',
      'Memahami virtualisasi jaringan dan dasar otomasi jaringan berbasis API.',
    ],
    tools: ['OSPF Multi-Area', 'ACL & NAT', 'WAN/VPN & QoS', 'Network Automation API'],
    outcomes: ['Meraih kredensial resmi CCNA: Enterprise Networking, Security, and Automation.'],
    photos: [
      { src: '/docs/ccna3-1.jpg', caption: 'Dokumentasi 1' },
    ],
  },
  {
    id: 'cert-haki',
    slug: 'haki-tofusi-djki',
    kind: 'certification',
    category: 'Intellectual Property (HAKI)',
    title: 'HAKI (Hak Cipta) — "Tofusi: Alat Pengayak Tahu Otomatis Menggunakan Timer" (DJKI)',
    issuer: 'Direktorat Jenderal Kekayaan Intelektual (DJKI)',
    period: '2024',
    year: 'DJKI',
    summary:
      'Surat Pencatatan Ciptaan resmi dari Direktorat Jenderal Kekayaan Intelektual (DJKI) atas karya inovasi teknologi tepat guna alat pengayak sari kedelai otomatis berbasis timer.',
    overview:
      'Surat Pencatatan Ciptaan resmi dari Direktorat Jenderal Kekayaan Intelektual (DJKI) atas karya inovasi teknologi tepat guna alat pengayak sari kedelai otomatis berbasis timer.',
    execution: [
      'Menyusun dokumen spesifikasi teknis dan klaim orisinalitas karya Tofusi.',
      'Menyelesaikan proses pencatatan resmi Hak Cipta di DJKI.',
    ],
    tools: ['Intellectual Property', 'Technical Documentation', 'Tofusi Automation System'],
    outcomes: ['Karya Tofusi resmi tercatat dan dilindungi Hak Cipta oleh DJKI.'],
    photos: [
      { src: '/docs/haki-1.jpg', caption: 'Dokumentasi 1' },
    ],
  },
];

export const allPortfolioItems: PortfolioItem[] = [
  ...workItems,
  ...organizationItems,
  ...projectItems,
  ...awardItems,
  ...certificationItems,
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'rf-instrumentation',
    name: 'RF & Instrumentation',
    items: [
      { name: 'Radio Frequency Systems', short: 'RF Systems', icon: 'Radio' },
      { name: 'Spectrum & Signal Analysis', short: 'Spectrum', icon: 'Activity' },
      { name: 'Oscilloscope Debugging', short: 'Oscilloscope', icon: 'AudioWaveform' },
      { name: 'Test & Measurement Verification', short: 'T&M Verify', icon: 'Gauge' },
      { name: 'SCPI Remote Automation', short: 'SCPI', icon: 'Terminal' },
      { name: 'Forsk Atoll RF Planning', short: 'Forsk Atoll', icon: 'Globe' },
      { name: 'Digital Signal Processing (DSP)', short: 'DSP', icon: 'Waves' },
    ],
  },
  {
    id: 'computer-networking',
    name: 'Computer Networking',
    items: [
      { name: 'Cisco Routing & Switching (CCNA 1–3)', short: 'CCNA 1–3', icon: 'Network' },
      { name: 'MikroTik RouterOS & Bandwidth Queues', short: 'MikroTik', icon: 'Server' },
      { name: 'Ruijie Reyee Cloud Management', short: 'Ruijie Cloud', icon: 'ShieldCheck' },
      { name: 'Enterprise Wi-Fi & Subnetting', short: 'Wi-Fi/Subnet', icon: 'Radio' },
      { name: 'TCP/IP & OSPF', short: 'TCP/IP OSPF', icon: 'GitBranch' },
    ],
  },
  {
    id: 'embedded-aiot',
    name: 'Embedded & AIoT',
    items: [
      { name: 'Python (Automation & Scripting)', short: 'Python', icon: 'Code2' },
      { name: 'ESP32 / ESP32-S3', short: 'ESP32-S3', icon: 'Cpu' },
      { name: 'Edge Impulse FOMO (TinyML)', short: 'Edge FOMO', icon: 'BrainCircuit' },
      { name: 'MQTT & HTTP API', short: 'MQTT/HTTP', icon: 'Globe' },
      { name: 'Arduino', short: 'Arduino', icon: 'CircuitBoard' },
      { name: 'Raspberry Pi', short: 'Raspberry Pi', icon: 'HardDrive' },
      { name: 'NVIDIA Jetson Nano', short: 'Jetson Nano', icon: 'BrainCircuit' },
      { name: 'EasyEDA PCB Design', short: 'EasyEDA PCB', icon: 'Layers' },
    ],
  },
  {
    id: 'fabrication-cad',
    name: 'Fabrication & CAD',
    items: [
      { name: '3D Printing & Machine Calibration', short: '3D Print', icon: 'Box' },
      { name: 'Acrylic Laser Cutting', short: 'Laser Cut', icon: 'Scissors' },
      { name: 'Technical Drawing / CAD', short: 'CAD', icon: 'Ruler' },
      { name: 'Google Earth GIS Mapping', short: 'GIS Mapping', icon: 'Globe' },
    ],
  },
  {
    id: 'soft-skills',
    name: 'Soft Skills',
    items: [
      { name: 'Technical Project Management', short: 'Project Mgmt', icon: 'Layers' },
      { name: 'Cross-Functional Team Leadership', short: 'Leadership', icon: 'ShieldCheck' },
      { name: 'Public Speaking & Scientific Pitching', short: 'Pitching', icon: 'MessageSquare' },
      { name: 'Analytical Problem Solving', short: 'Problem Solving', icon: 'Lightbulb' },
      { name: 'Business & Operations Management', short: 'Operations', icon: 'Sliders' },
      { name: 'Stakeholder & External Communication', short: 'Comm.', icon: 'Globe' },
    ],
  },
];

export const expertiseCells: ExpertiseCell[] = [
  {
    num: '01',
    title: 'RF Engineering',
    description:
      'Tersertifikasi BNSP RF Engineer dengan pemahaman sistem frekuensi radio, simulasi Atoll 4G LTE, dan verifikasi parameter RF.',
    icon: 'Radio',
  },
  {
    num: '02',
    title: 'Test & Measurement',
    description:
      'Berpengalaman di Rohde & Schwarz Indonesia menguji serta memverifikasi Spectrum Analyzer, Oscilloscope, dan Signal Generator.',
    icon: 'Gauge',
  },
  {
    num: '03',
    title: 'Test Automation (Python/SCPI)',
    description:
      'Mengembangkan skrip Python modular berbasis protokol SCPI melalui LAN/TCP-IP untuk kendali instrumen dan pencatatan data otomatis.',
    icon: 'Terminal',
  },
  {
    num: '04',
    title: 'Computer Networking',
    description:
      'Pemegang 3 sertifikat Cisco CCNA serta administrator jaringan PPNH berbasis MikroTik RouterOS dan Ruijie Reyee Cloud.',
    icon: 'Network',
  },
  {
    num: '05',
    title: 'Fiber Optic Communication',
    description:
      'Memahami prinsip transmisi, arsitektur tautan, serta karakteristik kanal pada mata kuliah Komunikasi Serat Optik D4 Polines.',
    icon: 'Cable',
  },
  {
    num: '06',
    title: 'Embedded Systems & AIoT',
    description:
      'Mengembangkan sistem ESP32-S3 Edge Impulse FOMO, sensor CO & PIR, Raspberry Pi, serta NVIDIA Jetson Nano berbasis MQTT.',
    icon: 'Cpu',
  },
  {
    num: '07',
    title: 'PCB & Robotics',
    description:
      'Merancang skematik dan layout custom PCB di EasyEDA dengan isolasi daya untuk robot berkaki SAR KRSRI Airones FX.',
    icon: 'CircuitBoard',
  },
  {
    num: '08',
    title: 'Digital Fabrication',
    description:
      'Memimpin D3KAT dalam pemodelan CAD 2D/3D, kalibrasi 3D printer, dan pemotongan akrilik presisi untuk rapid prototyping purwarupa.',
    icon: 'Box',
  },
];

export const marqueeRowOne = [
  'RF TEST & MEASUREMENT',
  'PYTHON + SCPI AUTOMATION',
  'CISCO CCNA 1–3 & MIKROTIK',
  'BNSP RF ENGINEER',
  'AIoT EDGE FOMO',
  'CUSTOM PCB ROBOTICS',
];

export const marqueeRowTwo = [
  'ROHDE & SCHWARZ INTERN',
  'PPNH IT & MEDIA LEAD',
  'THERMAVISIONA & LUMINA GUARD',
  'IIIEX GOLD & FIM 3 SILVER',
  'HAKI CERTIFIED TOFUSI',
  'FORSK ATOLL LTE PLANNING',
];
