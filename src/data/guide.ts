export type GuideCategory = 'domestik' | 'internasional';

export interface GuideSubSection {
  title: string;
  steps?: string[];
  subBulletsAfterStepIndex?: Record<number, string[]>;
  paragraphs?: string[];
  warningNote?: string;
}

export interface GuideTopic {
  id: string;
  category: GuideCategory;
  title: string;
  summary: string;
  sections: GuideSubSection[];
}

export const GUIDE_NOTICE = {
  title: 'Informasi Kedatangan di Bandara',
  body: 'Untuk kelancaran perjalanan Anda, pastikan tiba di bandara minimal 2 jam sebelum waktu keberangkatan untuk penerbangan domestik dan 3 jam untuk penerbangan internasional.',
};

export const GUIDE_TOPICS: GuideTopic[] = [
  // DOMESTIK
  {
    id: 'dom-kedatangan',
    category: 'domestik',
    title: 'Panduan Kedatangan Domestik',
    summary: 'Alur kedatangan, pengambilan bagasi, fasilitas trolley, dan layanan porter.',
    sections: [
      {
        title: 'Alur Kedatangan & Pengambilan Bagasi',
        steps: [
          'Setibanya di terminal kedatangan, ikuti petunjuk "Kedatangan" ke area pengambilan bagasi.',
          'Untuk pengambilan bagasi, periksa layar informasi di conveyor belt sesuai nomor penerbangan Anda.',
          'Staf maskapai akan melakukan pemeriksaan sesuai dengan baggage claim tag Anda.',
          'Apabila kehilangan bagasi, segera hubungi staf maskapai di konter Lost and Found.',
          'Tersedia fasilitas trolley gratis di area pengambilan bagasi.',
          'Bila diperlukan, Anda dapat menggunakan jasa porter untuk membantu membawa barang bawaan.',
        ],
        warningNote:
          'Tips: Ingat nomor petugas porter Anda dan segera laporkan apabila terjadi hal-hal yang tidak diinginkan.',
      },
    ],
  },
  {
    id: 'dom-keberangkatan',
    category: 'domestik',
    title: 'Panduan Keberangkatan Domestik',
    summary: 'Tahapan check-in, ketentuan bagasi 7 kg, tapping boarding pass, hingga ruang tunggu.',
    sections: [
      {
        title: 'Check-in (Pelaporan)',
        steps: [
          'Siapkan dokumen perjalanan Anda:',
          'Antrilah pada meja pelaporan (check-in counter) yang sesuai dengan maskapai penerbangan Anda.',
          'Meja pelaporan dibuka 2 jam sebelum waktu keberangkatan.',
        ],
        subBulletsAfterStepIndex: {
          0: ['Tiket sesuai tanggal keberangkatan', 'Kartu Identitas (KTP/SIM)'],
        },
      },
      {
        title: 'Bagasi',
        steps: [
          'Laporkan bagasi Anda yang beratnya lebih dari 7 Kg.',
          'Hanya diperkenankan membawa 1 bagasi kabin dengan berat kurang dari 7 Kg.',
        ],
      },
      {
        title: 'Tapping Boarding Pass',
        steps: [
          'Serahkan boarding pass Anda kepada petugas untuk tapping.',
          'Pastikan boarding pass sudah tercetak dengan jelas.',
        ],
      },
      {
        title: 'Pemeriksaan Keamanan (Security)',
        steps: [
          'Siapkan dokumen perjalanan Anda.',
          'Seluruh barang bawaan wajib diperiksa melalui mesin X-ray.',
          'Untuk kelancaran proses pemeriksaan, masukkan seluruh benda logam (telepon genggam, kunci, dll) ke dalam tas.',
          'Seluruh penumpang wajib melalui Walk Through Metal Detector (WTMD).',
          'Apabila diperlukan, penumpang dan barang bawaan dapat diperiksa secara manual oleh Petugas Security.',
          'Laporkan kepada Petugas Security apabila:',
        ],
        subBulletsAfterStepIndex: {
          5: ['Menggunakan alat pacu jantung', 'Membawa senjata api (dengan surat izin)'],
        },
        warningNote:
          'Tidak diperkenankan membawa: Benda tajam (pisau, pisau lipat, alat pemotong kuku, cutter), korek api, korek gas, dan barang berbahaya lainnya.',
      },
      {
        title: 'Ruang Keberangkatan',
        steps: [
          'Setelah check-in, tunggu waktu keberangkatan di Ruang Keberangkatan sesuai lokasi yang tertera pada Boarding Pass.',
        ],
      },
    ],
  },
  {
    id: 'dom-transit',
    category: 'domestik',
    title: 'Panduan Transit Domestik',
    summary: 'Prosedur penumpang lanjutan dan transfer antar penerbangan domestik.',
    sections: [
      {
        title: 'Prosedur Penumpang Transit',
        steps: [
          'Setibanya di terminal kedatangan, ikuti petunjuk "Kedatangan" menuju konter transit dan transfer.',
          'Lakukan pelaporan diri dan pemeriksaan dokumen penerbangan sesuai maskapai penerbangan Anda.',
          'Penumpang transit dan transfer tidak perlu keluar untuk melakukan pemeriksaan Security (kecuali jika diperlukan).',
          'Setelah pemeriksaan, Anda dapat langsung menuju ruang tunggu keberangkatan untuk menunggu waktu boarding.',
        ],
      },
    ],
  },
  {
    id: 'dom-keamanan',
    category: 'domestik',
    title: 'Panduan Keamanan & Bagasi Terlarang',
    summary: 'Prosedur security screening X-Ray, barang LAG (cairan, aerosol, gel), dan aturan barang terlarang.',
    sections: [
      {
        title: 'Security Screening',
        steps: [
          'Persiapkan dokumen perjalanan Anda (kartu identitas, tiket pesawat).',
          'Letakkan barang-barang yang mengandung Cairan, Aerosol, dan Gel (LAG) ke dalam tray.',
          'Letakkan barang-barang elektronik (laptop, mobile phones, tablets) dan metal (kunci, koin) ke dalam tray terpisah.',
          'Lepas jaket, sweater, topi, dan sepatu kemudian letakkan ke dalam tray.',
          'Masukkan barang bawaan Anda ke dalam X-Ray conveyor belt.',
          'Pemeriksaan fisik akan dilakukan dengan menggunakan walkthrough metal detectors.',
        ],
      },
      {
        title: 'Bagasi Terlarang',
        warningNote:
          'Indonesia memiliki peraturan ketat bagi penumpang yang membawa barang terlarang dalam penerbangan. Sangat disarankan untuk bertanya pada staf maskapai sebelum check-in jika tidak yakin dengan barang dalam tas tangan Anda, untuk mencegah penundaan yang tidak perlu.',
      },
    ],
  },

  // INTERNASIONAL
  {
    id: 'int-kedatangan',
    category: 'internasional',
    title: 'Panduan Kedatangan Internasional (VOA)',
    summary: 'Persyaratan dan ketentuan Visa On Arrival (VOA) bagi warga negara asing.',
    sections: [
      {
        title: 'Visa On Arrival (VOA)',
        paragraphs: [
          'Visa Kunjungan Saat Kedatangan diberikan kepada Warga Negara Asing yang bermaksud mengunjungi Indonesia dalam rangka:',
        ],
        steps: ['Wisata', 'Kunjungan sosial budaya', 'Kunjungan usaha', 'Tugas pemerintahan'],
      },
      {
        title: 'Persyaratan Visa On Arrival',
        steps: [
          'Surat perjalanan atau paspor dengan masa berlaku minimal 6 (enam) bulan.',
          'Tidak terdaftar dalam daftar penangkalan.',
          'Membayar biaya sesuai ketentuan yang berlaku.',
        ],
      },
      {
        title: 'Ketentuan VOA',
        steps: [
          'Diberikan untuk jangka waktu 30 (tiga puluh) hari.',
          'Dapat diperpanjang ijin keimigrasiannya paling lama 30 (tiga puluh) hari.',
          'Tidak dapat dialihstatuskan menjadi Izin Keimigrasian lainnya.',
        ],
      },
    ],
  },
  {
    id: 'int-keberangkatan',
    category: 'internasional',
    title: 'Panduan Keberangkatan Internasional',
    summary: 'Pelaporan dokumen paspor, visa, check-in counter, serta pemeriksaan imigrasi.',
    sections: [
      {
        title: 'Langkah Keberangkatan Internasional',
        steps: [
          'Packing semua barang Anda, termasuk tas tangan, sesuai dengan pedoman keamanan.',
          'Ketika tiba di bandara, periksa info penerbangan di layar informasi untuk mengetahui konter check-in dan waktu keberangkatan.',
          'Antrilah pada meja pelaporan (check-in counter) yang sesuai dengan maskapai penerbangan Anda dengan dokumen perjalanan:',
          'Meja pelaporan dibuka 2 jam sebelum waktu keberangkatan.',
          'Periksa boarding pass dan dokumen perjalanan Anda sebelum meninggalkan konter check-in.',
          'Menuju ke konter imigrasi dengan dokumen perjalanan Anda.',
          'Masuk ke ruang tunggu keberangkatan sesuai yang tertera di boarding pass.',
        ],
        subBulletsAfterStepIndex: {
          2: ['Paspor yang masih berlaku', 'Tiket pesawat atau konfirmasi pemesanan', 'Visa (jika diperlukan)'],
        },
      },
    ],
  },
  {
    id: 'int-transit',
    category: 'internasional',
    title: 'Panduan Transit Internasional',
    summary: 'Tata cara transit dan transfer tanpa keluar area kepabeanan.',
    sections: [
      {
        title: 'Alur Transit Internasional',
        steps: [
          'Setibanya di terminal kedatangan, ikuti petunjuk "Kedatangan" menuju konter transit dan transfer.',
          'Lakukan pelaporan diri dan pemeriksaan dokumen penerbangan sesuai maskapai penerbangan Anda.',
          'Penumpang transit dan transfer tidak perlu keluar untuk mengurus kepabeanan (Custom, Immigration & Quarantine).',
          'Setelah pemeriksaan keamanan, Anda dapat langsung menuju ruang tunggu keberangkatan dengan menggunakan elevator.',
        ],
      },
    ],
  },
  {
    id: 'int-imigrasi',
    category: 'internasional',
    title: 'Panduan Imigrasi',
    summary: 'Pembagian jalur WNI dan WNA, deklarasi bea cukai, dan verifikasi paspor.',
    sections: [
      {
        title: 'Prosedur Pemeriksaan Imigrasi',
        steps: [
          'Meja imigrasi dibagi menjadi beberapa bagian untuk Warga Negara Indonesia dan pengunjung asing.',
          'Pengunjung yang masuk Indonesia diwajibkan untuk menyerahkan form declare.',
          'Pemegang paspor Indonesia tidak diharuskan mengisi form declare.',
          'Jika Anda berasal dari negara tanpa bebas VISA, Anda harus membayar biaya sesuai ketentuan yang berlaku.',
          'Penumpang disarankan untuk antri di meja imigrasi dan menyiapkan dokumen perjalanan (paspor, kartu kedatangan, dan dokumen lainnya).',
          'Petugas Imigrasi akan memverifikasi ID foto Anda dan mungkin mengajukan beberapa pertanyaan sesuai prosedur screening.',
        ],
      },
    ],
  },
  {
    id: 'int-keamanan',
    category: 'internasional',
    title: 'Panduan Keamanan Internasional',
    summary: 'Pemeriksaan paspor, cairan LAG, perangkat elektronik, dan ketentuan barang terlarang.',
    sections: [
      {
        title: 'Security Screening',
        steps: [
          'Persiapkan dokumen perjalanan Anda (paspor yang masih berlaku, tiket pesawat atau konfirmasi pemesanan, dan visa jika diperlukan).',
          'Letakkan barang-barang yang mengandung Cairan, Aerosol, dan Gel ke dalam tray.',
          'Letakkan barang-barang elektronik (laptop, mobile phones, tablets) dan metal (kunci, koin) ke dalam tray terpisah.',
          'Lepas jaket, sweater, topi, dan sepatu kemudian letakkan ke dalam tray.',
          'Masukkan barang bawaan Anda ke dalam X-Ray conveyor belt.',
          'Pemeriksaan fisik akan dilakukan dengan menggunakan walkthrough metal detectors.',
        ],
      },
      {
        title: 'Bagasi Terlarang',
        warningNote:
          'Indonesia memiliki peraturan ketat bagi penumpang yang membawa barang terlarang dalam penerbangan. Sangat disarankan untuk bertanya pada staf maskapai sebelum check-in jika tidak yakin dengan barang dalam tas tangan Anda.',
      },
    ],
  },
  {
    id: 'int-karantina',
    category: 'internasional',
    title: 'Panduan Karantina & Pendampingan Khusus',
    summary: 'Sertifikasi karantina penumpang, hewan, tumbuhan, dan layanan pendampingan 24 jam.',
    sections: [
      {
        title: 'Ketentuan Karantina & Bantuan Khusus',
        paragraphs: [
          'Karantina dan sertifikasi untuk penumpang, hewan, dan tumbuhan akan diperiksa di tempat ini. Silahkan memverifikasi persyaratan yang relevan sebelum bepergian.',
          'Jika Anda memiliki permintaan khusus atau memerlukan bentuk bantuan pada penerbangan Anda, mitra maskapai kami akan membantu Anda. Atau, hubungi telepon layanan 24-jam di +62 21 172.',
        ],
      },
    ],
  },
];
