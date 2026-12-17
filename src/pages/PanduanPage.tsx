import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, Globe, Phone, PlaneTakeoff, Search } from 'lucide-react';
import { AccordionItem } from '../components/Accordion';
import { Breadcrumb } from '../components/Breadcrumb';
import { AIRPORT_PROFILE } from '../data/airport';
import { GUIDE_NOTICE, GUIDE_TOPICS, type GuideCategory } from '../data/guide';
import { filterGuideTopics } from '../utils/guideSearch';

export function PanduanPage() {
  const [searchParams] = useSearchParams();
  const topicParam = searchParams.get('topik');

  const [category, setCategory] = useState<GuideCategory>('domestik');
  const [query, setQuery] = useState('');
  const [openTopicId, setOpenTopicId] = useState<string>('dom-kedatangan');

  useEffect(() => {
    if (!topicParam) return;
    const matched = GUIDE_TOPICS.find((t) => t.id === topicParam);
    if (matched) {
      setCategory(matched.category);
      setOpenTopicId(matched.id);
      window.setTimeout(() => {
        const el = document.getElementById(matched.id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    }
  }, [topicParam]);

  const visibleTopics = useMemo(
    () => filterGuideTopics(GUIDE_TOPICS, category, query),
    [category, query],
  );

  function handleCategoryChange(nextCategory: GuideCategory) {
    setCategory(nextCategory);
    const firstTopic = GUIDE_TOPICS.find((t) => t.category === nextCategory);
    if (firstTopic) {
      setOpenTopicId(firstTopic.id);
    }
  }

  function handleTocSelect(topicId: string) {
    setOpenTopicId(topicId);
    const el = document.getElementById(topicId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <header className="border-b border-[#CBD5E1] pb-6 space-y-3">
        <Breadcrumb items={[{ label: 'Beranda', to: '/' }, { label: 'Panduan Penumpang' }]} />
        <div>
          <p className="font-mono text-xs font-semibold text-[#0866B3] uppercase">
            Prosedur Penumpang · SRG
          </p>
          <h1 className="mt-1 text-2xl font-bold text-[#0F2438] sm:text-3xl">
            Panduan Penumpang Penerbangan
          </h1>
          <p className="mt-1 text-sm text-[#4B5E71]">
            Prosedur check-in, bagasi, pemeriksaan keamanan, imigrasi, transit, dan karantina di
            Bandara Internasional Jenderal Ahmad Yani Semarang.
          </p>
        </div>
      </header>

      {/* Important Arrival Notice */}
      <div className="flex items-start gap-3 border border-[#458612] bg-[#458612]/5 p-4 rounded-sm">
        <AlertCircle
          className="mt-0.5 h-5 w-5 shrink-0 text-[#458612]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <div>
          <p className="text-sm font-bold text-[#0F2438]">{GUIDE_NOTICE.title}</p>
          <p className="mt-0.5 text-sm leading-relaxed text-[#4B5E71]">{GUIDE_NOTICE.body}</p>
        </div>
      </div>

      {/* Category Switch & Search Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Kategori panduan penerbangan"
          className="inline-flex border border-[#CBD5E1] bg-white p-1 rounded-sm"
        >
          <button
            type="button"
            role="tab"
            aria-selected={category === 'domestik'}
            onClick={() => handleCategoryChange('domestik')}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-sm px-4 text-xs font-semibold whitespace-nowrap transition-colors ${
              category === 'domestik'
                ? 'bg-[#0866B3] text-white'
                : 'text-[#4B5E71] hover:text-[#0F2438]'
            }`}
          >
            <PlaneTakeoff className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Penerbangan Domestik</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={category === 'internasional'}
            onClick={() => handleCategoryChange('internasional')}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-sm px-4 text-xs font-semibold whitespace-nowrap transition-colors ${
              category === 'internasional'
                ? 'bg-[#0866B3] text-white'
                : 'text-[#4B5E71] hover:text-[#0F2438]'
            }`}
          >
            <Globe className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Penerbangan Internasional</span>
          </button>
        </div>

        <div className="relative w-full sm:w-80">
          <label htmlFor="guide-search" className="sr-only">
            Cari topik panduan penumpang
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5E71]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <input
            id="guide-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari topik (mis. VOA, bagasi, X-Ray)..."
            className="min-h-[44px] w-full rounded-sm border border-[#CBD5E1] bg-white pl-9 pr-3 text-sm text-[#0F2438] placeholder:text-[#4B5E71]/80 focus:border-[#0866B3] focus:outline-none"
          />
        </div>
      </div>

      {/* Main Layout: Sticky TOC + Accordions */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sticky Desktop Table of Contents */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 border border-[#CBD5E1] bg-white p-4 rounded-sm space-y-4">
            <h2 className="font-mono text-xs font-semibold text-[#0866B3] uppercase">
              Daftar Isi ({category === 'domestik' ? 'Domestik' : 'Internasional'})
            </h2>
            <nav aria-label="Daftar isi panduan">
              <ul className="space-y-1">
                {visibleTopics.map((topic, idx) => (
                  <li key={topic.id}>
                    <button
                      type="button"
                      onClick={() => handleTocSelect(topic.id)}
                      className={`w-full rounded-sm px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                        openTopicId === topic.id
                          ? 'bg-[#F4F6F8] font-semibold text-[#0866B3]'
                          : 'text-[#4B5E71] hover:bg-[#F4F6F8] hover:text-[#0F2438]'
                      }`}
                    >
                      <span className="font-mono text-[#0866B3] mr-1.5">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{topic.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="border-t border-[#E2E8F0] pt-3 text-xs text-[#4B5E71] space-y-1">
              <p className="font-semibold text-[#0F2438]">Bantuan Penumpang</p>
              <p className="font-mono tabular-nums">{AIRPORT_PROFILE.phone}</p>
              <p className="font-mono tabular-nums">
                24 Jam: {AIRPORT_PROFILE.emergencyCarePhone}
              </p>
            </div>
          </div>
        </aside>

        {/* Accordions */}
        <div className="lg:col-span-9 space-y-3">
          {visibleTopics.length === 0 ? (
            <div className="border border-[#CBD5E1] bg-white p-8 text-center rounded-sm">
              <p className="text-sm font-medium text-[#0F2438]">
                Tidak ditemukan panduan dengan kata kunci "{query}".
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-3 inline-flex min-h-[40px] items-center rounded-sm border border-[#CBD5E1] px-4 text-xs font-semibold text-[#0866B3] hover:border-[#0866B3]"
              >
                Tampilkan Semua Topik
              </button>
            </div>
          ) : (
            visibleTopics.map((topic) => (
              <AccordionItem
                key={topic.id}
                id={topic.id}
                title={topic.title}
                summary={topic.summary}
                isOpen={openTopicId === topic.id || query.trim().length > 0}
                onToggle={() =>
                  setOpenTopicId((prev) => (prev === topic.id ? '' : topic.id))
                }
              >
                <div className="space-y-6">
                  {topic.sections.map((section) => (
                    <div key={section.title} className="space-y-3">
                      <h4 className="border-b border-[#E2E8F0] pb-1.5 text-sm font-bold text-[#0866B3]">
                        {section.title}
                      </h4>

                      {section.paragraphs?.map((para) => (
                        <p key={para} className="text-sm text-[#4B5E71]">
                          {para}
                        </p>
                      ))}

                      {section.steps && (
                        <ol className="space-y-2.5">
                          {section.steps.map((step, sIdx) => {
                            const subBullets = section.subBulletsAfterStepIndex?.[sIdx];
                            return (
                              <li key={step} className="flex gap-3 text-sm text-[#0F2438]">
                                <span className="font-mono text-xs font-semibold tabular-nums text-[#0866B3] pt-0.5 shrink-0">
                                  {String(sIdx + 1).padStart(2, '0')}.
                                </span>
                                <div className="space-y-1.5">
                                  <span>{step}</span>
                                  {subBullets && (
                                    <ul className="list-disc pl-5 space-y-1 text-[#4B5E71]">
                                      {subBullets.map((sub) => (
                                        <li key={sub}>{sub}</li>
                                      ))}
                                    </ul>
                                  )}
                                </div>
                              </li>
                            );
                          })}
                        </ol>
                      )}

                      {section.warningNote && (
                        <div className="border border-[#CBD5E1] bg-[#F4F6F8] p-3.5 rounded-sm text-xs leading-relaxed text-[#0F2438]">
                          {section.warningNote}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </AccordionItem>
            ))
          )}
        </div>
      </div>

      {/* Bottom Help Bar */}
      <section className="border border-[#CBD5E1] bg-white p-6 rounded-sm">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 text-sm">
          <div className="flex items-start gap-3">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0866B3]" strokeWidth={1.75} aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#0F2438]">Telepon Bandara</p>
              <p className="font-mono text-xs text-[#4B5E71] tabular-nums">
                {AIRPORT_PROFILE.phone} · 24 Jam: {AIRPORT_PROFILE.emergencyCarePhone}
              </p>
            </div>
          </div>
          <div>
            <p className="font-semibold text-[#0F2438]">Email Layanan</p>
            <p className="text-xs text-[#4B5E71]">{AIRPORT_PROFILE.email}</p>
          </div>
          <div>
            <p className="font-semibold text-[#0F2438]">Alamat Terminal</p>
            <p className="text-xs text-[#4B5E71]">{AIRPORT_PROFILE.address}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
