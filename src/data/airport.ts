export interface HistoryEntry {
  year: string;
  dateLabel: string;
  summary: string;
  image?: string;
  imageCaption?: string;
}

export interface TechnicalSpec {
  label: string;
  value: string;
  unit?: string;
  note?: string;
}

export interface TerminalHighlight {
  id: string;
  title: string;
  subtitle: string;
  details: string[];
  image: string;
  imageAlt: string;
  keyword: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'Terminal' | 'Sejarah' | 'Fasilitas' | 'Operasional';
}

export const AIRPORT_PROFILE = {
  name: 'Bandara Internasional Jenderal Ahmad Yani',
  shortName: 'Bandara Ahmad Yani',
  iata: 'SRG',
  icao: 'WAHS',
  city: 'Semarang, Jawa Tengah',
  operator: 'InJourney Airports (PT Angkasa Pura Indonesia)',
  tagline: 'Gerbang Udara Kota Semarang',
  namingNote:
    'Bandara ini dinamai untuk menghormati Jenderal TNI (Anumerta) Ahmad Yani (1922–1965), Pahlawan Nasional Indonesia.',
  floatingAirportNote:
    'Bandara terapung (floating airport) pertama di Indonesia, yang beroperasi di atas rawa dan dikelilingi kolam mangrove.',
  overviewParagraphs: [
    'Bandara Internasional Jenderal Ahmad Yani merupakan bandara utama di Kota Semarang, Jawa Tengah, dengan kode IATA SRG dan dikelola oleh InJourney Airports.',
    'Bandara ini berfungsi sebagai pintu gerbang transportasi udara yang mendukung mobilitas masyarakat, kegiatan bisnis, dan pariwisata di Jawa Tengah.',
    'Bandara ini memiliki fasilitas penumpang yang lengkap serta satu landasan pacu yang mampu melayani pesawat berbadan sedang hingga besar.',
  ],
  address: 'Jl. Bandara Ahmad Yani, Semarang',
  phone: '+62 24 86000600',
  emergencyCarePhone: '+62 21 172',
  email: 'contact@injourneyairports.id',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.3655967802383!2d110.3750082!3d-6.966126!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e708c9f55796881%3A0x30d916983ba7e760!2sBandar%20Udara%20Jenderal%20Ahmad%20Yani!5e0!3m2!1sid!2sid!4v1769587724772!5m2!1sid!2sid',
  socialLinks: [
    {
      name: 'Facebook',
      url: 'https://web.facebook.com/BandaraAhmadYani/?locale=id_ID&_rdc=1&_rdr#',
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/semarangairport/',
    },
    {
      name: 'X (Twitter)',
      url: 'https://x.com/SemarangAP1',
    },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/hashtag/bandaraahmadyani',
    },
  ],
  logos: {
    airport: '/assets/aistudio/Ahmadyaniairportlogo_9ec66ed8.png',
    airportFallbackPath: '/Ahmadyaniairportlogo.png',
    operator: '/assets/aistudio/Angkasa_0ad859cc.png',
    operatorFallbackPath: '/Angkasa.png',
    icon: '/assets/aistudio/ikon_58fbb259.png',
  },
  photos: {
    hero: '/assets/aistudio/home_a7d17255.jpeg',
    profile: '/assets/aistudio/profil_dd37659b.jpg',
    floating: '/assets/aistudio/home4_d2b5ebd7.jpg',
    contact: '/assets/aistudio/kontak_ca59cffa.jpg',
  },
  copyright: '© 2026 Ahmad Yani Airport. All Rights Reserved',
} as const;

