import React, { useState } from 'react';
import {
  Pause,
  Play,
  ArrowRight,
  GraduationCap,
  FileSpreadsheet,
  BookOpen,
  Bell,
  Calendar,
  CreditCard,
  Award,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import siteConfig from '../data/siteConfig.json';
import noticesData from '../data/notices.json';
import departmentsData from '../data/departments.json';
import galleryData from '../data/gallery.json';
import { GalleryItem, HeroSlide, PageRoute } from '../types/portal';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { HeroCarousel } from '../components/HeroCarousel';

const QUICK_LINK_ICONS: Record<string, React.ReactNode> = {
  admission: <GraduationCap className="w-5 h-5 text-blue-800 dark:text-blue-400" aria-hidden="true" />,
  results: <FileSpreadsheet className="w-5 h-5 text-blue-800 dark:text-blue-400" aria-hidden="true" />,
  syllabus: <BookOpen className="w-5 h-5 text-blue-800 dark:text-blue-400" aria-hidden="true" />,
  notices: <Bell className="w-5 h-5 text-blue-800 dark:text-blue-400" aria-hidden="true" />,
  timetable: <Calendar className="w-5 h-5 text-blue-800 dark:text-blue-400" aria-hidden="true" />,
  'fee-payment': <CreditCard className="w-5 h-5 text-blue-800 dark:text-blue-400" aria-hidden="true" />,
  scholarships: <Award className="w-5 h-5 text-blue-800 dark:text-blue-400" aria-hidden="true" />,
};

export const HomePage: React.FC = () => {
  const { navigate, t } = usePortal();
  const [tickerPaused, setTickerPaused] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [principalImgFailed, setPrincipalImgFailed] = useState(false);

  const galleryItems = galleryData as GalleryItem[];
  const heroSlides = siteConfig.heroSlides as HeroSlide[];

  return (
    <div className="space-y-14 pb-8">
      {/* 1. Hero Banner */}
      <section aria-labelledby="hero-heading" className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-[15px] font-[system-ui] font-medium text-slate-600 dark:text-slate-300 flex flex-wrap gap-x-1.5">
                <span>Government of Assam · Directorate of Technical Education ·</span>
                <span className="whitespace-nowrap">AICTE PID: 1-3512808031</span>
                <span className="whitespace-nowrap">· SCTE Code: 025</span>
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
                <img
                  src="/assets/aistudio/Goalpara_Poly_Logo-removebg-preview_5331d3da.png"
                  alt="Goalpara Polytechnic official emblem"
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain shrink-0 dark:bg-white/95 dark:p-1.5 dark:rounded-lg"
                />
                <h1
                  id="hero-heading"
                  className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight space-y-1"
                >
                  <span className="block">Goalpara Polytechnic</span>
                  <span lang="as" className="block text-xl sm:text-2xl lg:text-3xl font-semibold text-blue-900 dark:text-blue-300">
                    গোৱালপাৰা পলিটেকনিক
                  </span>
                  <span className="block text-sm sm:text-base font-medium text-slate-700 dark:text-slate-300 tracking-normal pt-0.5">
                    Package No. POLY-14 · <span className="whitespace-nowrap">Estd. 2017</span> · <span className="whitespace-nowrap">East Goalpara – 783121</span>
                  </span>
                </h1>
              </div>
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 max-w-xl leading-relaxed">
                Government diploma engineering institution offering three-year full-time programmes in Civil, Mechanical, and Electrical Engineering under the State Council for Technical Education (SCTE), Assam.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('admissions')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-md transition-colors"
                >
                  <span>{t.applyCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('disclosures')}
                  className="text-sm font-semibold text-blue-800 dark:text-blue-300 hover:underline underline-offset-4 py-2"
                >
                  Mandatory Disclosures &amp; RTI
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-center">
              <HeroCarousel slides={heroSlides} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Latest Notices Ticker with Explicit Pause/Play Control */}
      <section aria-label="Latest Notices Ticker" className="max-w-7xl mx-auto px-4 sm:px-6 -mt-8">
        <div className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 sm:px-4 flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex items-center justify-between sm:justify-start gap-3 shrink-0">
            <span className="font-display text-xs sm:text-sm font-bold text-blue-900 dark:text-blue-300 whitespace-nowrap">
              Latest Notices
            </span>
            <button
              type="button"
              onClick={() => setTickerPaused((prev) => !prev)}
              aria-pressed={tickerPaused}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-slate-300 dark:border-slate-600 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              {tickerPaused ? (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>

          <div
            className="flex-1 overflow-hidden border-t sm:border-t-0 sm:border-l border-slate-200 dark:border-slate-800 pt-2 sm:pt-0 sm:pl-4"
            onMouseEnter={() => setTickerPaused(true)}
            onMouseLeave={() => setTickerPaused(false)}
          >
            <div className={`ticker-track gap-8 text-sm ${tickerPaused ? 'is-paused' : ''}`}>
              {[...noticesData, ...noticesData].map((notice, idx) => (
                <button
                  key={`${notice.id}-${idx}`}
                  type="button"
                  onClick={() => navigate('notices')}
                  className="inline-flex items-center gap-2 text-left text-slate-800 dark:text-slate-200 hover:text-blue-800 dark:hover:text-blue-300 hover:underline underline-offset-2 mr-8 shrink-0"
                >
                  <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                    {notice.date}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{notice.title}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('notices')}
            className="text-xs font-semibold text-blue-800 dark:text-blue-300 hover:underline shrink-0 self-end sm:self-center whitespace-nowrap"
          >
            All Notices →
          </button>
        </div>
      </section>

      {/* 3. Quick-Link Tiles */}
      <section aria-labelledby="quick-links-heading" className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <h2 id="quick-links-heading" className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Student &amp; Public Quick Links
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Direct access to academic portals, schedules, and student welfare services.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          {siteConfig.quickLinks.map((ql) => (
            <button
              key={ql.id}
              type="button"
              onClick={() => navigate(ql.route as PageRoute)}
              className="group text-left p-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-blue-700 dark:hover:border-blue-400 transition-colors flex flex-col justify-between gap-3"
            >
              <div className="w-9 h-9 rounded-md bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                {QUICK_LINK_ICONS[ql.id]}
              </div>
              <div>
                <p className="font-display text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-800 dark:group-hover:text-blue-300">
                  {ql.title}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                  {ql.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Departments Grid */}
      <section aria-labelledby="departments-heading" className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 id="departments-heading" className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Academic Departments
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Three-year AICTE-approved diploma engineering programmes affiliated to SCTE Assam.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('departments')}
            className="text-sm font-semibold text-blue-800 dark:text-blue-300 hover:underline self-start sm:self-auto whitespace-nowrap"
          >
            Compare All Programmes →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {departmentsData.map((dept) => (
            <article
              key={dept.slug}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-800 overflow-hidden border-b border-slate-200 dark:border-slate-800">
                <img
                  src={dept.image}
                  alt={dept.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                    Code: {dept.code} · {dept.intakePlaceholder}
                  </p>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-1">
                    {dept.name}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 line-clamp-3">
                    {dept.overview}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(dept.route as PageRoute)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-800 dark:text-blue-300 hover:underline underline-offset-4 self-start"
                >
                  <span>View Labs, Faculty &amp; Syllabus</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Principal's Message */}
      <section aria-labelledby="principal-heading" className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] max-w-md mx-auto rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 overflow-hidden flex flex-col items-center justify-center">
                {!principalImgFailed && siteConfig.principalMessage.photoUrl ? (
                  <img
                    src={siteConfig.principalMessage.photoUrl}
                    alt={siteConfig.principalMessage.photoPlaceholderLabel}
                    onError={() => setPrincipalImgFailed(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="p-6 text-center">
                    <svg
                      width="64"
                      height="64"
                      viewBox="0 0 64 64"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                      className="mx-auto text-slate-400 dark:text-slate-500 mb-3"
                    >
                      <circle cx="32" cy="22" r="12" stroke="currentColor" strokeWidth="2.5" />
                      <path
                        d="M12 54C12 42.9543 20.9543 34 32 34C43.0457 34 52 42.9543 52 54"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                      {siteConfig.principalMessage.photoPlaceholderLabel}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                From the Desk of the Principal
              </p>
              <h2 id="principal-heading" className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Principal&apos;s Message
              </h2>
              <blockquote className="text-base sm:text-lg font-medium text-slate-800 dark:text-slate-100 leading-relaxed max-w-prose">
                &ldquo;{siteConfig.principalMessage.quote}&rdquo;
              </blockquote>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-prose">
                {siteConfig.principalMessage.body}
              </p>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                <p className="font-display font-bold text-slate-900 dark:text-white">
                  {siteConfig.principalMessage.namePlaceholder}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {siteConfig.principalMessage.designation}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Key Numbers (Placeholder-Marked Tabular Metrics) */}
      <section aria-labelledby="metrics-heading" className="bg-slate-900 text-white py-12 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 id="metrics-heading" className="font-display text-2xl font-bold text-white">
                Institutional Snapshot
              </h2>
                <p className="text-sm text-slate-300 mt-1">
                  Established 1st August 2017 · Package No. POLY-14 · AICTE Approved &amp; SCTE Affiliated
                </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.keyMetrics.map((metric) => (
              <div
                key={metric.id}
                className="rounded-lg border border-slate-700 bg-slate-800/70 p-5 space-y-2"
              >
                <p className="text-sm font-medium text-slate-300">{metric.label}</p>
                <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-white">
                  {metric.value}
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">{metric.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Events & Gallery Preview */}
      <section aria-labelledby="gallery-preview-heading" className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 id="gallery-preview-heading" className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Campus Events &amp; Photo Gallery
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Select any photograph to open the accessible keyboard-navigable lightbox.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('gallery')}
            className="text-sm font-semibold text-blue-800 dark:text-blue-300 hover:underline self-start sm:self-auto whitespace-nowrap"
          >
            Open Full Gallery →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryItems.slice(0, 4).map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group text-left rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden hover:border-blue-700 dark:hover:border-blue-400 transition-colors"
            >
              <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                />
              </div>
              <div className="p-3.5">
                <p className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                  {item.category} · {item.dateLabel}
                </p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white mt-1 line-clamp-2">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <GalleryLightbox
        items={galleryItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
};
