export interface ParkingRate {
  vehicleType: string;
  entryFee: string;
  progressiveFee: string;
}

export interface TransportOption {
  id: string;
  name: string;
  description: string;
  hours: string;
  url: string;
  pickupNote: string;
}

export interface SpecialFleetService {
  id: 'trac' | 'goldenbird';
  name: string;
  shortDesc: string;
  priceRange: string;
  startingPriceLabel: string;
  startingPriceNumeric: number;
  vehicles: string[];
  maxPassengers: number;
  highlights: string[];
}

export const TERMINAL_OPERATIONS = {
  arrival: {
    summary:
      'Terminal Kedatangan Bandara Ahmad Yani memiliki fasilitas lengkap untuk kenyamanan penumpang yang baru tiba. Terminal ini dirancang dengan konsep modern dan efisien untuk melayani penumpang domestik maupun internasional.',
    zones: [
      { label: 'Terminal Domestik', detail: 'Gedung Terminal Utama Lantai 1' },
      { label: 'Terminal Internasional', detail: 'Gedung Terminal Utama Lantai 1 (Area Khusus)' },
      { label: 'Area Imigrasi', detail: 'Tersedia 8 konter untuk proses imigrasi internasional' },
      { label: 'Area Baggage Claim', detail: '4 carousel bagasi dengan sistem informasi real-time' },
    ],
    facilities: [
      'Restoran & Cafe',
      'Toko Duty Free',
      'Money Changer',
      'Free WiFi',
      'Fasilitas Disabilitas',
      'Pos Kesehatan',
      'Telekomunikasi',
      'Area Parkir',
    ],
    groundTransportSummary: [
      { mode: 'Taxi', detail: 'Tersedia layanan taksi resmi dan aplikasi ride-sharing' },
      { mode: 'Bus Trans Semarang', detail: 'Koridor menuju pusat kota dan berbagai tujuan' },
      { mode: 'Rental Mobil', detail: 'Layanan penyewaan mobil tersedia di area kedatangan (arrivals)' },
      { mode: 'Ojek Online', detail: 'Layanan ojek online dapat diakses di area penjemputan khusus' },
    ],
  },
  departure: {
    summary:
      'Terminal Keberangkatan Bandara Ahmad Yani menyediakan fasilitas modern untuk memastikan kenyamanan sebelum terbang dengan sistem check-in mandiri dan pemeriksaan keamanan terstruktur.',
    zones: [
      { label: 'Terminal Domestik', detail: 'Gedung Terminal Utama Lantai 2' },
      { label: 'Terminal Internasional', detail: 'Gedung Terminal Utama Lantai 2 (Area Khusus)' },
      { label: 'Check-in Counters', detail: 'Total 48 konter untuk seluruh maskapai' },
      { label: 'Self Check-in Kiosk', detail: '16 unit kiosk untuk pelaporan mandiri' },
      { label: 'Security Check', detail: '6 jalur pemeriksaan keamanan' },
      { label: 'Imigrasi Keberangkatan', detail: '10 konter untuk keberangkatan internasional' },
    ],
    checkInSteps: [
      {
        title: 'Datang Lebih Awal',
        detail: 'Datang minimal 2 jam sebelum keberangkatan domestik dan 3 jam untuk internasional.',
      },
      {
        title: 'Check-in di Konter / Kiosk',
        detail: 'Gunakan konter maskapai atau 16 unit kiosk self check-in.',
      },
      {
        title: 'Penyerahan Bagasi',
        detail: 'Serahkan bagasi terdaftar di konter drop bagasi.',
      },
      {
        title: 'Security Check',
        detail: 'Lalui proses pemeriksaan keamanan sesuai ketentuan barang bawaan.',
      },
      {
        title: 'Tunggu di Gate',
        detail: 'Menuju gate boarding sesuai yang tertera pada boarding pass.',
      },
    ],
    facilities: [
      'Restoran & Cafe',
      'Toko Duty Free',
      'Toko Buku & Majalah',
      'Free WiFi',
      'Charging Station',
      'VIP Lounge',
      'Fasilitas Disabilitas',
      'Entertainment Area',
    ],
    importantNotes: [
      {
        title: 'Barang yang Tidak Boleh Dibawa',
        detail:
          'Senjata, bahan peledak, cairan lebih dari 100 ml, dan barang berbahaya lainnya tidak diperbolehkan dibawa ke kabin pesawat.',
      },
      {
        title: 'Ketentuan Bagasi',
        detail:
          'Setiap maskapai memiliki kebijakan berbeda untuk bagasi kabin dan terdaftar. Silakan periksa ketentuan maskapai masing-masing.',
      },
      {
        title: 'Dokumen Perjalanan',
        detail: 'Pastikan dokumen perjalanan Anda valid dan sesuai dengan tujuan perjalanan.',
      },
    ],
  },
};

