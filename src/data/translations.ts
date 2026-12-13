import {
  allPortfolioItems,
  awardItems,
  certificationItems,
  educationItems,
  expertiseCells,
  organizationItems,
  profileData,
  projectItems,
  workItems,
} from '@/data/portfolioData';
import type { SiteLang } from '@/components/LanguageContext';
import type {
  EducationItem,
  ExpertiseCell,
  PortfolioItem,
  ProfileData,
} from '@/types/portfolio';

export interface UiStrings {
  nav: {
    about: string;
    projects: string;
    experience: string;
    awards: string;
    skills: string;
    contact: string;
    letsTalk: string;
    railLabels: Record<string, string>;
  };
  hero: {
    badge: string;
    role: string;
    contactBtn: string;
    portfolioBtn: string;
    terminalBtn: string;
    kpiGpa: string;
    kpiIntern: string;
    kpiInternVal: string;
    kpiAwards: string;
    floatFocusLabel: string;
    floatFocusVal: string;
    floatAutoLabel: string;
    floatAutoVal: string;
    floatCredLabel: string;
    floatCredVal: string;
    archStatus: string;
  };
  about: {
    label: string;
    titlePart1: string;
    titlePart2: string;
    statusTitle: string;
    statusValue: string;
    locationTitle: string;
    domainsTitle: string;
    rfLabel: string;
    netLabel: string;
    iotLabel: string;
  };
  projects: {
    label: string;
    titlePart1: string;
    titlePart2: string;
    introDesc: string;
    scrollHint: string;
    clickHint: string;
    allFilter: string;
    caseStudies: string;
    itemsSuffix: string;
  };
  experience: {
    label: string;
    title: string;
    desc: string;
    statExp: string;
    statOrg: string;
    statSince: string;
    statVenture: string;
    tabWork: string;
    tabOrg: string;
    tabEdu: string;
    detailsBtn: string;
    coursesTitle: string;
    activeBadge: string;
  };
  awards: {
    label: string;
    titleTop: string;
    titleBottom: string;
    desc: string;
    statHonors: string;
    statCerts: string;
    honorsHeader: string;
    certsHeader: string;
    detailsBtn: string;
  };
  skills: {
    label: string;
    titlePart1: string;
    titlePart2: string;
    desc: string;
    capSuffix: string;
  };
  expertise: {
    label: string;
    titlePart1: string;
    titlePart2: string;
    desc: string;
  };
  contact: {
    label: string;
    titlePart1: string;
    titlePart2: string;
    desc: string;
    copyPrompt: string;
    copiedLabel: string;
    copyBtn: string;
    sitemapSections: string;
    sitemapCases: string;
    openTerminal: string;
    formTag: string;
    formHeading: string;
    formResponse: string;
    nameLabel: string;
    namePh: string;
    emailLabel: string;
    subjectLabel: string;
    subjectPh: string;
    messageLabel: string;
    messagePh: string;
    submitIdle: string;
    submitSending: string;
    errName: string;
    errEmail: string;
    errSubject: string;
    errMessage: string;
    errFix: string;
  };
  modal: {
    galleryTitle: string;
    overviewTitle: string;
    flowTitle: string;
    execTitle: string;
    toolsTitle: string;
    outcomesTitle: string;
    prevLabel: string;
    nextLabel: string;
  };
}