export const AIRPORT_HISTORY: HistoryEntry[] = [
  {
    year: '1965',
    dateLabel: 'Awal Berdiri',
    summary: 'Pada awalnya Bandara Ahmad Yani adalah pangkalan udara TNI Angkatan Darat.',
    image: '/assets/aistudio/home1_f33f1a4d.jpg',
    imageCaption: 'Tahun 1965 · Pangkalan TNI AD',
  },
  {
    year: '1966',
    dateLabel: '31 Agustus 1966',
    summary: 'Berubah status menjadi Pelabuhan Udara Bersama Kalibanteng Semarang.',
  },
  {
    year: '1995',
    dateLabel: '1 Oktober 1995',
    summary: 'Diserahkan kepada PT Angkasa Pura I (Sekarang InJourney Airports).',
    image: '/assets/aistudio/home2_557fdb13.jpg',
    imageCaption: 'Tahun 1995 · PT Angkasa Pura I',
  },
  {
    year: '2004',
    dateLabel: '31 Agustus 2004',
    summary: 'Peresmian pelayanan angkutan udara ke atau dari luar negeri.',
  },
  {
    year: '2018',
    dateLabel: '7 Juni 2018',
    summary: 'Terminal baru Bandara Ahmad Yani diresmikan Presiden Joko Widodo.',
    image: '/assets/aistudio/home3_8a9b1200.jpg',
    imageCaption: 'Tahun 2018 · Terminal Baru',
  },
  {
    year: '2024',
    dateLabel: '2 April 2024',
    summary: 'Kehilangan statusnya sebagai bandara internasional.',
  },
  {
    year: '2025',
    dateLabel: 'April 2025',
    summary: 'Kembali ditetapkan sebagai bandara internasional.',
  },
];

export const TECHNICAL_SPECS: TechnicalSpec[] = [
  { label: 'Panjang Landasan Pacu', value: '2.680', unit: 'm' },
  { label: 'Lebar Landasan Pacu', value: '45', unit: 'm' },
  { label: 'Elevasi / Ketinggian', value: '3', unit: 'm MDPL (10 kaki)' },
  { label: 'Koordinat', value: '6°58′21″LU 110°22′31″BT' },
  { label: 'Luas Terminal', value: '58.652', unit: 'm²' },
  { label: 'Luas Apron', value: '72.522,25', unit: 'm²' },
];

