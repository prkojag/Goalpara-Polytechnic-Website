import React, { useState } from 'react';
import complianceData from '../data/complianceDocs.json';
import { ComplianceCheckItem, PlaceholderEntry } from '../types/portal';

type DocTab = 'rationale' | 'sitemap' | 'wireframes' | 'checklist' | 'placeholders';

const TABS: { id: DocTab; label: string }[] = [
  { id: 'rationale', label: 'Design Rationale' },
  { id: 'sitemap', label: 'Sitemap & Page List' },
  { id: 'wireframes', label: 'Wireframes' },
  { id: 'checklist', label: 'GIGW 3.0 & WCAG Checklist' },
  { id: 'placeholders', label: 'Data Sync & Staff Guide' },
];

export const ComplianceDocsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DocTab>('rationale');
  const [checkFilter, setCheckFilter] = useState<'all' | 'implemented' | 'college-input'>('all');

  const checklist = (complianceData.checklist as ComplianceCheckItem[]).filter(
    (item) => checkFilter === 'all' || item.status === checkFilter
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="max-w-3xl space-y-2">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
          Compliance, Wireframes &amp; Technical Documentation
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300">
          Complete architectural deliverables for Goalpara Polytechnic: design rationale, sitemap, page wireframes, GIGW 3.0 &amp; WCAG 2.1 AA audit matrix, and the verified institutional data sync registry.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Documentation sections"
        className="flex flex-wrap gap-1.5 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-lg border border-slate-200 dark:border-slate-800"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            id={`doc-tab-${tab.id}`}
            aria-selected={activeTab === tab.id}
            aria-controls={`doc-panel-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-blue-800 text-white dark:bg-blue-600'
                : 'text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 1. Design Rationale */}
      {activeTab === 'rationale' && (
        <section role="tabpanel" id="doc-panel-rationale" aria-labelledby="doc-tab-rationale" className="space-y-6">
          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Color Palette &amp; Contrast System
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {complianceData.rationale.colors.map((c) => (
                <div key={c.token} className="rounded-md border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-white">{c.token}</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300">{c.usage}</p>
                  <p className="text-xs font-mono-tabular text-blue-800 dark:text-blue-300">{c.wcagNote}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-2">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Multilingual Unicode Typography
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {complianceData.rationale.typography}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-2">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Mobile-First Layout &amp; Performance
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {complianceData.rationale.layout}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 2. Sitemap & Page List */}
      {activeTab === 'sitemap' && (
        <section role="tabpanel" id="doc-panel-sitemap" aria-labelledby="doc-tab-sitemap" className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Information Architecture (Max 2 Nav Levels, Reachable in ≤ 3 Clicks)
          </h2>
          <pre className="p-4 rounded-md bg-slate-950 text-slate-100 text-xs sm:text-sm font-mono-tabular overflow-x-auto leading-relaxed">
{`Level 0: Home (/)
├── Level 1: Departments (/departments)
│   ├── Level 2: Civil Engineering (/department-civil) [Overview | Faculty | Labs | Syllabus | Downloads]
│   ├── Level 2: Mechanical Engineering (/department-mechanical)
│   └── Level 2: Electrical Engineering (/department-electrical)
├── Level 1: Academics
│   ├── Level 2: Admissions & FAQ (/admissions)
│   ├── Level 2: Faculty Directory (/faculty)
│   ├── Level 2: Academic Calendar & Timetables (/calendar)
│   └── Level 2: Student Services — Results, Fees & Scholarships (/student-services)
├── Level 1: Notice Board (/notices) [Search, Category & Date Filter]
├── Level 1: Disclosures & Institute
│   ├── Level 2: About Institution (/about)
│   ├── Level 2: Mandatory Disclosures — AICTE, Anti-Ragging, ICC, RTI (/disclosures)
│   ├── Level 2: Tenders & Procurement (/tenders)
│   ├── Level 2: Photo Gallery with Lightbox (/gallery)
│   ├── Level 2: Contact, Campus Map & CAPTCHA Form (/contact)
│   └── Level 2: Compliance & Docs Hub (/compliance-docs)
└── Footer GIGW 3.0 Mandatory Links (1 Click from Any Page)
    ├── Sitemap (/sitemap) · Screen Reader Access (/screen-reader)
    ├── Terms (/terms) · Privacy (/privacy) · Copyright (/copyright)
    └── Hyperlinking (/hyperlinking) · Accessibility Statement (/accessibility) · Help (/help-feedback)`}
          </pre>
        </section>
      )}

      {/* 3. Wireframes */}
      {activeTab === 'wireframes' && (
        <section role="tabpanel" id="doc-panel-wireframes" aria-labelledby="doc-tab-wireframes" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              01. Home Page Wireframe
            </h2>
            <pre className="p-3.5 rounded bg-slate-950 text-slate-100 text-xs font-mono-tabular overflow-x-auto">
{`┌──────────────────────────────────────────────────┐
│ [Skip Link] | Screen Reader | Search | A- A A+   │
│ High Contrast | EN · অসমীয়া · हिन्दी              │
├──────────────────────────────────────────────────┤
│ [Crest] Goalpara Polytechnic | Nav (5) | [Apply] │
├────────────────────────┬─────────────────────────┤
│ Affiliation + H1 Title │ Campus Hero Photo (16:9)│
│ [Apply for Admission]  │                         │
├────────────────────────┴─────────────────────────┤
│ Latest Notices Ticker [Pause/Play] ──────────►   │
├──────────────────────────────────────────────────┤
│ Quick Links (7 Tiles: Admission -> Scholarships) │
├─────────────┬─────────────┬──────────────────────┤
│ Civil Engg. │ Mech. Engg. │ Electrical Engg.     │
├─────────────┴─────────────┴──────────────────────┤
│ Principal Portrait (WebP)    | Message & Quote  │
├──────────────────────────────────────────────────┤
│ Key Numbers: 30 Bighas | 180 Seats | 31 | 2017  │
├──────────────────────────────────────────────────┤
│ Gallery Preview (4 Cards -> Accessible Lightbox) │
├──────────────────────────────────────────────────┤
│ GIGW 3.0 Footer: Address | Policies | Map | Date │
└──────────────────────────────────────────────────┘`}
            </pre>
          </div>

          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              02. Department Page Wireframe
            </h2>
            <pre className="p-3.5 rounded bg-slate-950 text-slate-100 text-xs font-mono-tabular overflow-x-auto">
{`┌──────────────────────────────────────────────────┐
│ Breadcrumbs: Home > Departments > Civil Engg.    │
├──────────────────────────┬───────────────────────┤
│ Dept Code & Intake       │ Department Lab Image  │
│ H1: Dept. of [Branch]    │ (4:3 Cover)           │
│ HOD & Duration Metadata  │                       │
├──────────────────────────┴───────────────────────┤
│ ARIA Tabs: [Overview][Faculty][Labs][Syl][Down]  │
├──────────────────────────────────────────────────┤
│ Active Tab Panel Content:                        │
│ • Overview + Outcomes + Quick Facts Table        │
│ • Faculty Grid (filtered to branch)              │
│ • Labs Grid (room code, capacity, equipment)     │
│ • Syllabus Table (PDF + Size + Accessible tag)   │
│ • Downloads List (PDF/DOCX + Size)               │
└──────────────────────────────────────────────────┘`}
            </pre>
          </div>

          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              03. Notice Board Wireframe
            </h2>
            <pre className="p-3.5 rounded bg-slate-950 text-slate-100 text-xs font-mono-tabular overflow-x-auto">
{`┌──────────────────────────────────────────────────┐
│ Breadcrumbs: Home > Notice Board                 │
├──────────────────────────────────────────────────┤
│ H1: Notice Board & Official Circulars            │
├──────────────────────────────────────────────────┤
│ [Search Keyword] [From Date] [To Date] [Reset]   │
│ Category Tabs: [All][Adm][Exam][Schol][Tender]   │
├──────────────────────────────────────────────────┤
│ Live Result Count (aria-live="polite")           │
│ ┌──────────────────────────────────────────────┐ │
│ │ 2026-12-15 · Admission · Admission Cell      │ │
│ │ Notice Headline & Concise Summary            │ │
│ │ [PDF Attachment · 340 KB · Tagged PDF]       │ │
│ └──────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────┘`}
            </pre>
          </div>

          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              04. Contact &amp; Feedback Wireframe
            </h2>
            <pre className="p-3.5 rounded bg-slate-950 text-slate-100 text-xs font-mono-tabular overflow-x-auto">
{`┌──────────────────────────────────────────────────┐
│ Breadcrumbs: Home > Contact & Feedback           │
├──────────────────────┬───────────────────────────┤
│ Official Address     │ Enquiry & Feedback Form   │
│ Phone / Email / Hours│ • Full Name *             │
│                      │ • Email * / Phone         │
├──────────────────────┤ • Category Select         │
│ Campus Locator Map   │ • Message *               │
│ SVG Schematic +      │ • Accessible Math CAPTCHA │
│ Coordinates Note     │   [a + b = ?] [Refresh]   │
│                      │ [Submit Enquiry]          │
└──────────────────────┴───────────────────────────┘`}
            </pre>
          </div>
        </section>
      )}

      {/* 4. GIGW 3.0 & WCAG Checklist */}
      {activeTab === 'checklist' && (
        <section role="tabpanel" id="doc-panel-checklist" aria-labelledby="doc-tab-checklist" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              GIGW 3.0 &amp; WCAG 2.1 AA Compliance Matrix
            </h2>
            <div className="flex gap-1.5">
              {(
                [
                  { id: 'all', label: 'All Items' },
                  { id: 'implemented', label: 'Done in Build' },
                  { id: 'college-input', label: 'Needs College Input' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setCheckFilter(f.id)}
                  aria-pressed={checkFilter === f.id}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                    checkFilter === f.id
                      ? 'bg-blue-800 text-white dark:bg-blue-600'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70">
                  <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Ref</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Pillar</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Requirement</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Status</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {checklist.map((item) => (
                  <tr key={item.id}>
                    <td className="px-4 py-3 font-mono-tabular text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {item.guidelineRef}
                    </td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-300 whitespace-nowrap">{item.pillar}</td>
                    <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">{item.requirement}</td>
                    <td className="px-4 py-3 whitespace-nowrap font-semibold">
                      {item.status === 'implemented' ? (
                        <span className="text-emerald-700 dark:text-emerald-400">Done in Build</span>
                      ) : (
                        <span className="text-amber-700 dark:text-amber-400">Needs College Input</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-300">{item.implementationNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 5. Placeholders & Staff Editing Guide */}
      {activeTab === 'placeholders' && (
        <section role="tabpanel" id="doc-panel-placeholders" aria-labelledby="doc-tab-placeholders" className="space-y-6">
          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              How Non-Technical Staff Update Content (JSON / S3WaaS Ready)
            </h2>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
              All dynamic institutional records are isolated inside plain JSON data files (<code className="font-mono-tabular text-xs">src/data/notices.json</code>, <code className="font-mono-tabular text-xs">src/data/faculty.json</code>, <code className="font-mono-tabular text-xs">src/data/departments.json</code>, <code className="font-mono-tabular text-xs">src/data/tenders.json</code>, and <code className="font-mono-tabular text-xs">src/data/siteConfig.json</code>). College staff only need to edit text values or add a new JSON entry to publish notices, update faculty profiles, or attach accessible PDFs—without touching layout code.
            </p>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70">
                  <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Area</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Institutional Record</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Sync Status</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Staff Maintenance Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {(complianceData.placeholders as PlaceholderEntry[]).map((ph) => (
                  <tr key={ph.id}>
                    <td className="px-4 py-3 font-medium text-slate-900 dark:text-white whitespace-nowrap">{ph.area}</td>
                    <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{ph.item}</td>
                    <td className="px-4 py-3 font-mono-tabular text-xs text-slate-600 dark:text-slate-300">{ph.currentMarker}</td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{ph.requiredFromCollege}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