const ID_STRINGS: UiStrings = {
  nav: {
    about: 'About',
    projects: 'Projects',
    experience: 'Experience',
    awards: 'Awards & Certs',
    skills: 'Skills',
    contact: 'Contact',
    letsTalk: "Let's Talk",
    railLabels: {
      hero: 'Beranda',
      about: 'Tentang',
      projects: 'Proyek',
      experience: 'Pengalaman',
      awards: 'Sertifikasi',
      skills: 'Keahlian',
      expertise: 'Kepakaran',
      contact: 'Kontak',
    },
  },
  hero: {
    badge: 'OPEN TO WORK & COLLABORATION',
    role: 'Telecommunications, RF, Network & AIoT Engineer',
    contactBtn: 'Hubungi saya',
    portfolioBtn: 'Lihat portfolio',
    terminalBtn: 'Terminal AI',
    kpiGpa: 'IPK D4 Polines',
    kpiIntern: 'Intern R&S',
    kpiInternVal: '6 Bln',
    kpiAwards: 'Honors & Certs',
    floatFocusLabel: 'Fokus',
    floatFocusVal: 'RF & Signal Eng.',
    floatAutoLabel: 'Otomasi',
    floatAutoVal: 'Python & SCPI',
    floatCredLabel: 'Kredensial',
    floatCredVal: 'BNSP RF & CCNA',
    archStatus: 'RF · LINK ACTIVE',
  },
  about: {
    label: '01. About',
    titlePart1: 'RF & Network',
    titlePart2: 'Engineer.',
    statusTitle: 'Status',
    statusValue: 'Open to Work',
    locationTitle: 'Lokasi',
    domainsTitle: 'Kompetensi Utama',
    rfLabel: 'Uji & Sinyal',
    netLabel: 'Cisco CCNA',
    iotLabel: 'Edge & PCB',
  },
  projects: {
    label: '02. Past_Explorations',
    titlePart1: 'Past',
    titlePart2: 'Explorations.',
    introDesc:
      'Rekayasa otomasi instrumen RF, distribusi daya PCB robot SAR, mesin kendali timer bersertifikat HAKI, hingga sistem AIoT edge computing.',
    scrollHint: 'SCROLL UNTUK MENJELAJAHI →',
    clickHint: 'KLIK KARTU UNTUK STUDI KASUS →',
    allFilter: 'Semua',
    caseStudies: 'STUDI KASUS',
    itemsSuffix: 'PROYEK',
  },
  experience: {
    label: '03. Experience_&_Edu',
    title: 'Experience',
    desc: 'Rekam jejak magang industri instrumentasi RF, kepemimpinan usaha manufaktur digital, riset robotika KRSRI, dan pendidikan teknik.',
    statExp: '4 Pengalaman',
    statOrg: '2 Organisasi',
    statSince: 'Sejak 2022',
    statVenture: '1 Usaha Aktif',
    tabWork: 'Kerja & Magang',
    tabOrg: 'Organisasi & Robotika',
    tabEdu: 'Pendidikan',
    detailsBtn: 'Detail & Dokumentasi',
    coursesTitle: 'Mata Kuliah & Materi Utama',
    activeBadge: 'Aktif',
  },
  awards: {
    label: '04. Awards_&_Certs',
    titleTop: 'Awards &',
    titleBottom: 'Certifications.',
    desc: 'Pengakuan kompetensi profesi nasional & internasional, hibah riset/wirausaha, medali kompetisi, serta Hak Cipta resmi DJKI.',
    statHonors: 'Prestasi & Hibah',
    statCerts: 'Sertifikasi & HAKI',
    honorsHeader: 'Prestasi & Hibah (08)',
    certsHeader: 'Sertifikasi & HAKI (05)',
    detailsBtn: 'Detail & Dokumentasi',
  },
  skills: {
    label: '05. Tech_Stack',
    titlePart1: 'Skills &',
    titlePart2: 'Stack.',
    desc: 'Arahkan kursor atau gunakan tombol Tab untuk melihat nama lengkap setiap keahlian teknis di bidang RF, jaringan, sistem tertanam, dan fabrikasi digital.',
    capSuffix: 'KOMPETENSI',
  },
  expertise: {
    label: '06. Core_Expertise',
    titlePart1: 'Domain',
    titlePart2: 'Expertise.',
    desc: 'Delapan fokus rekayasa telekomunikasi, pengujian instrumen RF, jaringan enterprise, dan perangkat keras AIoT.',
  },
  contact: {
    label: '07. Contact',
    titlePart1: "Let's",
    titlePart2: 'Connect.',
    desc: 'Terbuka untuk peluang rekayasa Telekomunikasi, RF Test & Measurement, Network Operations, otomasi Python/SCPI, maupun kolaborasi proyek AIoT dan sistem tertanam.',
    copyPrompt: 'Salin alamat email',
    copiedLabel: 'Tersalin!',
    copyBtn: 'Salin',
    sitemapSections: 'Peta Bagian',
    sitemapCases: 'Studi Kasus & Alat',
    openTerminal: 'Buka Terminal AI (Ctrl+K)',
    formTag: 'Pesan Langsung',
    formHeading: 'Kirim Pesan Langsung',
    formResponse: 'Respon 24 jam',
    nameLabel: 'Nama *',
    namePh: 'Nama Anda',
    emailLabel: 'Email *',
    subjectLabel: 'Subjek *',
    subjectPh: 'Topik kolaborasi, rekrutmen, atau proyek',
    messageLabel: 'Pesan *',
    messagePh: 'Tuliskan detail kebutuhan atau pertanyaan Anda...',
    submitIdle: 'Kirim Pesan',
    submitSending: 'Mengirim Pesan...',
    errName: 'Isi nama lengkap minimal 2 karakter.',
    errEmail: 'Format email belum valid. Gunakan contoh nama@perusahaan.com.',
    errSubject: 'Tuliskan subjek singkat minimal 3 karakter.',
    errMessage: 'Tuliskan pesan minimal 10 karakter agar konteks jelas.',
    errFix: 'Mohon perbaiki kolom yang ditandai di bawah.',
  },
  modal: {
    galleryTitle: 'Dokumentasi & Bukti Visual',
    overviewTitle: 'Ringkasan',
    flowTitle: 'Arsitektur Sinyal & Sistem (Input → Proses → Output)',
    execTitle: 'Peran & Eksekusi Teknis',
    toolsTitle: 'Tools & Teknologi',
    outcomesTitle: 'Hasil & Dampak',
    prevLabel: 'Sebelumnya',
    nextLabel: 'Berikutnya',
  },
};