export const TERMINAL_HIGHLIGHTS: TerminalHighlight[] = [
  {
    id: 'terminal-modern',
    title: 'Terminal Penumpang Modern',
    subtitle: 'Arsitektur Pesisir Eco-Green',
    details: [
      'Terminal dua lantai dengan konsep eco-green.',
      'Dilengkapi lift, 8 eskalator, 8 elevator, dan 2 travelator.',
    ],
    image: '/assets/aistudio/fasilitas1_537ed8e4.jpeg',
    imageAlt: 'Terminal Penumpang Modern Bandara Ahmad Yani',
    keyword: 'Modern',
  },
  {
    id: 'apron-landasan',
    title: 'Apron dan Landasan',
    subtitle: 'Kapasitas Parkir Pesawat',
    details: [
      'Area apron yang luas seluas 72.522,25 m².',
      'Berkapasitas hingga 13 pesawat.',
    ],
    image: '/assets/aistudio/home_a7d17255.jpeg',
    imageAlt: 'Area Apron dan Landasan Bandara Ahmad Yani',
    keyword: 'Luas',
  },
  {
    id: 'garbarata',
    title: 'Garbarata (Jembatan Pesawat)',
    subtitle: 'Akses Langsung Kabin',
    details: [
      'Dilengkapi dengan 3 garbarata.',
      'Memudahkan akses penumpang keluar masuk pesawat.',
    ],
    image: '/assets/aistudio/fasilitas3_4186ae4c.jpg',
    imageAlt: 'Garbarata Bandara Ahmad Yani',
    keyword: 'Mudah',
  },
  {
    id: 'fasilitas-komersial',
    title: 'Fasilitas Umum & Komersial Lengkap',
    subtitle: 'Pelayanan Penumpang & UMKM',
    details: [
      'Area komersial yang menampilkan UMKM lokal dan food hall (X-side Eat).',
      'Tersedia toilet bersih, mushola, nursery room, dan playground.',
    ],
    image: '/assets/aistudio/fasilitas4_88418cc8.jpeg',
    imageAlt: 'Fasilitas Umum dan Area Komersial Bandara Ahmad Yani',
    keyword: 'Lengkap',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-home',
    src: '/assets/aistudio/home_a7d17255.jpeg',
    alt: 'Panorama udara Bandara Internasional Jenderal Ahmad Yani Semarang',
    caption: 'Panorama udara kawasan terminal terapung dan apron Bandara Internasional Jenderal Ahmad Yani.',
    category: 'Operasional',
  },
  {
    id: 'gal-home4',
    src: '/assets/aistudio/home4_d2b5ebd7.jpg',
    alt: 'Lingkungan sekitar terminal Bandara Ahmad Yani dengan latar perbukitan Semarang',
    caption: 'Bandara terapung pertama di Indonesia yang beroperasi di atas rawa dan dikelilingi kolam mangrove.',
    category: 'Terminal',
  },
  {
    id: 'gal-profil',
    src: '/assets/aistudio/profil_dd37659b.jpg',
    alt: 'Fasad eksterior terminal dan menara pemandu Bandara Internasional Jenderal Ahmad Yani',
    caption: 'Fasad terminal penumpang dua lantai seluas 58.652 m² dengan pencahayaan alami.',
    category: 'Terminal',
  },
  {
    id: 'gal-fasilitas1',
    src: '/assets/aistudio/fasilitas1_537ed8e4.jpeg',
    alt: 'Interior ruang keberangkatan dan kedatangan Bandara Ahmad Yani',
    caption: 'Interior terminal berkonsep eco-green yang dilengkapi papan petunjuk arah keberangkatan dan kedatangan.',
    category: 'Fasilitas',
  },
  {
    id: 'gal-fasilitas3',
    src: '/assets/aistudio/fasilitas3_4186ae4c.jpg',
    alt: 'Jembatan penumpang garbarata Bandara Ahmad Yani',
    caption: 'Fasilitas 3 unit garbarata untuk akses keluar masuk pesawat yang aman.',
    category: 'Fasilitas',
  },
  {
    id: 'gal-fasilitas4',
    src: '/assets/aistudio/fasilitas4_88418cc8.jpeg',
    alt: 'Area komersial dan ruang santai terbuka Bandara Ahmad Yani',
    caption: 'Area komersial UMKM lokal, food hall X-side Eat, serta taman air di luar ruang terminal.',
    category: 'Fasilitas',
  },
  {
    id: 'gal-home1',
    src: '/assets/aistudio/home1_f33f1a4d.jpg',
    alt: 'Arsip Pangkalan Udara Kalibanteng tahun 1965',
    caption: 'Tahun 1965: Awal mula kawasan sebagai pangkalan udara TNI Angkatan Darat.',
    category: 'Sejarah',
  },
  {
    id: 'gal-home2',
    src: '/assets/aistudio/home2_557fdb13.jpg',
    alt: 'Arsip pengelolaan PT Angkasa Pura I tahun 1995',
    caption: 'Tahun 1995: Pengelolaan resmi diserahkan kepada PT Angkasa Pura I.',
    category: 'Sejarah',
  },
  {
    id: 'gal-home3',
    src: '/assets/aistudio/home3_8a9b1200.jpg',
    alt: 'Peresmian Terminal Baru Bandara Ahmad Yani tahun 2018',
    caption: 'Tahun 2018: Peresmian terminal baru Bandara Internasional Ahmad Yani oleh Presiden Joko Widodo.',
    category: 'Sejarah',
  },
  {
    id: 'gal-kontak',
    src: '/assets/aistudio/kontak_ca59cffa.jpg',
    alt: 'Menara AirNav dan bangunan terminal Bandara Ahmad Yani Semarang',
    caption: 'Menara pengawas lalu lintas udara dan fasad utama Bandara Internasional Ahmad Yani.',
    category: 'Operasional',
  },
  {
    id: 'gal-tes1',
    src: '/assets/aistudio/tes1_f3710e26.jpg',
    alt: 'Penyambutan water salute pesawat di apron Bandara Ahmad Yani',
    caption: 'Pelayanan operasional dan seremoni water salute pesawat di apron Bandara Ahmad Yani Semarang.',
    category: 'Operasional',
  },
  {
    id: 'gal-tes2',
    src: '/assets/aistudio/tes2_537ed8e4.jpeg',
    alt: 'Selasar akses keberangkatan dan kedatangan Bandara Ahmad Yani',
    caption: 'Akses selasar terminal penumpang menuju pintu keberangkatan dan kedatangan.',
    category: 'Operasional',
  },
  {
    id: 'gal-tes3',
    src: '/assets/aistudio/tes3_8457d73e.jpeg',
    alt: 'Gedung terminal dan menara pemandu Bandara Ahmad Yani Semarang',
    caption: 'Area sisi darat dan menara pengendali operasional Bandara Ahmad Yani.',
    category: 'Terminal',
  },
];
