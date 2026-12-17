import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
  Plane,
  PlaneLanding,
  PlaneTakeoff,
} from 'lucide-react';
import { AirlineStrip } from '../components/AirlineStrip';
import { FidsBoard } from '../components/FidsBoard';
import { AirportPhoto } from '../components/MediaFrame';
import {
  AIRPORT_HISTORY,
  AIRPORT_PROFILE,
  GALLERY_ITEMS,
  TECHNICAL_SPECS,
  TERMINAL_HIGHLIGHTS,
} from '../data/airport';
import type { FlightDirection } from '../data/flights';
import { validateContactMessage, type ValidationErrors } from '../utils/bookingValidation';

export function HomePage() {
  const navigate = useNavigate();
  const [heroDirection, setHeroDirection] = useState<FlightDirection>('arrival');
  const [heroSearchQuery, setHeroSearchQuery] = useState('');
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [contactForm, setContactForm] = useState({ nama: '', email: '', pesan: '' });
  const [contactErrors, setContactErrors] = useState<ValidationErrors>({});
  const [contactSubmitted, setContactSubmitted] = useState<{
    nama: string;
    email: string;
  } | null>(null);

  const activeGalleryItem = GALLERY_ITEMS[galleryIndex];

  function handleHeroSearchSubmit(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set('arah', heroDirection);
    if (heroSearchQuery.trim()) {
      params.set('q', heroSearchQuery.trim());
    }
    navigate(`/info?${params.toString()}`);
  }

  function handleContactSubmit(e: FormEvent) {
    e.preventDefault();
    const errors = validateContactMessage(contactForm);
    setContactErrors(errors);

    if (Object.keys(errors).length === 0) {
      setContactSubmitted({
        nama: contactForm.nama.trim(),
        email: contactForm.email.trim(),
      });
      setContactForm({ nama: '', email: '', pesan: '' });
    }
  }

  return (
    <div>
      {/* 1. FULL-BLEED AIRPORT HERO + DOCKED FLIGHT SEARCH BAR + GREEN GUIDE STRIP */}
      <section aria-label="Beranda Utama dan Pencarian Penerbangan" className="relative">
        {/* Hero Panorama */}
        <div className="relative h-[340px] sm:h-[400px] lg:h-[430px] overflow-hidden bg-[#07233E]">
          <AirportPhoto
            src={AIRPORT_PROFILE.photos.hero}
            alt="Panorama terminal dan sisi udara Bandara Internasional Jenderal Ahmad Yani Semarang"
            aspectClass="h-full w-full"
            darkSurface
            hideFallbackText
            className="rounded-none border-0"
          />

          {/* Contrast Scrim for WCAG AA Readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#062038]/65 via-[#062038]/50 to-[#062038]/75"
          />

          {/* Centered Title + Bottom-Left Folder Tabs */}
          <div className="absolute inset-0 flex flex-col justify-between">
            <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8">
              <h1
                className="max-w-3xl text-2xl font-bold tracking-tight text-white drop-shadow-sm sm:text-4xl lg:text-[2.5rem] lg:leading-[1.18]"
                style={{ textWrap: 'balance' }}
              >
                Selamat Datang di {AIRPORT_PROFILE.name}
              </h1>
              <p className="mt-2.5 text-sm font-medium text-white/95 drop-shadow-sm sm:text-base">
                Gerbang Udara Jawa Tengah · Semarang
              </p>
            </div>

            {/* Attached Folder Tabs (Kedatangan / Keberangkatan) */}
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div
                role="tablist"
                aria-label="Pilih arah pencarian jadwal penerbangan"
                className="inline-flex items-end"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={heroDirection === 'arrival'}
                  onClick={() => setHeroDirection('arrival')}
                  className={`inline-flex min-h-[46px] items-center gap-2.5 rounded-t-sm px-6 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white ${
                    heroDirection === 'arrival'
                      ? 'bg-[#0866B3] text-white'
                      : 'bg-[#0F2438]/75 text-white/90 hover:bg-[#0866B3]/80 hover:text-white'
                  }`}
                >
                  <PlaneLanding className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Kedatangan</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={heroDirection === 'departure'}
                  onClick={() => setHeroDirection('departure')}
                  className={`inline-flex min-h-[46px] items-center gap-2.5 rounded-t-sm px-6 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white ${
                    heroDirection === 'departure'
                      ? 'bg-[#0866B3] text-white'
                      : 'bg-[#0F2438]/75 text-white/90 hover:bg-[#0866B3]/80 hover:text-white'
                  }`}
                >
                  <PlaneTakeoff className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Keberangkatan</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Attached Cobalt Blue Flight Search Strip */}
        <div className="bg-[#0866B3] text-white">
          <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
            <form
              onSubmit={handleHeroSearchSubmit}
              className="flex flex-col gap-4 md:flex-row md:items-center"
            >
              <div className="flex w-full max-w-lg items-stretch overflow-hidden rounded-sm bg-white border border-white/20">
                <label htmlFor="hero-flight-search" className="sr-only">
                  Nomor Penerbangan atau Kota Tujuan/Asal
                </label>
                <input
                  id="hero-flight-search"
                  type="search"
                  value={heroSearchQuery}
                  onChange={(e) => setHeroSearchQuery(e.target.value)}
                  placeholder="Nomor Penerbangan / Kota"
                  className="min-h-[44px] flex-1 bg-white px-4 text-sm text-[#0F2438] placeholder:text-[#4B5E71] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Cari jadwal penerbangan"
                  className="inline-flex w-12 items-center justify-center bg-[#0074C8] text-white transition-colors hover:bg-[#0062AA] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
                >
                  <Plane className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>

              <div className="hidden h-9 w-px bg-white/25 md:block" aria-hidden="true" />

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-white px-7 text-xs font-bold tracking-wider text-[#0866B3] uppercase transition-colors hover:bg-[#EAF3FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  CARI
                </button>

                <Link
                  to={`/info?arah=${heroDirection}`}
                  className="text-xs font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Melihat Penerbangan Saat Ini
                </Link>
              </div>
            </form>
          </div>
        </div>

        {/* Civic Green Passenger Utility Strip */}
        <div className="border-t border-[#61AF1E] bg-[#458612] text-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <div className="shrink-0">
              <p className="text-xs font-medium text-white/95 sm:text-sm">
                Mencari Informasi Berguna
              </p>
              <p className="text-base font-bold text-white sm:text-lg">
                Untuk Perjalananmu
              </p>
            </div>

            <nav
              aria-label="Pintasan panduan perjalanan"
              className="flex flex-wrap items-center gap-4 sm:gap-8"
            >
              <Link
                to="/panduan?topik=dom-keberangkatan"
                className="group inline-flex min-h-[44px] items-center gap-2.5 text-sm font-semibold text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#458612]">
                  <PlaneTakeoff className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span>Berangkat</span>
              </Link>

              <Link
                to="/panduan?topik=dom-kedatangan"
                className="group inline-flex min-h-[44px] items-center gap-2.5 text-sm font-semibold text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#458612]">
                  <PlaneLanding className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span>Tiba</span>
              </Link>

              <Link
                to="/panduan?topik=dom-transit"
                className="group inline-flex min-h-[44px] items-center gap-2.5 text-sm font-semibold text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#458612]">
                  <ArrowLeftRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span>Transit</span>
              </Link>
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <Link
                to="/layanan"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-white/35 bg-[#3B740E] px-3.5 text-xs font-semibold text-white hover:bg-[#33640B]"
              >
                <span>Layanan & Parkir</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-white p-1.5">
                <img
                  src={AIRPORT_PROFILE.logos.icon}
                  alt="Lambang Bandara Ahmad Yani"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OPERATIONAL FIDS STRIP */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#0F2438]">
              Ringkasan Jadwal Penerbangan
            </h2>
            <p className="mt-1 text-sm text-[#4B5E71]">
              Pantau jadwal keberangkatan dan kedatangan di Terminal Bandara Ahmad Yani (SRG).
            </p>
          </div>
        </div>

        <FidsBoard mode="compact" />
      </section>

      {/* 3. PROFIL BANDARA, SPESIFIKASI TEKNIS & PETA */}
      <section id="profil" className="border-t border-[#CBD5E1] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Editorial Overview + Floating Airport Feature */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="font-mono text-xs font-semibold text-[#0866B3] uppercase">
                  Profil Operasional
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[#0F2438]">
                  Pintu Gerbang Transportasi Udara Jawa Tengah
                </h2>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-[#4B5E71]">
                {AIRPORT_PROFILE.overviewParagraphs.map((paragraph) => (
                  <p key={paragraph} className="max-w-2xl">
                    {paragraph}
                  </p>
                ))}
                <p className="max-w-2xl text-sm text-[#4B5E71]">{AIRPORT_PROFILE.namingNote}</p>
              </div>

              <AirportPhoto
                src={AIRPORT_PROFILE.photos.profile}
                alt="Fasad terminal penumpang Bandara Internasional Jenderal Ahmad Yani Semarang"
                aspectClass="aspect-[16/9]"
                wayfindingCode="TERMINAL UTAMA · SRG"
                caption="Fasad Terminal Penumpang Bandara Ahmad Yani (58.652 m²)"
              />

              {/* Floating Airport Asymmetric Feature */}
              <div className="grid grid-cols-1 gap-5 border border-[#CBD5E1] bg-[#F4F6F8] p-5 rounded-sm sm:grid-cols-12 sm:items-center">
                <div className="sm:col-span-5">
                  <AirportPhoto
                    src={AIRPORT_PROFILE.photos.floating}
                    alt="Lingkungan kolam mangrove dan konstruksi bandara terapung Ahmad Yani"
                    aspectClass="aspect-[4/3]"
                    wayfindingCode="ECO-AIRPORT · MANGROVE"
                    caption="Konsep Floating Airport di atas rawa"
                  />
                </div>
                <div className="sm:col-span-7 space-y-2">
                  <p className="font-mono text-xs font-semibold text-[#0866B3]">
                    Arsitektur Pesisir Semarang
                  </p>
                  <p className="text-sm leading-relaxed text-[#0F2438]">
                    {AIRPORT_PROFILE.floatingAirportNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Technical Specifications Ledger + Google Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="border border-[#CBD5E1] bg-[#F4F6F8] p-6 rounded-sm">
                <h3 className="text-base font-bold text-[#0F2438]">
                  Spesifikasi Teknis Bandara
                </h3>
                <p className="mt-1 text-xs text-[#4B5E71]">
                  Data infrastruktur sisi udara dan terminal utama.
                </p>

                <dl className="mt-5 divide-y divide-[#CBD5E1] border-t border-[#CBD5E1]">
                  {TECHNICAL_SPECS.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-baseline justify-between gap-4 py-3"
                    >
                      <dt className="text-sm text-[#4B5E71]">{spec.label}</dt>
                      <dd className="font-mono text-sm font-semibold tabular-nums text-[#0F2438] text-right">
                        {spec.value}
                        {spec.unit ? ` ${spec.unit}` : ''}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="border border-[#CBD5E1] bg-white p-4 rounded-sm">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[#0F2438]">
                    Lokasi Bandara (Peta)
                  </h3>
                  <span className="font-mono text-xs text-[#4B5E71]">
                    {AIRPORT_PROFILE.address}
                  </span>
                </div>
                <div className="aspect-[16/10] w-full overflow-hidden border border-[#E2E8F0] rounded-sm bg-[#EAEFF4]">
                  <iframe
                    title="Peta Lokasi Bandara Internasional Jenderal Ahmad Yani Semarang"
                    src={AIRPORT_PROFILE.mapsEmbedUrl}
                    className="h-full w-full border-0"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SEJARAH BANDARA (1965 - 2025) */}
      <section className="border-t border-[#CBD5E1] bg-[#F4F6F8] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono text-xs font-semibold text-[#0866B3] uppercase">
                Linimasa Sejarah
              </p>
              <h2 className="text-2xl font-bold text-[#0F2438]">
                Sejarah Bandara Ahmad Yani
              </h2>
              <p className="text-sm leading-relaxed text-[#4B5E71]">
                Dari pangkalan udara militer TNI Angkatan Darat di Kalibanteng hingga menjadi
                bandara internasional dengan terminal terapung di pesisir Semarang.
              </p>

              {/* 3 Milestone Archival Photos */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                {AIRPORT_HISTORY.filter((h) => h.image).map((milestone) => (
                  <div key={milestone.year} className="space-y-1.5">
                    <AirportPhoto
                      src={milestone.image!}
                      alt={milestone.imageCaption || milestone.summary}
                      aspectClass="aspect-[4/3]"
                      wayfindingCode={milestone.year}
                      caption={milestone.imageCaption}
                    />
                    <p className="font-mono text-[11px] font-medium text-[#4B5E71]">
                      {milestone.imageCaption}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <ol className="divide-y divide-[#CBD5E1] border-y border-[#CBD5E1] bg-white px-5 rounded-sm">
                {AIRPORT_HISTORY.map((entry, idx) => (
                  <li
                    key={entry.dateLabel}
                    className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline"
                  >
                    <div className="sm:col-span-4 flex items-baseline gap-3">
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#0866B3]">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#0F2438]">
                        {entry.dateLabel}
                      </span>
                    </div>
                    <p className="sm:col-span-8 text-sm leading-relaxed text-[#4B5E71]">
                      {entry.summary}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FASILITAS UTAMA & GALERI */}
      <section className="border-t border-[#CBD5E1] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 border-b border-[#CBD5E1] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold text-[#0866B3] uppercase">
                Infrastruktur Terminal
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#0F2438]">
                Fasilitas Utama Bandara
              </h2>
            </div>
            <Link
              to="/layanan"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0866B3] hover:underline"
            >
              <span>Jelajahi Seluruh Layanan</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {TERMINAL_HIGHLIGHTS.map((item, idx) => (
              <article
                key={item.id}
                className="grid grid-cols-1 gap-5 border border-[#E2E8F0] bg-[#F4F6F8] p-5 rounded-sm sm:grid-cols-12 sm:items-center"
              >
                <div className="sm:col-span-5">
                  <AirportPhoto
                    src={item.image}
                    alt={item.imageAlt}
                    aspectClass="aspect-[4/3]"
                    wayfindingCode={`0${idx + 1} · ${item.keyword.toUpperCase()}`}
                    caption={item.title}
                  />
                </div>
                <div className="sm:col-span-7 space-y-2">
                  <p className="font-mono text-xs font-semibold text-[#0866B3]">{item.subtitle}</p>
                  <h3 className="text-base font-bold text-[#0F2438]">{item.title}</h3>
                  <ul className="space-y-1.5 text-sm text-[#4B5E71]">
                    {item.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* Interactive Gallery Viewer */}
          <div className="mt-14 border-t border-[#CBD5E1] pt-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4 space-y-4">
                <p className="font-mono text-xs font-semibold text-[#0866B3] uppercase">
                  Dokumentasi Kawasan
                </p>
                <h3 className="text-xl font-bold text-[#0F2438]">
                  Galeri Bandara Ahmad Yani
                </h3>
                <p className="text-sm leading-relaxed text-[#4B5E71]">
                  Setiap fasilitas dirancang untuk memberikan kemudahan, keamanan, dan kenyamanan
                  bagi penumpang selama berada di bandara dengan pelayanan profesional serta
                  lingkungan yang bersih dan aman.
                </p>
                <div className="flex items-center gap-2 pt-2">
                  <button
                    type="button"
                    aria-label="Foto galeri sebelumnya"
                    onClick={() =>
                      setGalleryIndex(
                        (prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
                      )
                    }
                    className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#CBD5E1] bg-white text-[#0F2438] hover:border-[#0866B3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0866B3]"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Foto galeri berikutnya"
                    onClick={() =>
                      setGalleryIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)
                    }
                    className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#CBD5E1] bg-white text-[#0F2438] hover:border-[#0866B3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0866B3]"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  <span className="ml-2 font-mono text-xs tabular-nums text-[#4B5E71]">
                    {String(galleryIndex + 1).padStart(2, '0')} /{' '}
                    {String(GALLERY_ITEMS.length).padStart(2, '0')} · {activeGalleryItem.category}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-3">
                <AirportPhoto
                  src={activeGalleryItem.src}
                  alt={activeGalleryItem.alt}
                  aspectClass="aspect-[16/9]"
                  wayfindingCode={`GALERI · ${activeGalleryItem.category.toUpperCase()}`}
                  caption={activeGalleryItem.caption}
                />
                <p className="text-xs text-[#4B5E71]">{activeGalleryItem.caption}</p>

                <div className="grid grid-cols-4 gap-2 sm:grid-cols-7 lg:grid-cols-13">
                  {GALLERY_ITEMS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setGalleryIndex(idx)}
                      aria-label={`Pilih foto galeri ${idx + 1}: ${item.category}`}
                      aria-current={idx === galleryIndex ? 'true' : undefined}
                      className={`overflow-hidden rounded-sm border p-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0866B3] ${
                        idx === galleryIndex
                          ? 'border-[#0866B3] bg-[#0866B3]/15'
                          : 'border-[#CBD5E1] bg-white hover:border-[#0866B3]'
                      }`}
                    >
                      <AirportPhoto
                        src={item.src}
                        alt={item.alt}
                        aspectClass="aspect-[4/3]"
                        wayfindingCode={String(idx + 1).padStart(2, '0')}
                        compact
                        className="border-0"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. MASKAPAI BEROPERASI */}
      <section className="border-t border-[#CBD5E1] bg-[#F4F6F8] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold text-[#0866B3] uppercase">
                Mitra Maskapai
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#0F2438]">
                Maskapai yang Beroperasi di SRG
              </h2>
            </div>
            <Link
              to="/pemesanan-tiket"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0866B3] hover:underline"
            >
              <span>Portal Pemesanan Tiket Resmi</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <AirlineStrip />
        </div>
      </section>

      {/* 7. KONTAK OPERASIONAL & FORMULIR PESAN */}
      <section id="kontak" className="border-t border-[#CBD5E1] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Contact Info & Photo */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-mono text-xs font-semibold text-[#0866B3] uppercase">
                  Pusat Informasi
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[#0F2438]">
                  Hubungi Bandara Ahmad Yani
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5E71]">
                  Sampaikan pertanyaan mengenai jadwal, fasilitas terminal, barang tertinggal, atau
                  masukan layanan penumpang.
                </p>
              </div>

              <dl className="space-y-4 border-y border-[#E2E8F0] py-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0866B3]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-medium text-[#4B5E71]">Alamat</dt>
                    <dd className="font-medium text-[#0F2438]">{AIRPORT_PROFILE.address}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0866B3]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-medium text-[#4B5E71]">Telepon</dt>
                    <dd className="font-mono font-medium tabular-nums text-[#0F2438]">
                      {AIRPORT_PROFILE.phone}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0866B3]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-medium text-[#4B5E71]">Email</dt>
                    <dd className="font-medium text-[#0F2438]">{AIRPORT_PROFILE.email}</dd>
                  </div>
                </div>
              </dl>

              <AirportPhoto
                src={AIRPORT_PROFILE.photos.contact}
                alt="Area informasi dan pelayanan Bandara Ahmad Yani Semarang"
                aspectClass="aspect-[16/9]"
                wayfindingCode="LAYANAN INFORMASI · SRG"
                caption="Pusat Layanan Informasi Penumpang"
              />
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <div className="border border-[#CBD5E1] bg-[#F4F6F8] p-6 sm:p-8 rounded-sm">
                <h3 className="text-lg font-bold text-[#0F2438]">Kirim Pesan atau Pertanyaan</h3>
                <p className="mt-1 text-xs text-[#4B5E71]">
                  Simulasi pengiriman formulir pada antarmuka web (tanpa koneksi backend).
                </p>

                {contactSubmitted && (
                  <div
                    role="status"
                    className="mt-5 border border-[#18794E] bg-white p-4 rounded-sm"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#18794E]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <div className="text-sm">
                        <p className="font-semibold text-[#18794E]">
                          Pesan tercatat dalam simulasi lokal.
                        </p>
                        <p className="mt-1 text-[#4B5E71]">
                          Terima kasih, {contactSubmitted.nama} ({contactSubmitted.email}). Untuk
                          tindak lanjut resmi, silakan hubungi {AIRPORT_PROFILE.phone} atau email ke{' '}
                          {AIRPORT_PROFILE.email}.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <form onSubmit={handleContactSubmit} noValidate className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="contact-nama"
                      className="block text-sm font-semibold text-[#0F2438]"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="contact-nama"
                      type="text"
                      value={contactForm.nama}
                      onChange={(e) => {
                        setContactForm((p) => ({ ...p, nama: e.target.value }));
                        if (contactErrors.nama) {
                          setContactErrors((prev) => ({ ...prev, nama: '' }));
                        }
                      }}
                      aria-invalid={Boolean(contactErrors.nama)}
                      placeholder="Masukkan nama Anda"
                      className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#0F2438] focus:border-[#0866B3] focus:outline-none"
                    />
                    {contactErrors.nama && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#B42318]">
                        {contactErrors.nama}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#0F2438]"
                    >
                      Alamat Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => {
                        setContactForm((p) => ({ ...p, email: e.target.value }));
                        if (contactErrors.email) {
                          setContactErrors((prev) => ({ ...prev, email: '' }));
                        }
                      }}
                      aria-invalid={Boolean(contactErrors.email)}
                      placeholder="nama@domain.com"
                      className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#0F2438] focus:border-[#0866B3] focus:outline-none"
                    />
                    {contactErrors.email && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#B42318]">
                        {contactErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-pesan"
                      className="block text-sm font-semibold text-[#0F2438]"
                    >
                      Pesan
                    </label>
                    <textarea
                      id="contact-pesan"
                      rows={4}
                      value={contactForm.pesan}
                      onChange={(e) => {
                        setContactForm((p) => ({ ...p, pesan: e.target.value }));
                        if (contactErrors.pesan) {
                          setContactErrors((prev) => ({ ...prev, pesan: '' }));
                        }
                      }}
                      aria-invalid={Boolean(contactErrors.pesan)}
                      placeholder="Tuliskan pertanyaan atau informasi yang Anda butuhkan..."
                      className="mt-1.5 w-full rounded-sm border border-[#CBD5E1] bg-white p-3.5 text-sm text-[#0F2438] focus:border-[#0866B3] focus:outline-none"
                    />
                    {contactErrors.pesan && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#B42318]">
                        {contactErrors.pesan}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#0866B3] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#065392] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2438]"
                  >
                    <span>Kirim Pesan</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
