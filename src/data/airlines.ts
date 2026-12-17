export type AirlineGroup = 'domestic' | 'international';

export interface Airline {
  id: string;
  code: string;
  name: string;
  group: AirlineGroup;
  assetFolder: 'pswt' | 'pswt2';
  logoPath: string;
  description: string;
  phone: string;
  website: string;
  bookingUrl: string;
  status: 'Aktif';
  routesFromSrg: string[];
}

export const AIRLINES: Airline[] = [
  {
    id: 'garuda',
    code: 'GA',
    name: 'Garuda Indonesia',
    group: 'domestic',
    assetFolder: 'pswt',
    logoPath: '/assets/aistudio/garuda_be40ee65.png',
    description: 'Maskapai Nasional Indonesia',
    phone: '021-8080 8080',
    website: 'www.garuda-indonesia.com',
    bookingUrl: 'https://www.garuda-indonesia.com/',
    status: 'Aktif',
    routesFromSrg: ['Jakarta (CGK)'],
  },
  {
    id: 'batik',
    code: 'ID',
    name: 'Batik Air',
    group: 'domestic',
    assetFolder: 'pswt',
    logoPath: '/assets/aistudio/batik_d31daa8b.png',
    description: 'Maskapai Nasional Indonesia',
    phone: '021-6379 8000',
    website: 'www.batikair.com',
    bookingUrl: 'https://www.batikair.com/',
    status: 'Aktif',
    routesFromSrg: ['Jakarta (CGK / HLP)', 'Balikpapan (BPN)'],
  },
  {
    id: 'lion',
    code: 'JT',
    name: 'Lion Air',
    group: 'domestic',
    assetFolder: 'pswt',
    logoPath: '/assets/aistudio/Lion_639d1642.png',
    description: 'Maskapai Swasta Indonesia',
    phone: '021-6370 0211',
    website: 'www.lionair.co.id',
    bookingUrl: 'https://www.lionair.co.id/',
    status: 'Aktif',
    routesFromSrg: ['Balikpapan (BPN)', 'Banjarmasin (BDJ)', 'Makassar (UPG)'],
  },
  {
    id: 'super',
    code: 'IU',
    name: 'Super Air Jet',
    group: 'domestic',
    assetFolder: 'pswt',
    logoPath: '/assets/aistudio/super_7cc7d5a0.png',
    description: 'Maskapai Low-cost Carrier',
    phone: '021-5085 8000',
    website: 'www.superairjet.com',
    bookingUrl: 'https://www.superairjet.com/',
    status: 'Aktif',
    routesFromSrg: ['Jakarta (CGK)', 'Batam (BTH)', 'Palembang (PLM)'],
  },
  {
    id: 'airasia-id',
    code: 'QZ',
    name: 'AirAsia Indonesia',
    group: 'domestic',
    assetFolder: 'pswt',
    logoPath: '/assets/aistudio/airasia_cd7bf1e2.png',
    description: 'Maskapai Low-cost Carrier',
    phone: '021-2927 0999',
    website: 'www.airasia.com',
    bookingUrl: 'https://www.airasia.com/id/id',
    status: 'Aktif',
    routesFromSrg: ['Denpasar / Bali (DPS)'],
  },
  {
    id: 'sriwijaya',
    code: 'SJ',
    name: 'Sriwijaya Air',
    group: 'domestic',
    assetFolder: 'pswt',
    logoPath: '/assets/aistudio/sriwijaya_07d3a256.png',
    description: 'Maskapai Nasional Indonesia',
    phone: '021-2927 9777',
    website: 'www.sriwijayaair.co.id',
    bookingUrl: 'https://www.sriwijayaair.co.id/',
    status: 'Aktif',
    routesFromSrg: ['Pangkalan Bun (PKN)', 'Ketapang (KTG)'],
  },
  {
    id: 'scoot',
    code: 'TR',
    name: 'Scoot',
    group: 'international',
    assetFolder: 'pswt2',
    logoPath: '/assets/aistudio/Scoot_e3f7cab8.png',
    description: 'Maskapai Internasional Singapura',
    phone: '+65 6329 1422',
    website: 'www.flyscoot.com',
    bookingUrl: 'https://www.flyscoot.com/id',
    status: 'Aktif',
    routesFromSrg: ['Singapura (SIN)'],
  },
  {
    id: 'airasia-my',
    code: 'AK',
    name: 'AirAsia',
    group: 'international',
    assetFolder: 'pswt',
    logoPath: '/assets/aistudio/airasia_cd7bf1e2.png',
    description: 'Maskapai Internasional Malaysia',
    phone: '021-2927 0999',
    website: 'www.airasia.com',
    bookingUrl: 'https://www.airasia.com/id/id',
    status: 'Aktif',
    routesFromSrg: ['Kuala Lumpur (KUL)'],
  },
  {
    id: 'malindo',
    code: 'OD',
    name: 'Malindo Air',
    group: 'international',
    assetFolder: 'pswt2',
    logoPath: '/assets/aistudio/Malindo_3afe6538.png',
    description: 'Maskapai Internasional Malaysia',
    phone: '+603-7841 5388',
    website: 'www.malindoair.com',
    bookingUrl: 'https://www.batikair.com.my/',
    status: 'Aktif',
    routesFromSrg: ['Kuala Lumpur (KUL)'],
  },
];

export const TRAVELOKA_SRG_URL = 'https://www.traveloka.com/id-id/flight/airport/srg';
