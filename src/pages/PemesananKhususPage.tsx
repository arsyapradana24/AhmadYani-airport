import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info, Phone } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { AIRPORT_PROFILE } from '../data/airport';
import { SPECIAL_FLEET_SERVICES } from '../data/services';
import {
  generateBookingReference,
  validateSpecialBooking,
  type SpecialBookingInput,
  type ValidationErrors,
} from '../utils/bookingValidation';

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

interface BookingReceipt {
  referenceCode: string;
  serviceName: string;
  startingPriceLabel: string;
  payload: SpecialBookingInput;
}

export function PemesananKhususPage() {
  const [searchParams] = useSearchParams();
  const initialServiceParam = searchParams.get('layanan');
  const initialServiceId: 'trac' | 'goldenbird' =
    initialServiceParam === 'goldenbird' ? 'goldenbird' : 'trac';

  const [form, setForm] = useState<SpecialBookingInput>({
    serviceId: initialServiceId,
    nama: '',
    telepon: '',
    email: '',
    jenisMobil: '',
    jumlahPenumpang: '1',
    tanggal: '',
    jam: '',
    noPenerbangan: '',
    catatan: '',
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const selectedService =
    SPECIAL_FLEET_SERVICES.find((s) => s.id === form.serviceId) ?? SPECIAL_FLEET_SERVICES[0];

  useEffect(() => {
    if (initialServiceParam === 'trac' || initialServiceParam === 'goldenbird') {
      setForm((prev) => ({
        ...prev,
        serviceId: initialServiceParam,
        jenisMobil: '',
      }));
    }
  }, [initialServiceParam]);

  function handleServiceSelect(serviceId: 'trac' | 'goldenbird') {
    setForm((prev) => ({
      ...prev,
      serviceId,
      jenisMobil: '',
      jumlahPenumpang: '1',
    }));
    setErrors((prev) => ({ ...prev, jenisMobil: '' }));
  }

  function updateField<K extends keyof SpecialBookingInput>(
    field: K,
    value: SpecialBookingInput[K],
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const todayIso = getTodayIso();
    const validationErrors = validateSpecialBooking(form, todayIso);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      const refCode = generateBookingReference(form.serviceId, new Date());
      setReceipt({
        referenceCode: refCode,
        serviceName: selectedService.name,
        startingPriceLabel: selectedService.startingPriceLabel,
        payload: { ...form },
      });
    }
  }

  function handleReset() {
    setReceipt(null);
    setErrors({});
    setForm({
      serviceId: form.serviceId,
      nama: '',
      telepon: '',
      email: '',
      jenisMobil: '',
      jumlahPenumpang: '1',
      tanggal: '',
      jam: '',
      noPenerbangan: '',
      catatan: '',
    });
  }

  const passengerOptions = Array.from({ length: selectedService.maxPassengers }, (_, i) => i + 1);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <header className="border-b border-[#CBD5E1] pb-6 space-y-3">
        <Breadcrumb
          items={[
            { label: 'Beranda', to: '/' },
            { label: 'Layanan', to: '/layanan' },
            { label: 'Pemesanan Layanan Khusus' },
          ]}
        />
        <div>
          <p className="font-mono text-xs font-semibold text-[#0866B3] uppercase">
            Transportasi Khusus · SRG
          </p>
          <h1 className="mt-1 text-2xl font-bold text-[#0F2438] sm:text-3xl">
            Pemesanan Layanan Khusus Bandara
          </h1>
          <p className="mt-1 text-sm text-[#4B5E71]">
            Formulir permintaan armada transportasi khusus resmi TRAC dan Golden Bird di Bandara
            Internasional Jenderal Ahmad Yani Semarang.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Service Selection */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="border border-[#CBD5E1] bg-white p-5 rounded-sm space-y-4">
            <h2 className="text-base font-bold text-[#0F2438]">Pilih Penyedia Layanan</h2>

            <div role="radiogroup" aria-label="Pilih penyedia transportasi khusus" className="space-y-3">
              {SPECIAL_FLEET_SERVICES.map((service) => {
                const isSelected = form.serviceId === service.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleServiceSelect(service.id)}
                    className={`w-full border p-4 text-left rounded-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0866B3] ${
                      isSelected
                        ? 'border-[#0866B3] bg-[#F4F6F8]'
                        : 'border-[#CBD5E1] bg-white hover:border-[#4B5E71]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#0F2438]">{service.name}</span>
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isSelected ? 'text-[#0866B3]' : 'text-[#4B5E71]'
                        }`}
                      >
                        {isSelected ? 'Dipilih' : 'Pilih'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#4B5E71]">{service.shortDesc}</p>
                    <p className="mt-2 font-mono text-xs font-semibold text-[#0866B3]">
                      {service.startingPriceLabel}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="border-t border-[#E2E8F0] pt-4 text-xs text-[#4B5E71] space-y-2">
              <p className="font-semibold text-[#0F2438]">Pusat Bantuan Bandara</p>
              <p className="flex items-center gap-2 font-mono tabular-nums">
                <Phone className="h-3.5 w-3.5 text-[#0866B3]" strokeWidth={1.75} aria-hidden="true" />
                <span>{AIRPORT_PROFILE.phone}</span>
              </p>
              <p>{AIRPORT_PROFILE.email}</p>
            </div>
          </div>
        </aside>

        {/* Right Column: Form or Confirmation Summary */}
        <section className="lg:col-span-8">
          {receipt ? (
            <div
              role="status"
              className="border border-[#18794E] bg-white p-6 sm:p-8 rounded-sm space-y-6"
            >
              <div className="flex items-start gap-3 border-b border-[#E2E8F0] pb-5">
                <CheckCircle2
                  className="mt-0.5 h-6 w-6 shrink-0 text-[#18794E]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-xs font-semibold text-[#18794E] uppercase">
                    Ringkasan Pengajuan Tercatat
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-[#0F2438]">
                    Nomor Referensi: <span className="font-mono">{receipt.referenceCode}</span>
                  </h2>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
                <div className="border-b border-[#E2E8F0] pb-2.5">
                  <dt className="text-xs text-[#4B5E71]">Penyedia Layanan</dt>
                  <dd className="font-semibold text-[#0F2438]">
                    {receipt.serviceName} ({receipt.startingPriceLabel})
                  </dd>
                </div>
                <div className="border-b border-[#E2E8F0] pb-2.5">
                  <dt className="text-xs text-[#4B5E71]">Armada & Penumpang</dt>
                  <dd className="font-semibold text-[#0F2438]">
                    {receipt.payload.jenisMobil} · {receipt.payload.jumlahPenumpang} orang
                  </dd>
                </div>
                <div className="border-b border-[#E2E8F0] pb-2.5">
                  <dt className="text-xs text-[#4B5E71]">Nama Pemohon</dt>
                  <dd className="font-semibold text-[#0F2438]">{receipt.payload.nama}</dd>
                </div>
                <div className="border-b border-[#E2E8F0] pb-2.5">
                  <dt className="text-xs text-[#4B5E71]">Kontak</dt>
                  <dd className="font-mono text-xs font-medium text-[#0F2438]">
                    {receipt.payload.telepon} · {receipt.payload.email}
                  </dd>
                </div>
                <div className="border-b border-[#E2E8F0] pb-2.5">
                  <dt className="text-xs text-[#4B5E71]">Jadwal Penjemputan</dt>
                  <dd className="font-mono font-semibold tabular-nums text-[#0F2438]">
                    {receipt.payload.tanggal} · {receipt.payload.jam} WIB
                  </dd>
                </div>
                <div className="border-b border-[#E2E8F0] pb-2.5">
                  <dt className="text-xs text-[#4B5E71]">Nomor Penerbangan</dt>
                  <dd className="font-mono text-[#0F2438]">
                    {receipt.payload.noPenerbangan.trim() || 'Tidak dicantumkan'}
                  </dd>
                </div>
              </dl>

              {receipt.payload.catatan.trim() && (
                <div className="border border-[#E2E8F0] bg-[#F4F6F8] p-4 rounded-sm text-sm">
                  <p className="text-xs font-semibold text-[#4B5E71]">Catatan Tambahan</p>
                  <p className="mt-1 text-[#0F2438]">{receipt.payload.catatan}</p>
                </div>
              )}

              <div className="flex items-start gap-2.5 border border-[#CBD5E1] bg-[#F4F6F8] p-4 rounded-sm text-xs leading-relaxed text-[#4B5E71]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0866B3]" strokeWidth={1.75} aria-hidden="true" />
                <p>
                  <strong>Catatan Transparansi:</strong> Konfirmasi ini merupakan simulasi
                  antarmuka (frontend) tanpa pengiriman ke backend server. Untuk pemesanan resmi di
                  lapangan, silakan menghubungi konter layanan bandara atau {AIRPORT_PROFILE.phone}.
                </p>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[44px] items-center rounded-sm border border-[#0866B3] px-5 text-sm font-semibold text-[#0866B3] hover:bg-[#0866B3] hover:text-white transition-colors"
              >
                Buat Pemesanan Baru
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#CBD5E1] bg-white p-6 sm:p-8 rounded-sm space-y-8"
            >
              {/* Selected Plan Summary */}
              <div className="flex flex-col gap-2 border border-[#CBD5E1] bg-[#F4F6F8] p-4 rounded-sm sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#0866B3]">
                    Layanan Terpilih: {selectedService.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#4B5E71]">
                    Rentang tarif resmi: {selectedService.priceRange}
                  </p>
                </div>
                <span className="font-mono text-sm font-bold text-[#0F2438]">
                  {selectedService.startingPriceLabel}
                </span>
              </div>

              {/* Section 01: Data Pemohon */}
              <fieldset className="space-y-4">
                <legend className="border-b border-[#E2E8F0] pb-2 text-base font-bold text-[#0F2438] w-full">
                  01. Data Pemohon
                </legend>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-nama"
                      className="block text-sm font-semibold text-[#0F2438]"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="booking-nama"
                      type="text"
                      value={form.nama}
                      onChange={(e) => updateField('nama', e.target.value)}
                      aria-invalid={Boolean(errors.nama)}
                      placeholder="Masukkan nama lengkap Anda"
                      className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#CBD5E1] bg-[#F4F6F8] px-3.5 text-sm text-[#0F2438] focus:border-[#0866B3] focus:bg-white focus:outline-none"
                    />
                    {errors.nama && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#B42318]">
                        {errors.nama}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-telepon"
                      className="block text-sm font-semibold text-[#0F2438]"
                    >
                      Nomor Telepon / WhatsApp
                    </label>
                    <input
                      id="booking-telepon"
                      type="tel"
                      value={form.telepon}
                      onChange={(e) => updateField('telepon', e.target.value)}
                      aria-invalid={Boolean(errors.telepon)}
                      placeholder="Contoh: 081234567890"
                      className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#CBD5E1] bg-[#F4F6F8] px-3.5 text-sm text-[#0F2438] focus:border-[#0866B3] focus:bg-white focus:outline-none"
                    />
                    {errors.telepon && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#B42318]">
                        {errors.telepon}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-sm font-semibold text-[#0F2438]"
                  >
                    Alamat Email
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="nama@domain.com"
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#CBD5E1] bg-[#F4F6F8] px-3.5 text-sm text-[#0F2438] focus:border-[#0866B3] focus:bg-white focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs font-medium text-[#B42318]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </fieldset>

              {/* Section 02: Detail Armada */}
              <fieldset className="space-y-4">
                <legend className="border-b border-[#E2E8F0] pb-2 text-base font-bold text-[#0F2438] w-full">
                  02. Detail Armada {selectedService.name}
                </legend>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-mobil"
                      className="block text-sm font-semibold text-[#0F2438]"
                    >
                      Jenis Mobil
                    </label>
                    <select
                      id="booking-mobil"
                      value={form.jenisMobil}
                      onChange={(e) => updateField('jenisMobil', e.target.value)}
                      aria-invalid={Boolean(errors.jenisMobil)}
                      className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#CBD5E1] bg-[#F4F6F8] px-3.5 text-sm text-[#0F2438] focus:border-[#0866B3] focus:bg-white focus:outline-none"
                    >
                      <option value="">Pilih Jenis Mobil</option>
                      {selectedService.vehicles.map((vehicle) => (
                        <option key={vehicle} value={vehicle}>
                          {vehicle}
                        </option>
                      ))}
                    </select>
                    {errors.jenisMobil && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#B42318]">
                        {errors.jenisMobil}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-penumpang"
                      className="block text-sm font-semibold text-[#0F2438]"
                    >
                      Jumlah Penumpang
                    </label>
                    <select
                      id="booking-penumpang"
                      value={form.jumlahPenumpang}
                      onChange={(e) => updateField('jumlahPenumpang', e.target.value)}
                      aria-invalid={Boolean(errors.jumlahPenumpang)}
                      className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#CBD5E1] bg-[#F4F6F8] px-3.5 text-sm text-[#0F2438] focus:border-[#0866B3] focus:bg-white focus:outline-none"
                    >
                      {passengerOptions.map((count) => (
                        <option key={count} value={String(count)}>
                          {count === 8 && selectedService.id === 'trac'
                            ? '8 Orang atau lebih'
                            : `${count} Orang`}
                        </option>
                      ))}
                    </select>
                    {errors.jumlahPenumpang && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#B42318]">
                        {errors.jumlahPenumpang}
                      </p>
                    )}
                  </div>
                </div>
              </fieldset>

              {/* Section 03: Jadwal & Detail Penerbangan */}
              <fieldset className="space-y-4">
                <legend className="border-b border-[#E2E8F0] pb-2 text-base font-bold text-[#0F2438] w-full">
                  03. Jadwal & Detail Penerbangan
                </legend>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-tanggal"
                      className="block text-sm font-semibold text-[#0F2438]"
                    >
                      Tanggal Penjemputan
                    </label>
                    <input
                      id="booking-tanggal"
                      type="date"
                      min={getTodayIso()}
                      value={form.tanggal}
                      onChange={(e) => updateField('tanggal', e.target.value)}
                      aria-invalid={Boolean(errors.tanggal)}
                      className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#CBD5E1] bg-[#F4F6F8] px-3.5 font-mono text-sm text-[#0F2438] focus:border-[#0866B3] focus:bg-white focus:outline-none"
                    />
                    {errors.tanggal && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#B42318]">
                        {errors.tanggal}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-jam"
                      className="block text-sm font-semibold text-[#0F2438]"
                    >
                      Jam Penjemputan (WIB)
                    </label>
                    <input
                      id="booking-jam"
                      type="time"
                      value={form.jam}
                      onChange={(e) => updateField('jam', e.target.value)}
                      aria-invalid={Boolean(errors.jam)}
                      className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#CBD5E1] bg-[#F4F6F8] px-3.5 font-mono text-sm text-[#0F2438] focus:border-[#0866B3] focus:bg-white focus:outline-none"
                    />
                    {errors.jam && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#B42318]">
                        {errors.jam}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-flight"
                    className="block text-sm font-semibold text-[#0F2438]"
                  >
                    Nomor Penerbangan (Opsional)
                  </label>
                  <input
                    id="booking-flight"
                    type="text"
                    value={form.noPenerbangan}
                    onChange={(e) => updateField('noPenerbangan', e.target.value)}
                    placeholder="Contoh: GA 233"
                    className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#CBD5E1] bg-[#F4F6F8] px-3.5 font-mono text-sm text-[#0F2438] focus:border-[#0866B3] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-catatan"
                    className="block text-sm font-semibold text-[#0F2438]"
                  >
                    Catatan Kebutuhan Khusus (Opsional)
                  </label>
                  <textarea
                    id="booking-catatan"
                    rows={3}
                    value={form.catatan}
                    onChange={(e) => updateField('catatan', e.target.value)}
                    placeholder="Tuliskan kebutuhan kursi roda, pendampingan lansia, atau informasi penjemputan..."
                    className="mt-1.5 w-full rounded-sm border border-[#CBD5E1] bg-[#F4F6F8] p-3.5 text-sm text-[#0F2438] focus:border-[#0866B3] focus:bg-white focus:outline-none"
                  />
                </div>
              </fieldset>

              <div className="flex flex-col gap-3 border-t border-[#E2E8F0] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#4B5E71]">
                  Simulasi pengajuan layanan khusus di antarmuka web.
                </p>
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#0866B3] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#065392] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2438]"
                >
                  <span>Kirim Pemesanan</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
