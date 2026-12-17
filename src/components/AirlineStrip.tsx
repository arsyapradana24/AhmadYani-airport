import { AIRLINES } from '../data/airlines';
import { AirlineLogo } from './MediaFrame';

interface AirlineStripProps {
  showDetails?: boolean;
}

export function AirlineStrip({ showDetails = false }: AirlineStripProps) {
  const domestic = AIRLINES.filter((a) => a.assetFolder === 'pswt' && a.group === 'domestic');
  const international = AIRLINES.filter((a) => a.group === 'international');

  return (
    <div className="space-y-8">
      {/* Group 1: Domestik (pswt/) */}
      <div>
        <div className="mb-4 flex items-baseline justify-between border-b border-[#CBD5E1] pb-2">
          <h3 className="text-sm font-semibold text-[#0F2438]">
            Maskapai Domestik
          </h3>
          <span className="font-mono text-xs text-[#4B5E71] tabular-nums">
            {domestic.length} maskapai
          </span>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {domestic.map((airline) => (
            <div
              key={airline.id}
              className="flex items-center gap-4 border border-[#CBD5E1] bg-white p-4 rounded-sm"
            >
              <AirlineLogo
                src={airline.logoPath}
                name={airline.name}
                code={airline.code}
                className="h-14 w-20 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="truncate text-sm font-semibold text-[#0F2438]">
                    {airline.name}
                  </h4>
                  <span className="font-mono text-xs font-medium text-[#18794E] shrink-0">
                    {airline.status}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#4B5E71]">{airline.description}</p>
                {showDetails && (
                  <p className="mt-1.5 font-mono text-xs text-[#0866B3] truncate">
                    {airline.phone} · {airline.website}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Group 2: Internasional (pswt2/ + AirAsia Malaysia) */}
      <div>
        <div className="mb-4 flex items-baseline justify-between border-b border-[#CBD5E1] pb-2">
          <h3 className="text-sm font-semibold text-[#0F2438]">
            Maskapai Internasional
          </h3>
          <span className="font-mono text-xs text-[#4B5E71] tabular-nums">
            {international.length} maskapai
          </span>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {international.map((airline) => (
            <div
              key={airline.id}
              className="flex items-center gap-4 border border-[#CBD5E1] bg-white p-4 rounded-sm"
            >
              <AirlineLogo
                src={airline.logoPath}
                name={airline.name}
                code={airline.code}
                className="h-14 w-20 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="truncate text-sm font-semibold text-[#0F2438]">
                    {airline.name}
                  </h4>
                  <span className="font-mono text-xs font-medium text-[#18794E] shrink-0">
                    {airline.status}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#4B5E71]">{airline.description}</p>
                {showDetails && (
                  <p className="mt-1.5 font-mono text-xs text-[#0866B3] truncate">
                    {airline.routesFromSrg.join(', ')} · {airline.website}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