const EN_STRINGS: UiStrings = {
  nav: {
    about: 'About',
    projects: 'Projects',
    experience: 'Experience',
    awards: 'Awards & Certs',
    skills: 'Skills',
    contact: 'Contact',
    letsTalk: "Let's Talk",
    railLabels: {
      hero: 'Home',
      about: 'About',
      projects: 'Projects',
      experience: 'Experience',
      awards: 'Certs & Awards',
      skills: 'Tech Stack',
      expertise: 'Expertise',
      contact: 'Contact',
    },
  },
  hero: {
    badge: 'OPEN TO WORK & COLLABORATION',
    role: 'Telecommunications, RF, Network & AIoT Engineer',
    contactBtn: 'Contact me',
    portfolioBtn: 'View portfolio',
    terminalBtn: 'AI Terminal',
    kpiGpa: 'GPA D4 Polines',
    kpiIntern: 'R&S Intern',
    kpiInternVal: '6 Mos',
    kpiAwards: 'Honors & Certs',
    floatFocusLabel: 'Focus',
    floatFocusVal: 'RF & Signal Eng.',
    floatAutoLabel: 'Automation',
    floatAutoVal: 'Python & SCPI',
    floatCredLabel: 'Credentials',
    floatCredVal: 'BNSP RF & CCNA',
    archStatus: 'RF · LINK ACTIVE',
  },
  about: {
    label: '01. About',
    titlePart1: 'RF & Network',
    titlePart2: 'Engineer.',
    statusTitle: 'Status',
    statusValue: 'Open to Work',
    locationTitle: 'Location',
    domainsTitle: 'Core Technical Domains',
    rfLabel: 'Test & Signals',
    netLabel: 'Cisco CCNA',
    iotLabel: 'Edge & PCB',
  },
  projects: {
    label: '02. Past_Explorations',
    titlePart1: 'Past',
    titlePart2: 'Explorations.',
    introDesc:
      'Modular RF test instrument automation, custom SAR robot power distribution PCBs, HAKI-certified timer automation, and AIoT edge systems.',
    scrollHint: 'SCROLL TO EXPLORE →',
    clickHint: 'CLICK CARD FOR CASE STUDY →',
    allFilter: 'All',
    caseStudies: 'CASE STUDIES',
    itemsSuffix: 'ITEMS',
  },
  experience: {
    label: '03. Experience_&_Edu',
    title: 'Experience',
    desc: 'Track record spanning RF instrumentation industry internship, digital fabrication entrepreneurship, KRSRI robotics research, and engineering education.',
    statExp: '4 Experiences',
    statOrg: '2 Organizations',
    statSince: 'Since 2022',
    statVenture: '1 Active Venture',
    tabWork: 'Work & Internship',
    tabOrg: 'Organization & Robotics',
    tabEdu: 'Education',
    detailsBtn: 'Details & Docs',
    coursesTitle: 'Key Courses & Subjects',
    activeBadge: 'Active',
  },
  awards: {
    label: '04. Awards_&_Certs',
    titleTop: 'Awards &',
    titleBottom: 'Certifications.',
    desc: 'National and international competency credentials, research & entrepreneurship grants, competition medals, and official DJKI Copyright (HAKI).',
    statHonors: 'Honors & Grants',
    statCerts: 'Certs & HAKI',
    honorsHeader: 'Honors & Grants (08)',
    certsHeader: 'Certifications & HAKI (05)',
    detailsBtn: 'Details & Docs',
  },
  skills: {
    label: '05. Tech_Stack',
    titlePart1: 'Skills &',
    titlePart2: 'Stack.',
    desc: 'Hover or press Tab on any tile to inspect the full technical capability across RF, networking, embedded AIoT, and digital fabrication.',
    capSuffix: 'CAPABILITIES',
  },
  expertise: {
    label: '06. Core_Expertise',
    titlePart1: 'Domain',
    titlePart2: 'Expertise.',
    desc: 'Eight engineering focus areas uniting RF test & measurement, enterprise networking, and embedded AIoT hardware.',
  },
  contact: {
    label: '07. Contact',
    titlePart1: "Let's",
    titlePart2: 'Connect.',
    desc: 'Open to roles in Telecommunications, RF Test & Measurement, Network Operations, Python/SCPI automation, and embedded AIoT collaborations.',
    copyPrompt: 'Copy email address',
    copiedLabel: 'Copied!',
    copyBtn: 'Copy',
    sitemapSections: 'Sections Sitemap',
    sitemapCases: 'Case Studies & Tools',
    openTerminal: 'Open AI Terminal (Ctrl+K)',
    formTag: 'Direct Message',
    formHeading: 'Send a Direct Message',
    formResponse: '24h response',
    nameLabel: 'Name *',
    namePh: 'Your name',
    emailLabel: 'Email *',
    subjectLabel: 'Subject *',
    subjectPh: 'Collaboration, hiring, or engineering inquiry',
    messageLabel: 'Message *',
    messagePh: 'Write your message or technical inquiry...',
    submitIdle: 'Send Message',
    submitSending: 'Sending...',
    errName: 'Please enter your name (at least 2 characters).',
    errEmail: 'Invalid email format (e.g., name@company.com).',
    errSubject: 'Please enter a short subject (at least 3 characters).',
    errMessage: 'Please write a message of at least 10 characters.',
    errFix: 'Please fix the highlighted fields below.',
  },
  modal: {
    galleryTitle: 'Visual Documentation',
    overviewTitle: 'Overview',
    flowTitle: 'Signal & System Architecture (Input → Process → Output)',
    execTitle: 'Role & Technical Execution',
    toolsTitle: 'Tools & Stack',
    outcomesTitle: 'Outcomes & Impact',
    prevLabel: 'Previous',
    nextLabel: 'Next',
  },
};

