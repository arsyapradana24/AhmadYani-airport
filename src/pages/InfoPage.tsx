import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone, PlaneLanding, PlaneTakeoff } from 'lucide-react';
import { AirlineStrip } from '../components/AirlineStrip';
import { Breadcrumb } from '../components/Breadcrumb';
import { FidsBoard } from '../components/FidsBoard';
import { AirportPhoto } from '../components/MediaFrame';
import { AIRPORT_PROFILE } from '../data/airport';
import type { FlightDirection } from '../data/flights';
import { TERMINAL_OPERATIONS } from '../data/services';

type TerminalInfoTab = 'keberangkatan' | 'kedatangan' | 'maskapai';

export function InfoPage() {
  const [searchParams] = useSearchParams();
  const arahParam = searchParams.get('arah');
  const queryParam = searchParams.get('q') ?? '';
  const initialDirection: FlightDirection = arahParam === 'arrival' ? 'arrival' : 'departure';

  const [activeTab, setActiveTab] = useState<TerminalInfoTab>(
    arahParam === 'arrival' ? 'kedatangan' : 'keberangkatan',
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      {/* Page Header */}
      <header className="border-b border-[#CBD5E1] pb-6 space-y-3">
        <Breadcrumb
          items={[{ label: 'Beranda', to: '/' }, { label: 'Informasi Penerbangan & Maskapai' }]}
        />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold text-[#0866B3] uppercase">
              Operasional Penerbangan · SRG
            </p>
            <h1 className="mt-1 text-2xl font-bold text-[#0F2438] sm:text-3xl">
              Informasi Penerbangan & Maskapai
            </h1>
          </div>
          <Link
            to="/pemesanan-tiket"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm bg-[#0866B3] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#065392]"
          >
            <span>Pesan Tiket Resmi</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </header>

      {/* Full FIDS Board */}
      <FidsBoard mode="full" initialDirection={initialDirection} initialQuery={queryParam} />

      {/* Terminal Information Tabs */}
      <section aria-label="Informasi Terminal dan Maskapai" className="space-y-6">
        <div
          role="tablist"
          aria-label="Kategori informasi terminal"
          className="flex flex-wrap gap-2 border-b border-[#CBD5E1] pb-3"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'keberangkatan'}
            onClick={() => setActiveTab('keberangkatan')}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-sm px-4 text-sm font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'keberangkatan'
                ? 'bg-[#0866B3] text-white'
                : 'border border-[#CBD5E1] bg-white text-[#4B5E71] hover:text-[#0F2438]'
            }`}
          >
            <PlaneTakeoff className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Terminal Keberangkatan</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'kedatangan'}
            onClick={() => setActiveTab('kedatangan')}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-sm px-4 text-sm font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'kedatangan'
                ? 'bg-[#0866B3] text-white'
                : 'border border-[#CBD5E1] bg-white text-[#4B5E71] hover:text-[#0F2438]'
            }`}
          >
            <PlaneLanding className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Terminal Kedatangan</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'maskapai'}
            onClick={() => setActiveTab('maskapai')}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-sm px-4 text-sm font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'maskapai'
                ? 'bg-[#0866B3] text-white'
                : 'border border-[#CBD5E1] bg-white text-[#4B5E71] hover:text-[#0F2438]'
            }`}
          >
            <span>Direktori & Kontak Maskapai</span>
          </button>
        </div>

        {/* KEBERANGKATAN PANEL */}
        {activeTab === 'keberangkatan' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="border border-[#CBD5E1] bg-white p-6 rounded-sm space-y-4">
                <h2 className="text-lg font-bold text-[#0F2438]">
                  Terminal Keberangkatan (Lantai 2)
                </h2>
                <p className="text-sm leading-relaxed text-[#4B5E71]">
                  {TERMINAL_OPERATIONS.departure.summary}
                </p>

                <dl className="divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
                  {TERMINAL_OPERATIONS.departure.zones.map((z) => (
                    <div
                      key={z.label}
                      className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12"
                    >
                      <dt className="sm:col-span-5 text-sm font-semibold text-[#0F2438]">
                        {z.label}
                      </dt>
                      <dd className="sm:col-span-7 text-sm text-[#4B5E71]">{z.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="border border-[#CBD5E1] bg-white p-6 rounded-sm space-y-4">
                <h3 className="text-base font-bold text-[#0F2438]">
                  Tahapan Proses Check-in
                </h3>
                <ol className="divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
                  {TERMINAL_OPERATIONS.departure.checkInSteps.map((step, idx) => (
                    <li key={step.title} className="flex gap-4 py-3.5">
                      <span className="font-mono text-sm font-semibold tabular-nums text-[#0866B3]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#0F2438]">{step.title}</p>
                        <p className="mt-0.5 text-sm text-[#4B5E71]">{step.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="border border-[#CBD5E1] bg-white p-6 rounded-sm space-y-4">
                <h3 className="text-base font-bold text-[#0F2438]">
                  Fasilitas Area Keberangkatan
                </h3>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#4B5E71]">
                  {TERMINAL_OPERATIONS.departure.facilities.map((fac) => (
                    <li key={fac} className="border-b border-[#E2E8F0] pb-2">
                      {fac}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#CBD5E1] bg-white p-6 rounded-sm space-y-4">
                <h3 className="text-base font-bold text-[#0F2438]">
                  Ketentuan Keamanan & Bagasi
                </h3>
                <div className="space-y-4">
                  {TERMINAL_OPERATIONS.departure.importantNotes.map((note) => (
                    <div key={note.title} className="border-t border-[#E2E8F0] pt-3 first:border-t-0 first:pt-0">
                      <p className="text-sm font-semibold text-[#B42318]">{note.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B5E71]">
                        {note.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* KEDATANGAN PANEL */}
        {activeTab === 'kedatangan' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="border border-[#CBD5E1] bg-white p-6 rounded-sm space-y-4">
                <h2 className="text-lg font-bold text-[#0F2438]">
                  Terminal Kedatangan (Lantai 1)
                </h2>
                <p className="text-sm leading-relaxed text-[#4B5E71]">
                  {TERMINAL_OPERATIONS.arrival.summary}
                </p>

                <dl className="divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
                  {TERMINAL_OPERATIONS.arrival.zones.map((z) => (
                    <div
                      key={z.label}
                      className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12"
                    >
                      <dt className="sm:col-span-5 text-sm font-semibold text-[#0F2438]">
                        {z.label}
                      </dt>
                      <dd className="sm:col-span-7 text-sm text-[#4B5E71]">{z.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="border border-[#CBD5E1] bg-white p-6 rounded-sm space-y-4">
                <h3 className="text-base font-bold text-[#0F2438]">
                  Transportasi Lanjutan dari Bandara
                </h3>
                <dl className="divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
                  {TERMINAL_OPERATIONS.arrival.groundTransportSummary.map((item) => (
                    <div
                      key={item.mode}
                      className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12"
                    >
                      <dt className="sm:col-span-4 text-sm font-semibold text-[#0F2438]">
                        {item.mode}
                      </dt>
                      <dd className="sm:col-span-8 text-sm text-[#4B5E71]">{item.detail}</dd>
                    </div>
                  ))}
                </dl>
                <Link
                  to="/layanan"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0866B3] hover:underline"
                >
                  <span>Lihat Tarif Parkir & Transportasi Lengkap</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#CBD5E1] bg-white p-6 rounded-sm space-y-4">
                <h3 className="text-base font-bold text-[#0F2438]">
                  Fasilitas Area Kedatangan
                </h3>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#4B5E71]">
                  {TERMINAL_OPERATIONS.arrival.facilities.map((fac) => (
                    <li key={fac} className="border-b border-[#E2E8F0] pb-2">
                      {fac}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* MASKAPAI PANEL */}
        {activeTab === 'maskapai' && (
          <div className="space-y-8">
            <AirlineStrip showDetails />
          </div>
        )}
      </section>

      {/* Operational Contact Strip */}
      <section className="border-t border-[#CBD5E1] pt-10">
        <div className="grid grid-cols-1 gap-8 border border-[#CBD5E1] bg-white p-6 rounded-sm lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <AirportPhoto
              src={AIRPORT_PROFILE.photos.contact}
              alt="Meja informasi operasional Bandara Ahmad Yani Semarang"
              aspectClass="aspect-[16/10]"
              wayfindingCode="KONTAK OPERASIONAL"
              caption="Layanan Informasi Penumpang SRG"
            />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-xl font-bold text-[#0F2438]">
              Kontak Operasional & Informasi Penumpang
            </h2>
            <p className="text-sm text-[#4B5E71]">
              Hubungi meja informasi resmi bandara atau layanan 24 jam InJourney Airports untuk
              bantuan jadwal penerbangan dan pendampingan penumpang.
            </p>
            <div className="grid grid-cols-1 gap-4 border-t border-[#E2E8F0] pt-4 sm:grid-cols-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0866B3]" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[#4B5E71]">Alamat</span>
                  <span className="font-medium text-[#0F2438]">{AIRPORT_PROFILE.address}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0866B3]" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[#4B5E71]">Telepon / 24 Jam</span>
                  <span className="font-mono font-medium tabular-nums text-[#0F2438]">
                    {AIRPORT_PROFILE.phone}
                  </span>
                  <span className="block font-mono text-xs text-[#4B5E71]">
                    {AIRPORT_PROFILE.emergencyCarePhone}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#0866B3]" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[#4B5E71]">Email</span>
                  <span className="font-medium text-[#0F2438] break-all">
                    {AIRPORT_PROFILE.email}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
