import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AIRPORT_PROFILE } from '../data/airport';
import { BrandLogo } from './MediaFrame';

interface NavItem {
  to: string;
  label: string;
  end?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/info', label: 'Penerbangan' },
  { to: '/layanan', label: 'Layanan' },
  { to: '/panduan', label: 'Panduan' },
  { to: '/pemesanan-khusus', label: 'Pemesanan' },
];

function formatWibTime(date: Date): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    const utcHours = date.getUTCHours();
    const wibHours = (utcHours + 7) % 24;
    const mins = date.getUTCMinutes();
    return `${String(wibHours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
  }
}

export function Layout({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [wibTime, setWibTime] = useState(() => formatWibTime(new Date()));
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWibTime(formatWibTime(new Date()));
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F8] text-[#0F2438]">
      {/* Sticky Single-Row Cobalt Blue Civic Header (matched to reference) */}
      <header className="sticky top-0 z-40 border-b border-[#065392] bg-[#0866B3] text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark on high-contrast white plate */}
          <Link
            to="/"
            className="inline-flex items-center rounded-sm bg-white px-2.5 py-1.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Beranda Bandara Internasional Jenderal Ahmad Yani Semarang"
          >
            <BrandLogo
              primarySrc={AIRPORT_PROFILE.logos.airport}
              fallbackSrc={AIRPORT_PROFILE.logos.airportFallbackPath}
              alt="Logo Bandara Internasional Jenderal Ahmad Yani Semarang"
              fallbackText="Bandara Ahmad Yani"
              className="h-7 sm:h-8 w-auto"
            />
          </Link>

          {/* Zone 2: Primary Navigation (Desktop) */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-6"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative py-5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                    isActive
                      ? 'text-white font-semibold after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-white'
                      : 'text-white/85 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Language & Local WIB Time + Single Primary Action / Mobile Trigger */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden lg:flex items-center gap-3 border-l border-white/25 pl-4">
              <span className="font-mono text-xs font-semibold tracking-wider text-white">
                ID
              </span>
              <span className="h-3.5 w-px bg-white/30" aria-hidden="true" />
              <span
                className="font-mono text-xs font-medium text-white/90 tabular-nums whitespace-nowrap"
                aria-label={`Waktu lokal Semarang ${wibTime} WIB`}
              >
                {wibTime} WIB
              </span>
            </div>

            <Link
              to="/pemesanan-tiket"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-sm bg-white px-4 py-2 text-xs font-bold text-[#0866B3] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F4F6F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Pesan Tiket</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/30 text-white md:hidden hover:bg-[#065392] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="border-t border-white/20 bg-[#065392] px-4 py-4 md:hidden"
          >
            <div className="mb-3 flex items-center justify-between border-b border-white/20 pb-2 text-xs text-white/90">
              <span className="font-mono font-medium">ID · SRG SEMARANG</span>
              <span className="font-mono tabular-nums">{wibTime} WIB</span>
            </div>
            <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center justify-between rounded-sm px-3 text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'bg-white text-[#0866B3] font-semibold'
                        : 'text-white hover:bg-[#0866B3]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                </NavLink>
              ))}
              <Link
                to="/pemesanan-tiket"
                className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#458612] px-4 text-sm font-semibold text-white hover:bg-[#3A720F]"
              >
                <span>Pesan Tiket Maskapai</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Structured Institutional Directory Footer */}
      <footer className="border-t border-[#065392] bg-[#064073] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Col 1: Airport Identity */}
            <div className="md:col-span-4 space-y-4">
              <div className="inline-flex items-center rounded-sm bg-white px-3.5 py-2.5">
                <img
                  src="/assets/aistudio/Angkasa_0ad859cc.png"
                  alt="Logo Angkasa Pura Airports"
                  className="h-10 w-auto object-contain sm:h-11"
                />
              </div>
              <p className="text-sm leading-relaxed text-white/90">
                {AIRPORT_PROFILE.name} ({AIRPORT_PROFILE.iata}) merupakan pintu gerbang
                penerbangan di Jawa Tengah yang dikelola oleh {AIRPORT_PROFILE.operator}.
              </p>
              <p className="font-mono text-xs text-white/75">
                IATA: {AIRPORT_PROFILE.iata} · ICAO: {AIRPORT_PROFILE.icao} · 6°58′21″LU 110°22′31″BT
              </p>
            </div>

            {/* Col 2: Navigation */}
            <div className="md:col-span-2">
              <h2 className="text-xs font-semibold tracking-wider text-white/75 uppercase">
                Navigasi
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link to="/" className="text-white/90 hover:text-white hover:underline">
                    Beranda
                  </Link>
                </li>
                <li>
                  <Link to="/info" className="text-white/90 hover:text-white hover:underline">
                    Informasi Penerbangan
                  </Link>
                </li>
                <li>
                  <Link to="/layanan" className="text-white/90 hover:text-white hover:underline">
                    Layanan & Fasilitas
                  </Link>
                </li>
                <li>
                  <Link to="/panduan" className="text-white/90 hover:text-white hover:underline">
                    Panduan Penumpang
                  </Link>
                </li>
                <li>
                  <Link
                    to="/pemesanan-khusus"
                    className="text-white/90 hover:text-white hover:underline"
                  >
                    Pemesanan Khusus
                  </Link>
                </li>
                <li>
                  <Link
                    to="/pemesanan-tiket"
                    className="text-white/90 hover:text-white hover:underline"
                  >
                    Pemesanan Tiket
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Contact */}
            <div className="md:col-span-3">
              <h2 className="text-xs font-semibold tracking-wider text-white/75 uppercase">
                Hubungi Kami
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-xs text-white/75">Alamat Terminal</dt>
                  <dd className="text-white/95">{AIRPORT_PROFILE.address}</dd>
                </div>
                <div>
                  <dt className="text-xs text-white/75">Telepon Bandara</dt>
                  <dd className="font-mono tabular-nums text-white/95">
                    <a href="tel:+622486000600" className="hover:text-white hover:underline">
                      {AIRPORT_PROFILE.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-white/75">Layanan 24 Jam</dt>
                  <dd className="font-mono tabular-nums text-white/95">
                    <a href="tel:+6221172" className="hover:text-white hover:underline">
                      {AIRPORT_PROFILE.emergencyCarePhone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-white/75">Email Resmi</dt>
                  <dd className="text-white/95">
                    <a
                      href={`mailto:${AIRPORT_PROFILE.email}`}
                      className="hover:text-white hover:underline"
                    >
                      {AIRPORT_PROFILE.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Col 4: Official Channels */}
            <div className="md:col-span-3 flex flex-col justify-between gap-6">
              <div>
                <h2 className="text-xs font-semibold tracking-wider text-white/75 uppercase">
                  Kanal Resmi
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {AIRPORT_PROFILE.socialLinks.map((social) => (
                    <li key={social.name}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-white/90 hover:text-white hover:underline"
                      >
                        <span>{social.name}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-80" strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="inline-flex w-fit items-center rounded-sm bg-white px-3 py-2">
                <BrandLogo
                  primarySrc={AIRPORT_PROFILE.logos.airport}
                  fallbackSrc={AIRPORT_PROFILE.logos.airportFallbackPath}
                  alt="Logo Bandara Jenderal Ahmad Yani Semarang"
                  fallbackText="Bandara Ahmad Yani"
                  className="h-6 w-auto"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-white/20 pt-6 text-xs text-white/80 sm:flex-row sm:items-center sm:justify-between">
            <p>{AIRPORT_PROFILE.copyright}</p>
            <p className="font-mono">SRG · Semarang · Jawa Tengah</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