const EN_PROFILE_OVERRIDES: Partial<ProfileData> = {
  subHeadline:
    'Applied Bachelor (D4) Telecommunications Engineering student at Politeknik Negeri Semarang (GPA 3.70/4.00), certified BNSP RF Engineer and Cisco CCNA. Experienced as an Application Engineer Intern at Rohde & Schwarz Indonesia in RF test & measurement, Python/SCPI automation, embedded IoT/AIoT systems, and robotics PCB engineering.',
  aboutSubheadline:
    'Bridging telecommunications theory with precision RF instrumentation testing, enterprise networking, and embedded hardware engineering.',
  aboutParagraphs: [
    'Pursuing an Applied Bachelor (D4) in Telecommunications Engineering at Politeknik Negeri Semarang (2023 – Present, GPA 3.70/4.00) built on an Industrial Automation foundation from SMK Negeri 2 Kendal (avg. 88/100), combining RF engineering, DSP, computer networks, and fiber optics with embedded automation.',
    'Proven through industry internship experience at Rohde & Schwarz Indonesia, leading the digital manufacturing venture D3KAT, SAR rescue robot electrical/PCB research at KRSRI, and national to international innovation honors.',
  ],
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
      detail: 'National Competency & Cisco',
      targetSection: 'awards',
    },
    {
      value: '10+ Honors & Certs',
      label: 'Awards, Grants & HAKI',
      detail: 'IIIEX, PIMNAS, PKM, PMW, DJKI',
      targetSection: 'awards',
    },
  ],
};

const EN_ITEM_TRANSLATIONS: Record<
  string,
  Partial<Pick<PortfolioItem, 'title' | 'period' | 'summary' | 'overview' | 'execution' | 'outcomes'>>