export const PARKING_SERVICE = {
  areas: [
    {
      name: 'Short Term Parking',
      desc: 'Parkir harian untuk penunggu kedatangan dan pengantar.',
    },
    {
      name: 'Long Term Parking',
      desc: 'Parkir mingguan atau bulanan dengan tarif ekonomis.',
    },
    {
      name: 'Car Parking',
      desc: 'Area khusus kendaraan roda empat.',
    },
    {
      name: 'Motorcycle Parking',
      desc: 'Area khusus sepeda motor.',
    },
  ],
  paymentMethods: [
    'Pembayaran otomatis dengan mesin EDC',
    'Aplikasi mobile banking',
    'QR Code payment (QRIS)',
    'Kartu prabayar bandara / uang elektronik',
  ],
  rates: [
    {
      vehicleType: 'R2 (Sepeda Motor)',
      entryFee: 'Rp 4.000',
      progressiveFee: 'Rp 2.000 / jam',
    },
    {
      vehicleType: 'R4 (Sedan, Jeep, Pick up)',
      entryFee: 'Rp 8.000',
      progressiveFee: 'Rp 6.000 / jam',
    },
    {
      vehicleType: 'R4 (Minibus & sejenisnya > 2 Ton)',
      entryFee: 'Rp 8.000',
      progressiveFee: 'Rp 6.000 / jam',
    },
    {
      vehicleType: 'R6 (Bus / Truk)',
      entryFee: 'Rp 12.000',
      progressiveFee: 'Rp 6.000 / jam',
    },
  ] satisfies ParkingRate[],
  features: [
    'Pemantauan CCTV 24 jam',
    'Petugas keamanan selalu siaga',
    'Layanan Jump Start & Tire Service',
    'Aksesibilitas parkir untuk penyandang disabilitas',
  ],
};

export const PUBLIC_TRANSPORT_OPTIONS: TransportOption[] = [
  {
    id: 'brt',
    name: 'Bus Rapid Transit (BRT Trans Semarang)',
    description:
      'Layanan BRT menuju berbagai tujuan seperti pusat kota, kawasan stasiun, dan terminal bus.',
    hours: '06.00 - 24.00 WIB',
    url: 'https://transsemarang.semarangkota.go.id/',
    pickupNote: 'Halte terintegrasi di area terminal',
  },
  {
    id: 'taxi',
    name: 'Taxi Resmi Bandara',
    description:
      'Layanan taksi resmi dengan tarif berdasarkan argo yang tersedia di area luar terminal kedatangan.',
    hours: '05.30 - 24.00 WIB',
    url: 'https://www.bluebirdgroup.com/',
    pickupNote: 'Pangkalan taksi resmi kedatangan',
  },
  {
    id: 'ride-hailing',
    name: 'Ride Hailing (GoCar)',
    description:
      'Layanan transportasi daring dengan titik jemput khusus penumpang di area bandara.',
    hours: '24 Jam',
    url: 'https://www.gojek.com/gocar/',
    pickupNote: 'Zona titik jemput khusus ride-hailing',
  },
];

export const PUBLIC_TRANSPORT_FEATURES = [
  'Halte terintegrasi di area terminal',
  'Pembelian tiket online tersedia',
  'WiFi gratis di area shuttle bus',
  'Akses kursi roda gratis',
];

export const SPECIAL_FLEET_SERVICES: SpecialFleetService[] = [
  {
    id: 'trac',
    name: 'TRAC',
    shortDesc: 'Sopir profesional & armada terbaru untuk perjalanan dinas maupun keluarga.',
    priceRange: 'Rp 470.000,00 - Rp 4.100.000,00',
    startingPriceLabel: 'Mulai dari Rp 470.000',
    startingPriceNumeric: 470000,
    vehicles: ['Toyota Avanza', 'Innova', 'Camry Fortuner', 'Hi Ace', 'Alphard'],
    maxPassengers: 8,
    highlights: [
      'Rentang tarif Rp 470.000,00 - Rp 4.100.000,00',
      'Pilihan unit Toyota Avanza, Innova, Camry Fortuner, Hi Ace, dan Alphard',
      'Sopir profesional berpengalaman',
    ],
  },
  {
    id: 'goldenbird',
    name: 'Golden Bird',
    shortDesc: 'Layanan kendaraan eksekutif dengan sopir profesional dan armada nyaman.',
    priceRange: 'Rp 100.000,00 - Rp 5.445.000,00',
    startingPriceLabel: 'Mulai dari Rp 100.000',
    startingPriceNumeric: 100000,
    vehicles: ['Toyota Avanza', 'Kijang Innova', 'Alphard'],
    maxPassengers: 6,
    highlights: [
      'Rentang tarif Rp 100.000,00 - Rp 5.445.000,00',
      'Pilihan unit Toyota Avanza, Kijang Innova, dan Alphard',
      'Armada terawat dan nyaman',
    ],
  },
];

export const PASSENGER_UTILITIES = [
  {
    name: 'X-side Eat & UMKM Lokal',
    location: 'Area Komersial Terminal',
    detail: 'Pusat kuliner dan gerai produk UMKM khas Jawa Tengah & Semarang.',
  },
  {
    name: 'Mushola & Ruang Laktasi (Nursery Room)',
    location: 'Lantai 1 & Lantai 2 Terminal',
    detail: 'Ruang ibadah bersih dan ruang menyusui yang tenang bagi keluarga.',
  },
  {
    name: 'Playground Anak',
    location: 'Ruang Tunggu Keberangkatan',
    detail: 'Area bermain anak sebelum waktu boarding.',
  },
  {
    name: 'Pos Kesehatan & Layanan Disabilitas',
    location: 'Area Kedatangan & Keberangkatan',
    detail: 'Layanan medis bandara, fasilitas kursi roda, lift, 8 eskalator, 8 elevator, dan 2 travelator.',
  },
  {
    name: 'Free WiFi & Charging Station',
    location: 'Seluruh Ruang Tunggu Terminal',
    detail: 'Akses internet nirkabel gratis dan titik pengisian daya perangkat elektronik.',
  },
  {
    name: 'Money Changer & VIP Lounge',
    location: 'Area Kedatangan & Keberangkatan',
    detail: 'Layanan penukaran valuta asing dan ruang tunggu eksekutif.',
  },
];
