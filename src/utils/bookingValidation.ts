export interface SpecialBookingInput {
  serviceId: 'trac' | 'goldenbird';
  nama: string;
  telepon: string;
  email: string;
  jenisMobil: string;
  jumlahPenumpang: string;
  tanggal: string;
  jam: string;
  noPenerbangan: string;
  catatan: string;
}

export interface ValidationErrors {
  [field: string]: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+\-\s()]{8,20}$/;

export function validateSpecialBooking(
  input: SpecialBookingInput,
  todayIso?: string,
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.nama.trim()) {
    errors.nama = 'Nama lengkap wajib diisi.';
  } else if (input.nama.trim().length < 3) {
    errors.nama = 'Nama lengkap minimal 3 karakter.';
  }

  const cleanPhone = input.telepon.trim();
  if (!cleanPhone) {
    errors.telepon = 'Nomor telepon wajib diisi.';
  } else if (!PHONE_PATTERN.test(cleanPhone)) {
    errors.telepon = 'Format nomor telepon tidak valid (gunakan 8–20 digit angka).';
  }

  const cleanEmail = input.email.trim();
  if (!cleanEmail) {
    errors.email = 'Alamat email wajib diisi.';
  } else if (!EMAIL_PATTERN.test(cleanEmail)) {
    errors.email = 'Format alamat email tidak valid.';
  }

  if (!input.jenisMobil.trim()) {
    errors.jenisMobil = 'Silakan pilih jenis armada kendaraan.';
  }

  if (!input.jumlahPenumpang.trim()) {
    errors.jumlahPenumpang = 'Silakan pilih jumlah penumpang.';
  }

  if (!input.tanggal.trim()) {
    errors.tanggal = 'Tanggal penjemputan wajib diisi.';
  } else if (todayIso && input.tanggal < todayIso) {
    errors.tanggal = 'Tanggal penjemputan tidak boleh sebelum hari ini.';
  }

  if (!input.jam.trim()) {
    errors.jam = 'Jam penjemputan wajib diisi.';
  }

  return errors;
}

export interface ContactMessageInput {
  nama: string;
  email: string;
  pesan: string;
}

export function validateContactMessage(input: ContactMessageInput): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.nama.trim()) {
    errors.nama = 'Nama pengirim wajib diisi.';
  }

  const cleanEmail = input.email.trim();
  if (!cleanEmail) {
    errors.email = 'Alamat email wajib diisi.';
  } else if (!EMAIL_PATTERN.test(cleanEmail)) {
    errors.email = 'Format alamat email tidak valid.';
  }

  if (!input.pesan.trim()) {
    errors.pesan = 'Pesan wajib diisi.';
  } else if (input.pesan.trim().length < 10) {
    errors.pesan = 'Pesan minimal terdiri dari 10 karakter.';
  }

  return errors;
}

export function generateBookingReference(serviceId: 'trac' | 'goldenbird', seedDate: Date): string {
  const prefix = serviceId === 'trac' ? 'AYN-TR' : 'AYN-GB';
  const y = String(seedDate.getFullYear()).slice(-2);
  const m = String(seedDate.getMonth() + 1).padStart(2, '0');
  const d = String(seedDate.getDate()).padStart(2, '0');
  const suffix = String((seedDate.getHours() * 3600 + seedDate.getMinutes() * 60 + seedDate.getSeconds()) % 10000).padStart(4, '0');
  return `${prefix}-${y}${m}${d}-${suffix}`;
}