> = {
  'work-rs': {
    period: 'February 2026 – July 2026',
    summary:
      'Testing, verifying, and configuring RF Test & Measurement instruments alongside Python/SCPI measurement automation over LAN.',
    overview:
      'Completed a 6-month internship at a global leader in RF Test & Measurement instrumentation. Directly verified Spectrum Analyzers, Oscilloscopes, and Signal Generators prior to customer demonstrations and deliveries.',
    execution: [
      'Tested parameters, configured, and verified Spectrum Analyzers, Oscilloscopes, and Signal Generators before demos or shipments.',
      'Built modular Python measurement automation and remote-control scripts using SCPI commands over LAN/TCP-IP.',
      'Supported product demonstrations, customer training sessions, and technical application engineering projects.',
    ],
    outcomes: [
      'Accelerated pre-demo and pre-shipment RF parameter verification with structured procedures.',
      'Delivered SCPI-over-LAN automation modules to reduce repetitive manual logging.',
      'Supported successful technical demonstrations and customer training for RF instruments.',
    ],
  },
  'work-d3kat': {
    period: 'August 2024 – Present',
    summary:
      'Founded and leads a digital manufacturing venture offering CAD design, precision 3D printing, and acrylic laser cutting.',
    overview:
      'Founded and operates D3KAT in Semarang, managing end-to-end engineering workflows from 2D/3D CAD modeling and production calibration to preventive machine maintenance.',
    execution: [
      'Managed end-to-end 3D/2D CAD workflows to finished components for engineering prototypes and custom orders.',
      'Operated, calibrated, and maintained 3D printers and acrylic laser-cutting machines for dimensional accuracy.',
      'Led business operations, production scheduling, and capacity scaling backed by POLINES PMW incubation grants.',
    ],
    outcomes: [
      'Secured two consecutive POLINES PMW incubation grants (2024 & 2025) to expand machine capacity and operations.',
      'Produced precision enclosures and mechanical assemblies for IoT, AIoT, and research prototypes.',
    ],
  },
  'work-mebel': {
    title: 'Electrical & Maintenance Technician',
    period: 'May 2022 – December 2022',
    summary:
      'Designed office and production machine electrical wiring paths alongside routine inspection, preventive maintenance, and troubleshooting.',
    overview:
      'Responsible for operational electrical reliability in a furniture manufacturing facility, designing new installations and executing preventive maintenance.',
    execution: [
      'Designed and installed electrical wiring routes for office workspaces and industrial production machinery.',
      'Performed routine inspections, preventive panel maintenance, and rapid electrical fault troubleshooting.',
    ],
    outcomes: [
      'Ensured safe, structured electrical power distribution across office and production equipment.',
      'Minimized operational downtime through scheduled inspections and root-cause troubleshooting.',
    ],
  },
  'org-krsri': {
    title: 'Electrical Division — KRSRI Team (Airones FX)',
    period: 'December 2023 – Present',
    summary:
      'SAR legged-robot electrical research, custom schematic/PCB layout design, and cross-division sensor/actuator integration.',
    overview:
      'Electrical Division engineer for the KRSRI Search & Rescue legged robotics team (Airones FX) under Polines Robotic Evolution, focusing on power integrity and signal isolation.',
    execution: [
      'Researched electrical distribution architecture for Search and Rescue (SAR) legged robotics.',
      'Designed schematics and custom PCB layouts integrating LiPo power, high-current servo actuators, sensors, and MCUs.',
      'Executed cross-division hardware integration testing with mechanical and software teams.',
    ],
    outcomes: [
      'Built custom power distribution PCBs isolating high-current servo rails from sensitive microcontroller signal lines.',
      'Improved sensor reading stability and internal hardware reliability under heavy locomotion loads.',
    ],
  },
  'org-imaken': {
    title: 'Public Relations Division',
    period: 'December 2023 – August 2025',
    summary:
      'Managed external communications, institutional partnerships, and media publications for the regional student association.',
    overview:
      'Served as external liaison for Ikatan Mahasiswa Kendal (IMAKEN) Polines, strengthening partner relationships and event communications.',
    execution: [
      'Planned and delivered external communication campaigns for student programs and community events.',
      'Established partnerships with external student organizations, campus stakeholders, and event supporters.',
      'Managed consistent event media publications.',
    ],
    outcomes: [
      'Expanded event visibility and maintained reliable external partnership coordination.',
    ],
  },
  'proj-rf': {
    summary:
      'Modular Python scripts using SCPI over LAN/TCP-IP for automated RF instrument configuration and precision measurement logging.',
    overview:
      'Manual repetitive RF instrument measurements are slow and error-prone. This project implements modular Python automation over LAN using SCPI to configure instruments and log verified measurements automatically.',
    execution: [
      'Architected modular Python control scripts communicating with Spectrum Analyzers, Oscilloscopes, and Signal Generators via SCPI over LAN/TCP-IP.',
      'Automated parameter sweeps (center frequency, span, RBW, output power) before data capture.',
      'Built structured automated data logging pipelines for consistent verification records.',
    ],
    outcomes: [
      'Eliminated slow manual logging and transcription errors in repetitive RF test sequences.',
      'Standardized pre-demo and pre-shipment RF parameter verification workflows.',
    ],
  },
  'proj-pcb': {
    summary:
      'Custom power distribution PCB architecture isolating high-current servo paths from microcontroller signal buses to suppress electrical noise.',
    overview:
      'Autonomous SAR legged robots drive multiple high-current servos alongside precision sensors and MCUs. This custom PCB separates high-current rails from control logic to keep signals clean and reliable.',
    execution: [
      'Calculated power budgets and LiPo protection requirements across actuator and control subsystems.',
      'Designed schematics and custom PCB layouts physically separating servo power rails from sensor/MCU buses.',
      'Integrated modular connectors and protected power buses for rapid field maintenance.',
    ],
    outcomes: [
      'Minimized electromagnetic noise and voltage sag on MCU and sensor buses.',
      'Improved overall KRSRI rescue robot reliability and field serviceability.',
    ],
  },
  'proj-tofusi': {
    summary:
      'Programmable timer-based automated soy-milk sieving machine for tofu SMEs, delivering consistent, hygienic, and faster output (HAKI certified).',
    overview:
      'Manual soy-milk sieving in small tofu enterprises causes operator fatigue and inconsistent cycles. Tofusi automates sieving via a programmable timer control unit protected by an official DJKI Copyright (HAKI).',
    execution: [
      'Built a programmable timer control unit with AC safety breaker protection tailored for food processing environments.',
      'Coupled motor drive actuation with a mechanical sieving assembly for uniform filtration timing.',
      'Validated performance with local SME partners and completed scientific reporting and DJKI HAKI registration.',
    ],
    outcomes: [
      'Improved filtration consistency, hygiene, and processing speed for local tofu SMEs.',
      'Awarded national PKM Kemendikbudristek 2024 funding, PIMNAS 37 Digital Poster Finalist recognition, and DJKI HAKI certification.',
    ],
  },
  'proj-aiot': {
    summary:
      'Real-time multi-sensor edge computing prototype built with ESP32, Raspberry Pi, and NVIDIA Jetson Nano inside a 3D-printed enclosure.',
    overview:
      'An interactive AIoT edge-computing prototype combining multi-sensor node acquisition with local real-time inference over Wi-Fi/MQTT and a custom 3D-printed housing.',
    execution: [
      'Interfaced multi-sensor arrays with ESP32 nodes and Raspberry Pi / NVIDIA Jetson Nano edge AI units.',
      'Implemented real-time Wi-Fi and MQTT telemetry connecting edge inference to monitoring and actuator subsystems.',
      'Designed and 3D-printed custom enclosures for durability and live competition jury demonstrations.',
    ],
    outcomes: [
      'Won Gold Medal at Indonesia International Invention Expo (IIIEX) 2025 via live prototype demonstration.',
      'Won Bronze Medal at NEIRA3 Business Plan Competition (UGM 2026) with an AIoT-driven business model.',
    ],
  },
  'award-pkm': {
    title: 'PKM National Research Grant Recipient',
    summary:
      'Selected for national Kemendikbudristek PKM funding covering prototype fabrication, testing, scientific reporting, and publication.',
    overview:
      'Engineering innovation proposal awarded competitive national funding under Indonesia’s Student Creativity Program (PKM).',
    execution: [
      'Engineered functional hardware prototype and conducted structured performance validation.',
      'Delivered scientific progress/final reports and publication outputs.',
    ],
    outcomes: [
      'Fully realized prototype with national grant backing and advanced to PIMNAS 37.',
    ],
  },
  'award-iiiex': {
    title: 'Gold Medal — Indonesia International Invention Expo (IIIEX)',
    summary:
      'Awarded international Gold Medal following live prototype pitching and real-time system demonstration before the jury.',
    overview:
      'International invention exhibition and competition recognizing practical AIoT hardware innovation.',
    execution: [
      'Prepared a live working AIoT prototype for real-time exhibition judging.',
      'Presented system architecture, technical merits, and practical impact to international judges.',
    ],
    outcomes: [
      'Achieved Gold Medal honors at IIIEX 2025.',
    ],
  },
  'award-neira3': {
    title: 'Bronze Medal — NEIRA3 Business Plan Competition',
    summary:
      'Won 3rd place (Bronze Medal) at NEIRA3 UGM with a scalable business model grounded in AIoT technology innovation.',
    overview:
      'National business plan competition hosted by HIMA Kehutanan UGM evaluating technology feasibility and commercialization.',
    execution: [
      'Translated edge AIoT hardware capabilities into a viable value proposition and revenue model.',
      'Pitched implementation roadmap, cost structure, and market adoption to the judging panel.',
    ],
    outcomes: [
      'Awarded Bronze Medal at NEIRA3 UGM in 2026.',
    ],
  },
  'award-pimnas': {
    title: 'Digital Poster Finalist — 37th PIMNAS',
    summary:
      'National finalist at the 37th National Student Scientific Week (PIMNAS) hosted by UNAIR Surabaya presenting research and system architecture.',
    overview:
      'Indonesia’s premier national student scientific forum showcasing peer-reviewed PKM engineering research.',
    execution: [
      'Authored a national-standard scientific poster detailing methodology, system architecture, and test outcomes.',
      'Presented technical findings during poster evaluation at UNAIR Surabaya.',
    ],
    outcomes: [
      'Named National Digital Poster Finalist at PIMNAS 37.',
    ],
  },
  'award-pmw-2024': {
    title: 'POLINES Student Entrepreneurship Grant (PMW) 2024 — D3KAT',
    summary:
      'Selected for POLINES student business incubation funding to scale D3KAT creative manufacturing and rapid prototyping via 3D printing and acrylic laser cutting.',
    overview:
      'Founded and scaled D3KAT as a rapid prototyping, electronics/IoT enclosure, and custom fabrication solution powered by precision 3D printing and acrylic laser cutting.',
    execution: [
      'Managed grant funding for production machinery procurement and optimization.',
      'Calibrated 3D printers and laser cutters to maintain tight dimensional accuracy.',
      'Executed CAD workflows through final quality control and grew engineering & public customer adoption.',
    ],
    outcomes: [
      'Sustained ongoing business operations (2024 – Present) serving as a primary physical prototyping facility for research and competition projects.',
    ],
  },
  'award-pmw-2025': {
    title: 'POLINES Student Entrepreneurship Grant (PMW) 2025 — Labubu (Latte Ubi Ungu Buat Kamu)',
    period: '2025 – Early 2026',
    summary:
      'Awarded POLINES PMW 2025 funding for the local craft beverage venture "Labubu — Latte Ubi Ungu Buat Kamu", reaching over 1,000 cups sold in a single month.',
    overview:
      'Developed a locally sourced craft beverage brand (Labubu — Latte Ubi Ungu Buat Kamu) blending authentic purple sweet potato flavor with modern marketing for campus and public audiences.',
    execution: [
      'Led business planning and daily operations management from 2025 through early 2026.',
      'Managed raw material supply chain, recipe standardization (quality control), and team task delegation.',
      'Executed digital marketing, direct selling, and cashflow tracking.',
    ],
    outcomes: [
      'Achieved over 1,000 cups sold within a single peak month, gaining hands-on experience in real-world operations, team leadership, and financial decision-making.',
    ],
  },
  'cert-bnsp': {
    period: 'Active Credential',
    summary:
      'Official national professional competency certification in Radio Frequency (RF) system engineering, measurement, and analysis.',
    overview:
      'National professional certification issued by BNSP validating practical and theoretical proficiency in RF engineering and signal verification.',
    execution: [
      'Completed rigorous competency assessments on RF propagation, spectrum analysis, and telecom standards.',
      'Demonstrated hands-on RF measurement instrument proficiency.',
    ],
    outcomes: [
      'Officially certified as a Radio Frequency (RF) Engineer by BNSP.',
    ],
  },
  'cert-ccna': {
    period: 'Active Credential',
    summary:
      'Industry-standard certification covering IP connectivity, routing & switching, basic security, and network automation.',
    overview:
      'Cisco Certified Network Associate (CCNA) credential verifying mastery of enterprise routing, switching, IPv4/IPv6 addressing, VLANs, and network fundamentals.',
    execution: [
      'Configured and troubleshot VLANs, inter-VLAN routing, OSPF, ACLs, and core IP services.',
      'Applied foundational network security controls and modern network automation concepts.',
    ],
    outcomes: [
      'Earned official Cisco Certified Network Associate (CCNA) credential.',
    ],
  },
  'cert-haki': {
    title: 'Copyright (HAKI) — "Tofusi: Automated Timer-Based Tofu Sieving Machine"',
    summary:
      'Official intellectual property copyright registration issued by DJKI for the timer-based automated tofu sieving machine.',
    overview:
      'Legal copyright protection granted by Indonesia’s Directorate General of Intellectual Property (DJKI) for the Tofusi automation design.',
    execution: [
      'Prepared technical specification dossiers, functional drawings, and originality claims for Tofusi.',
      'Completed administrative review and official IP registration at DJKI.',
    ],
    outcomes: [
      'Officially registered and protected under DJKI Copyright (HAKI).',
    ],
  },
};

