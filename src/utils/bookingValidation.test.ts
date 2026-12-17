import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateBookingReference,
  validateContactMessage,
  validateSpecialBooking,
} from './bookingValidation';

test('validateSpecialBooking rejects empty or invalid fields with Indonesian messages', () => {
  const errors = validateSpecialBooking(
    {
      serviceId: 'trac',
      nama: '',
      telepon: '123',
      email: 'bukan-email',
      jenisMobil: '',
      jumlahPenumpang: '',
      tanggal: '2026-01-01',
      jam: '',
      noPenerbangan: '',
      catatan: '',
    },
    '2026-12-17',
  );

  assert.ok(errors.nama);
  assert.ok(errors.telepon);
  assert.ok(errors.email);
  assert.ok(errors.jenisMobil);
  assert.ok(errors.jumlahPenumpang);
  assert.ok(errors.tanggal);
  assert.ok(errors.jam);
});

test('validateSpecialBooking accepts valid booking payload', () => {
  const errors = validateSpecialBooking(
    {
      serviceId: 'goldenbird',
      nama: 'Budi Santoso',
      telepon: '081234567890',
      email: 'budi@example.com',
      jenisMobil: 'Kijang Innova',
      jumlahPenumpang: '3',
      tanggal: '2026-12-20',
      jam: '14:30',
      noPenerbangan: 'GA 233',
      catatan: 'Jemput di pintu kedatangan domestik',
    },
    '2026-12-17',
  );

  assert.deepEqual(errors, {});
});

test('validateContactMessage enforces valid name, email, and message length', () => {
  const invalid = validateContactMessage({ nama: '', email: 'x', pesan: 'halo' });
  assert.ok(invalid.nama);
  assert.ok(invalid.email);
  assert.ok(invalid.pesan);

  const valid = validateContactMessage({
    nama: 'Siti Rahma',
    email: 'siti@example.co.id',
    pesan: 'Mohon informasi jadwal keberangkatan rute Semarang ke Singapura.',
  });
  assert.deepEqual(valid, {});
});

test('generateBookingReference formats prefix and date deterministically', () => {
  const refTrac = generateBookingReference('trac', new Date('2026-12-17T08:15:30'));
  assert.match(refTrac, /^AYN-TR-261217-\d{4}$/);

  const refGb = generateBookingReference('goldenbird', new Date('2026-12-17T08:15:30'));
  assert.match(refGb, /^AYN-GB-261217-\d{4}$/);
});
