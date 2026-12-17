import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Bus, Car, Clock, ParkingSquare, Utensils } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import {
  PARKING_SERVICE,
  PASSENGER_UTILITIES,
  PUBLIC_TRANSPORT_FEATURES,
  PUBLIC_TRANSPORT_OPTIONS,
  SPECIAL_FLEET_SERVICES,
} from '../data/services';

type ServiceSectionTab = 'semua' | 'parkir' | 'transportasi' | 'khusus' | 'utilitas';

export function LayananPage() {
  const [selectedSection, setSelectedSection] = useState<ServiceSectionTab>('semua');

  const showSection = (id: Exclude<ServiceSectionTab, 'semua'>) =>
    selectedSection === 'semua' || selectedSection === id;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <header className="border-b border-[#CBD5E1] pb-6 space-y-4">
        <Breadcrumb items={[{ label: 'Beranda', to: '/' }, { label: 'Layanan & Fasilitas' }]} />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold text-[#0866B3] uppercase">
              Fasilitas & Aksesibilitas · SRG
            </p>
            <h1 className="mt-1 text-2xl font-bold text-[#0F2438] sm:text-3xl">
              Layanan & Fasilitas Bandara
            </h1>
            <p className="mt-1 text-sm text-[#4B5E71]">
              Informasi tarif parkir, transportasi publik, layanan armada khusus, dan utilitas
              penumpang di Bandara Ahmad Yani Semarang.
            </p>
          </div>
          <Link
            to="/pemesanan-khusus"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#0866B3] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#065392]"
          >
            <span>Pesan Layanan Khusus</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>

        {/* Filter Navigation Tabs */}
        <nav aria-label="Kategori layanan bandara" className="flex flex-wrap gap-2 pt-2">
          {(
            [
              { id: 'semua', label: 'Semua Layanan' },
              { id: 'parkir', label: 'Parkir Bandara' },
              { id: 'transportasi', label: 'Transportasi Publik' },
              { id: 'khusus', label: 'Transportasi Khusus' },
              { id: 'utilitas', label: 'Utilitas & Area Tunggu' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedSection(tab.id)}
              className={`min-h-[40px] rounded-sm px-3.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedSection === tab.id
                  ? 'bg-[#0866B3] text-white'
                  : 'border border-[#CBD5E1] bg-white text-[#4B5E71] hover:text-[#0F2438]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      {/* 1. LAYANAN PARKIR BANDARA */}
      {showSection('parkir') && (
        <section
          id="parkir"
          aria-labelledby="heading-parkir"
          className="border-b border-[#CBD5E1] pb-10 space-y-8"
        >
          <div className="flex items-start gap-3">
            <ParkingSquare
              className="mt-1 h-5 w-5 shrink-0 text-[#0866B3]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <div>
              <h2 id="heading-parkir" className="text-xl font-bold text-[#0F2438]">
                Layanan Parkir Bandara
              </h2>
              <p className="mt-1 text-sm text-[#4B5E71]">
                Fasilitas parkir kendaraan dengan sistem pembayaran nontunai dan pemantauan 24 jam.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Editorial 2-Column Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="border border-[#CBD5E1] bg-white p-5 rounded-sm space-y-3">
                <h3 className="text-sm font-bold text-[#0F2438]">Area Parkir</h3>
                <dl className="divide-y divide-[#E2E8F0]">
                  {PARKING_SERVICE.areas.map((area) => (
                    <div key={area.name} className="py-2.5 first:pt-0 last:pb-0">
                      <dt className="text-sm font-semibold text-[#0F2438]">{area.name}</dt>
                      <dd className="text-xs text-[#4B5E71]">{area.desc}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="border border-[#CBD5E1] bg-white p-5 rounded-sm space-y-3">
                <h3 className="text-sm font-bold text-[#0F2438]">Sistem Pembayaran & Fasilitas</h3>
                <ul className="space-y-1.5 text-sm text-[#4B5E71]">
                  {PARKING_SERVICE.paymentMethods.map((method) => (
                    <li key={method} className="border-b border-[#E2E8F0] pb-1.5 last:border-b-0">
                      {method}
                    </li>
                  ))}
                </ul>
                <div className="border-t border-[#CBD5E1] pt-3">
                  <p className="font-mono text-xs font-semibold text-[#0866B3]">
                    Dukungan Keamanan Parkir
                  </p>
                  <ul className="mt-2 grid grid-cols-1 gap-1.5 text-xs text-[#4B5E71] sm:grid-cols-2">
                    {PARKING_SERVICE.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Parking Rate Table */}
            <div className="lg:col-span-7">
              <div className="border border-[#CBD5E1] bg-white rounded-sm overflow-hidden">
                <div className="border-b border-[#E2E8F0] bg-[#F4F6F8] px-5 py-3">
                  <h3 className="text-sm font-bold text-[#0F2438]">Tarif Parkir Resmi</h3>
                </div>
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] bg-white text-xs font-semibold text-[#4B5E71]">
                      <th scope="col" className="px-5 py-3">
                        Jenis Kendaraan
                      </th>
                      <th scope="col" className="px-4 py-3">
                        Tarif Masuk
                      </th>
                      <th scope="col" className="px-5 py-3 text-right">
                        Tarif Progresif
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {PARKING_SERVICE.rates.map((rate) => (
                      <tr key={rate.vehicleType} className="hover:bg-[#F4F6F8]/60">
                        <td className="px-5 py-3.5 font-medium text-[#0F2438]">
                          {rate.vehicleType}
                        </td>
                        <td className="px-4 py-3.5 font-mono font-semibold tabular-nums text-[#0866B3]">
                          {rate.entryFee}
                        </td>
                        <td className="px-5 py-3.5 text-right font-mono font-semibold tabular-nums text-[#0F2438]">
                          {rate.progressiveFee}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. TRANSPORTASI PUBLIK */}
      {showSection('transportasi') && (
        <section
          id="transportasi-publik"
          aria-labelledby="heading-transport"
          className="border-b border-[#CBD5E1] pb-10 space-y-6"
        >
          <div className="flex items-start gap-3">
            <Bus
              className="mt-1 h-5 w-5 shrink-0 text-[#0866B3]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <div>
              <h2 id="heading-transport" className="text-xl font-bold text-[#0F2438]">
                Layanan Transportasi Publik
              </h2>
              <p className="mt-1 text-sm text-[#4B5E71]">
                Akses angkutan umum terintegrasi dari area terminal kedatangan menuju Kota Semarang
                dan sekitarnya.
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#CBD5E1] border border-[#CBD5E1] bg-white rounded-sm">
            {PUBLIC_TRANSPORT_OPTIONS.map((opt) => (
              <div
                key={opt.id}
                className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-12 sm:items-center"
              >
                <div className="sm:col-span-5">
                  <h3 className="text-base font-bold text-[#0F2438]">{opt.name}</h3>
                  <p className="mt-1 text-sm text-[#4B5E71]">{opt.description}</p>
                </div>
                <div className="sm:col-span-4 space-y-1 text-xs text-[#4B5E71]">
                  <p className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#0F2438]">
                    <Clock className="h-3.5 w-3.5 text-[#0866B3]" strokeWidth={1.75} aria-hidden="true" />
                    <span>{opt.hours}</span>
                  </p>
                  <p>{opt.pickupNote}</p>
                </div>
                <div className="sm:col-span-3 sm:text-right">
                  <a
                    href={opt.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#CBD5E1] px-3.5 text-xs font-semibold text-[#0866B3] hover:border-[#0866B3] hover:bg-[#F4F6F8]"
                  >
                    <span>Situs Operator</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs text-[#4B5E71]">
            {PUBLIC_TRANSPORT_FEATURES.map((feat) => (
              <div
                key={feat}
                className="border border-[#E2E8F0] bg-white px-4 py-3 rounded-sm font-medium text-[#0F2438]"
              >
                {feat}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. TRANSPORTASI KHUSUS */}
      {showSection('khusus') && (
        <section
          id="transportasi-khusus"
          aria-labelledby="heading-khusus"
          className="border-b border-[#CBD5E1] pb-10 space-y-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-start gap-3">
              <Car
                className="mt-1 h-5 w-5 shrink-0 text-[#0866B3]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <div>
                <h2 id="heading-khusus" className="text-xl font-bold text-[#0F2438]">
                  Layanan Transportasi Khusus
                </h2>
                <p className="mt-1 text-sm text-[#4B5E71]">
                  Layanan sewa armada dengan pengemudi berpengalaman melalui operator resmi bandara.
                </p>
              </div>
            </div>
            <Link
              to="/pemesanan-khusus"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm bg-[#0866B3] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#065392]"
            >
              <span>Buka Formulir Pemesanan Khusus</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SPECIAL_FLEET_SERVICES.map((fleet) => (
              <article
                key={fleet.id}
                className="flex flex-col justify-between border border-[#CBD5E1] bg-white p-6 rounded-sm space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                    <h3 className="text-lg font-bold text-[#0F2438]">{fleet.name}</h3>
                    <span className="font-mono text-xs font-semibold text-[#0866B3]">
                      {fleet.startingPriceLabel}
                    </span>
                  </div>
                  <p className="text-sm text-[#4B5E71]">{fleet.shortDesc}</p>
                  <ul className="space-y-2 text-sm text-[#0F2438]">
                    {fleet.highlights.map((h) => (
                      <li key={h} className="border-b border-[#E2E8F0] pb-1.5 last:border-b-0">
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Link
                    to={`/pemesanan-khusus?layanan=${fleet.id}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#0866B3] px-4 text-xs font-semibold text-[#0866B3] hover:bg-[#0866B3] hover:text-white transition-colors"
                  >
                    <span>Pesan {fleet.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 4. AREA TUNGGU & UTILITAS PENUMPANG */}
      {showSection('utilitas') && (
        <section id="utilitas" aria-labelledby="heading-utilitas" className="space-y-6">
          <div className="flex items-start gap-3">
            <Utensils
              className="mt-1 h-5 w-5 shrink-0 text-[#0866B3]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <div>
              <h2 id="heading-utilitas" className="text-xl font-bold text-[#0F2438]">
                Area Tunggu, Komersial, & Utilitas Penumpang
              </h2>
              <p className="mt-1 text-sm text-[#4B5E71]">
                Fasilitas penunjang kenyamanan di lantai kedatangan dan ruang tunggu keberangkatan.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-0 border-t border-[#CBD5E1] md:grid-cols-2">
            {PASSENGER_UTILITIES.map((util) => (
              <div
                key={util.name}
                className="border-b border-[#CBD5E1] py-5"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-sm font-bold text-[#0F2438]">{util.name}</h3>
                  <span className="font-mono text-xs text-[#0866B3] shrink-0">{util.location}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B5E71]">{util.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