const EN_EDUCATION: Record<
  string,
  Partial<Pick<EducationItem, 'program' | 'scoreLabel' | 'summary'>>
> = {
  'edu-polines': {
    program: 'Applied Bachelor (D4) in Telecommunications Engineering',
    scoreLabel: 'GPA',
    summary:
      'Focused on RF engineering, telecommunications systems, computer networks, DSP, fiber optics, and IoT systems.',
  },
  'edu-smk': {
    program: 'Industrial Automation Engineering',
    scoreLabel: 'Average Grade',
    summary:
      'Strong foundation in industrial automation, microcontrollers, electronics, IoT connectivity, and CAD drafting.',
  },
};

const EN_EXPERTISE: Record<string, string> = {
  '01': 'BNSP-certified RF Engineer proficient in radio frequency systems, propagation behavior, and RF parameter verification.',
  '02': 'Experienced at Rohde & Schwarz Indonesia testing and verifying Spectrum Analyzers, Oscilloscopes, and Signal Generators.',
  '03': 'Builds modular Python scripts over SCPI and LAN/TCP-IP for automated instrument control and structured measurement logging.',
  '04': 'Cisco CCNA certified across enterprise routing, switching, IP connectivity, VLANs, security basics, and troubleshooting.',
  '05': 'Grounded in optical link architecture, signal transmission, and channel characteristics from D4 Fiber Optic courses at Polines.',
  '06': 'Develops real-time multi-sensor and edge AIoT prototypes powered by ESP32, Arduino, Raspberry Pi, and NVIDIA Jetson Nano.',
  '07': 'Designs schematics and isolated power-distribution PCBs to minimize electrical noise in SAR legged robotics (KRSRI).',
  '08': 'Leads D3KAT in 2D/3D CAD modeling, 3D printer calibration, and precision laser cutting for rapid hardware prototyping.',
};

