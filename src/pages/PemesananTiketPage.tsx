import { ArrowUpRight, Info } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { AirlineLogo } from '../components/MediaFrame';
import { AIRLINES, TRAVELOKA_SRG_URL } from '../data/airlines';

export function PemesananTiketPage() {
  const domestic = AIRLINES.filter((a) => a.group === 'domestic');
  const international = AIRLINES.filter((a) => a.group === 'international');

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <header className="border-b border-[#CBD5E1] pb-6 space-y-3">
        <Breadcrumb items={[{ label: 'Beranda', to: '/' }, { label: 'Pemesanan Tiket Resmi' }]} />
        <div>
          <p className="font-mono text-xs font-semibold text-[#0866B3] uppercase">
            Portal Maskapai · SRG
          </p>
          <h1 className="mt-1 text-2xl font-bold text-[#0F2438] sm:text-3xl">
            Pemesanan Tiket Penerbangan Resmi
          </h1>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#4B5E71]">
            Bandara Internasional Jenderal Ahmad Yani tidak melakukan penjualan tiket secara
            langsung. Pilih maskapai di bawah ini untuk menuju kanal pemesanan resmi masing-masing
            operator.
          </p>
        </div>
      </header>

      {/* Transparency Notice */}
      <div className="flex flex-col gap-4 border border-[#CBD5E1] bg-white p-5 rounded-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#0866B3]" strokeWidth={1.75} aria-hidden="true" />
          <div className="text-sm">
            <p className="font-semibold text-[#0F2438]">
              Bandingkan Rute dari Bandara Ahmad Yani (SRG)
            </p>
            <p className="mt-0.5 text-xs text-[#4B5E71]">
              Tautan berikut mengarahkan langsung ke situs resmi maskapai atau agregator tiket mitra.
            </p>
          </div>
        </div>
        <a
          href={TRAVELOKA_SRG_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-sm bg-[#0866B3] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#065392]"
        >
          <span>Lihat Rute SRG di Mitra Resmi</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>

      {/* Domestic Airlines */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-[#CBD5E1] pb-2">
          <h2 className="text-lg font-bold text-[#0F2438]">
            Maskapai Domestik
          </h2>
          <span className="font-mono text-xs text-[#4B5E71] tabular-nums">
            {domestic.length} operator
          </span>
        </div>

        <div className="divide-y divide-[#CBD5E1] border border-[#CBD5E1] bg-white rounded-sm">
          {domestic.map((airline) => (
            <div
              key={airline.id}
              className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-12 sm:items-center"
            >
              <div className="sm:col-span-5 flex items-center gap-4">
                <AirlineLogo
                  src={airline.logoPath}
                  name={airline.name}
                  code={airline.code}
                  className="h-14 w-20 shrink-0"
                />
                <div>
                  <h3 className="text-base font-bold text-[#0F2438]">{airline.name}</h3>
                  <p className="text-xs text-[#4B5E71]">{airline.description}</p>
                </div>
              </div>

              <div className="sm:col-span-4 space-y-1 text-xs">
                <p className="text-[#4B5E71]">
                  Rute dari SRG:{' '}
                  <span className="font-medium text-[#0F2438]">
                    {airline.routesFromSrg.join(', ')}
                  </span>
                </p>
                <p className="font-mono text-[#4B5E71] tabular-nums">
                  Layanan Pelanggan: {airline.phone}
                </p>
              </div>

              <div className="sm:col-span-3 sm:text-right">
                <a
                  href={airline.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#0866B3] px-4 text-xs font-semibold text-[#0866B3] transition-colors hover:bg-[#0866B3] hover:text-white"
                >
                  <span>Situs Resmi {airline.code}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* International Airlines */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between border-b border-[#CBD5E1] pb-2">
          <h2 className="text-lg font-bold text-[#0F2438]">
            Maskapai Internasional
          </h2>
          <span className="font-mono text-xs text-[#4B5E71] tabular-nums">
            {international.length} operator
          </span>
        </div>

        <div className="divide-y divide-[#CBD5E1] border border-[#CBD5E1] bg-white rounded-sm">
          {international.map((airline) => (
            <div
              key={airline.id}
              className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-12 sm:items-center"
            >
              <div className="sm:col-span-5 flex items-center gap-4">
                <AirlineLogo
                  src={airline.logoPath}
                  name={airline.name}
                  code={airline.code}
                  className="h-14 w-20 shrink-0"
                />
                <div>
                  <h3 className="text-base font-bold text-[#0F2438]">{airline.name}</h3>
                  <p className="text-xs text-[#4B5E71]">{airline.description}</p>
                </div>
              </div>

              <div className="sm:col-span-4 space-y-1 text-xs">
                <p className="text-[#4B5E71]">
                  Rute dari SRG:{' '}
                  <span className="font-medium text-[#0F2438]">
                    {airline.routesFromSrg.join(', ')}
                  </span>
                </p>
                <p className="font-mono text-[#4B5E71] tabular-nums">
                  Layanan Pelanggan: {airline.phone}
                </p>
              </div>

              <div className="sm:col-span-3 sm:text-right">
                <a
                  href={airline.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#0866B3] px-4 text-xs font-semibold text-[#0866B3] transition-colors hover:bg-[#0866B3] hover:text-white"
                >
                  <span>Situs Resmi {airline.code}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
