import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  PlaneLanding,
  PlaneTakeoff,
  Search,
} from 'lucide-react';
import type { AirlineGroup } from '../data/airlines';
import { ILLUSTRATIVE_FLIGHTS, type FlightDirection, type FlightStatus } from '../data/flights';
import { filterFlights, getFlightStatusTone, summarizeFlights } from '../utils/flightFilters';

interface FidsBoardProps {
  mode: 'compact' | 'full';
  initialDirection?: FlightDirection;
  initialQuery?: string;
}

function StatusLabel({ status }: { status: FlightStatus }) {
  const tone = getFlightStatusTone(status);
  const labelMap: Record<FlightStatus, string> = {
    'On Time': 'Tepat Waktu',
    Boarding: 'Boarding',
    Delayed: 'Tertunda',
    Cancelled: 'Dibatalkan',
    Scheduled: 'Terjadwal',
    Departed: 'Berangkat',
    Landed: 'Mendarat',
  };

  const colorClass =
    tone === 'ok'
      ? 'text-[#18794E]'
      : tone === 'warn'
        ? 'text-[#B42318]'
        : 'text-[#4B5E71]';

  return (
    <span className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold ${colorClass}`}>
      {tone === 'ok' && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />}
      {tone === 'warn' && <AlertTriangle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />}
      {tone === 'neutral' && <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />}
      <span>{labelMap[status]}</span>
    </span>
  );
}

export function FidsBoard({
  mode,
  initialDirection = 'departure',
  initialQuery = '',
}: FidsBoardProps) {
  const [direction, setDirection] = useState<FlightDirection>(initialDirection);
  const [group, setGroup] = useState<'all' | AirlineGroup>('all');
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setDirection(initialDirection);
  }, [initialDirection]);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const filtered = useMemo(
    () => filterFlights(ILLUSTRATIVE_FLIGHTS, { direction, group, query }),
    [direction, group, query],
  );

  const visibleFlights = mode === 'compact' ? filtered.slice(0, 6) : filtered;
  const summary = useMemo(() => summarizeFlights(filtered), [filtered]);

  return (
    <section
      aria-label="Papan Informasi Jadwal Penerbangan"
      className="border border-[#CBD5E1] bg-white rounded-sm"
    >
      {/* Top Operational Toolbar */}
      <div className="flex flex-col gap-4 border-b border-[#E2E8F0] px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          {/* Direction Switch */}
          <div
            role="tablist"
            aria-label="Arah penerbangan"
            className="inline-flex border border-[#CBD5E1] bg-[#F4F6F8] p-0.5 rounded-sm"
          >
            <button
              type="button"
              role="tab"
              aria-selected={direction === 'departure'}
              onClick={() => setDirection('departure')}
              className={`inline-flex min-h-[40px] items-center gap-2 px-3.5 text-xs font-semibold whitespace-nowrap shrink-0 rounded-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0866B3] ${
                direction === 'departure'
                  ? 'bg-[#0866B3] text-white'
                  : 'text-[#4B5E71] hover:text-[#0F2438]'
              }`}
            >
              <PlaneTakeoff className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Keberangkatan</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={direction === 'arrival'}
              onClick={() => setDirection('arrival')}
              className={`inline-flex min-h-[40px] items-center gap-2 px-3.5 text-xs font-semibold whitespace-nowrap shrink-0 rounded-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0866B3] ${
                direction === 'arrival'
                  ? 'bg-[#0866B3] text-white'
                  : 'text-[#4B5E71] hover:text-[#0F2438]'
              }`}
            >
              <PlaneLanding className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Kedatangan</span>
            </button>
          </div>

          {/* Group Filter (Full Mode) */}
          {mode === 'full' && (
            <div
              role="group"
              aria-label="Filter kelompok rute"
              className="inline-flex border border-[#CBD5E1] bg-[#F4F6F8] p-0.5 rounded-sm"
            >
              {(
                [
                  { id: 'all', label: 'Semua' },
                  { id: 'domestic', label: 'Domestik' },
                  { id: 'international', label: 'Internasional' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setGroup(item.id)}
                  className={`min-h-[40px] px-3 text-xs font-medium whitespace-nowrap shrink-0 rounded-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0866B3] ${
                    group === item.id
                      ? 'bg-[#0F2438] text-white'
                      : 'text-[#4B5E71] hover:text-[#0F2438]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search Input */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-72">
            <label htmlFor={`fids-search-${mode}`} className="sr-only">
              Cari nomor penerbangan, kota, atau maskapai
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5E71]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              id={`fids-search-${mode}`}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari kode, maskapai, atau kota..."
              className="min-h-[40px] w-full rounded-sm border border-[#CBD5E1] bg-[#F4F6F8] pl-9 pr-3 text-sm text-[#0F2438] placeholder:text-[#4B5E71]/80 focus:border-[#0866B3] focus:bg-white focus:outline-none"
            />
          </div>

          {mode === 'compact' && (
            <Link
              to="/info"
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-sm border border-[#CBD5E1] px-3.5 text-xs font-semibold text-[#0866B3] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0866B3] hover:bg-[#F4F6F8]"
            >
              <span>Jadwal Lengkap</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      {/* Explicit Illustrative Data Notice & Summary Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F4F6F8] px-4 py-2 text-xs text-[#4B5E71] sm:px-6">
        <span>Data jadwal ilustratif · Zona waktu WIB (UTC+7)</span>
        <span className="font-mono tabular-nums">
          {summary.total} penerbangan · {summary.activeOrOnTime} tepat waktu/boarding ·{' '}
          {summary.delayedOrCancelled} tertunda
        </span>
      </div>

      {/* Empty State */}
      {visibleFlights.length === 0 ? (
        <div className="px-6 py-10 text-center">
          <p className="text-sm font-medium text-[#0F2438]">
            Tidak ada jadwal penerbangan yang sesuai dengan pencarian "{query}".
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setGroup('all');
            }}
            className="mt-3 inline-flex min-h-[40px] items-center rounded-sm border border-[#CBD5E1] px-4 text-xs font-semibold text-[#0866B3] hover:border-[#0866B3]"
          >
            Atur Ulang Filter
          </button>
        </div>
      ) : (
        <>
          {/* Desktop FIDS Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F4F6F8] text-xs font-semibold text-[#4B5E71]">
                  <th scope="col" className="px-6 py-3">
                    Jam
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Kode
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Maskapai
                  </th>
                  <th scope="col" className="px-4 py-3">
                    {direction === 'departure' ? 'Tujuan' : 'Asal'}
                  </th>
                  <th scope="col" className="px-4 py-3">
                    {direction === 'departure' ? 'Gate' : 'Bagasi'}
                  </th>
                  <th scope="col" className="px-6 py-3 text-right">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {visibleFlights.map((flight) => (
                  <tr
                    key={flight.id}
                    className="transition-colors duration-150 hover:bg-[#F4F6F8]/80"
                  >
                    <td className="px-6 py-3.5 font-mono text-sm font-semibold tabular-nums text-[#0F2438]">
                      {flight.timeWib}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-sm font-semibold tabular-nums text-[#0866B3]">
                      {flight.flightNumber}
                    </td>
                    <td className="px-4 py-3.5 font-medium text-[#0F2438]">
                      {flight.airlineName}
                    </td>
                    <td className="px-4 py-3.5 text-[#0F2438]">
                      <span>{flight.city}</span>{' '}
                      <span className="font-mono text-xs text-[#4B5E71]">
                        ({flight.airportCode})
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-block rounded-sm border border-[#CBD5E1] bg-[#F4F6F8] px-2 py-0.5 font-mono text-xs font-semibold tabular-nums text-[#0866B3]">
                        {flight.gateOrBelt}
                      </span>
                      <span className="ml-2 text-xs text-[#4B5E71]">{flight.terminal}</span>
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <StatusLabel status={flight.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Row List (No horizontal overflow) */}
          <ul className="divide-y divide-[#E2E8F0] md:hidden">
            {visibleFlights.map((flight) => (
              <li key={flight.id} className="px-4 py-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-sm font-semibold tabular-nums text-[#0F2438]">
                      {flight.timeWib}
                    </span>
                    <span className="font-mono text-sm font-semibold text-[#0866B3]">
                      {flight.flightNumber}
                    </span>
                  </div>
                  <StatusLabel status={flight.status} />
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-medium text-[#0F2438]">
                    {flight.city}{' '}
                    <span className="font-mono text-xs text-[#4B5E71]">
                      ({flight.airportCode})
                    </span>
                  </p>
                  <span className="font-mono text-xs font-semibold text-[#0866B3] shrink-0">
                    {flight.gateOrBelt}
                  </span>
                </div>
                <p className="text-xs text-[#4B5E71]">
                  {flight.airlineName} · {flight.terminal}
                </p>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