export function getUiStrings(lang: SiteLang): UiStrings {
  return lang === 'en' ? EN_STRINGS : ID_STRINGS;
}

export function getLocalizedProfile(lang: SiteLang): ProfileData {
  if (lang === 'id') return profileData;
  return { ...profileData, ...EN_PROFILE_OVERRIDES };
}

export function getLocalizedItem(item: PortfolioItem, lang: SiteLang): PortfolioItem {
  if (lang === 'id') return item;
  const ov = EN_ITEM_TRANSLATIONS[item.id];
  if (!ov) return item;
  return { ...item, ...ov };
}

export function getLocalizedCollections(lang: SiteLang) {
  return {
    workItems: workItems.map((i) => getLocalizedItem(i, lang)),
    organizationItems: organizationItems.map((i) => getLocalizedItem(i, lang)),
    projectItems: projectItems.map((i) => getLocalizedItem(i, lang)),
    awardItems: awardItems.map((i) => getLocalizedItem(i, lang)),
    certificationItems: certificationItems.map((i) => getLocalizedItem(i, lang)),
    allItems: allPortfolioItems.map((i) => getLocalizedItem(i, lang)),
    educationItems: educationItems.map((e) =>
      lang === 'en' && EN_EDUCATION[e.id] ? { ...e, ...EN_EDUCATION[e.id] } : e
    ),
    expertiseCells: expertiseCells.map((c): ExpertiseCell =>
      lang === 'en' && EN_EXPERTISE[c.num]
        ? { ...c, description: EN_EXPERTISE[c.num] }
        : c
    ),
  };
}
