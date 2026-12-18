import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import calendarData from '../data/calendar.json';
import departmentsData from '../data/departments.json';
import { CalendarEvent, PageRoute } from '../types/portal';
import { AccessibleFileLink } from '../components/AccessibleFileLink';
import { filterCalendarEvents } from '../utils/portalData';

const ADMISSION_FAQS = [
  {
    id: 'faq-1',
    q: 'How are admissions conducted for 3-year Diploma programmes at Goalpara Polytechnic?',
    a: 'All 180 first-year seats (60 each in Civil, Mechanical, and Electrical Engineering) are filled strictly on merit through the Assam Polytechnic Admission Test (PAT) conducted by the Directorate of Technical Education (DTE), Assam, followed by centralized online counselling at dte.assam.gov.in.',
  },
  {
    id: 'faq-2',
    q: 'What is the minimum academic eligibility for 1st Semester Diploma admission?',
    a: 'Candidates must pass HSLC (Class 10) or equivalent in a single sitting with Mathematics and Science as compulsory subjects, securing at least 40% aggregate in Maths & Science for General/OBC candidates, 35% for SC, and 33% for STP/STH candidates.',
  },
  {
    id: 'faq-3',
    q: 'What is the annual tuition fee and are AICTE Tuition Fee Waiver (TFW) seats available?',
    a: 'The Government of Assam gazetted tuition fee is ₹3,000 per year. An additional 5% supernumerary seats are reserved under the AICTE Tuition Fee Waiver (TFW) scheme for meritorious students whose annual parental income is below ₹8.00 Lakhs (100% tuition fee waiver). Reservation follows State norms: OBC/MOBC 15%, SC 7%, STP 10%, STH 5%, EWS 10%, Divyangjan/PwD 3%.',
  },
  {
    id: 'faq-4',
    q: 'Is Lateral Entry available into the 3rd Semester?',
    a: 'Yes, candidates who have passed a 2-year ITI trade or 10+2 Vocational stream in the relevant engineering discipline can enter directly into the 3rd Semester via DTE Assam Lateral Entry counselling.',
  },
  {
    id: 'faq-5',
    q: 'Which documents are required during physical reporting and who heads verification?',
    a: 'Carry original Assam PAT Admit Card & Rank Card, DTE Allotment Letter, HSLC Marksheet & Pass Certificate, Assam Permanent Resident Certificate (PRC), Caste/EWS/PwD/TFW Income Certificate (if applicable), Anti-Ragging Affidavit, and passport photographs. Verification is coordinated by the Institute Admission Verification Cell (Mr. Krishnab Barman, Office Desk: 03663-241224).',
  },
];

export const AdmissionsPage: React.FC = () => {
  const { navigate } = usePortal();
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
          Admissions, Assam PAT &amp; Fee Structure
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 max-w-3xl">
          Admissions to all 180 seats across three engineering branches follow the Assam PAT centralized merit counselling conducted by the Directorate of Technical Education (DTE), Assam. State Tuition Fee: ₹3,000/year (+ 5% AICTE TFW seats).
        </p>
      </div>

      {/* Programmes & Sanctioned Intake Table */}
      <section aria-labelledby="intake-heading" className="space-y-4">
        <h2 id="intake-heading" className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Offered Diploma Programmes &amp; Sanctioned Intake (180 Seats)
        </h2>
        <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70">
                <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Branch Code</th>
                <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Programme Name</th>
                <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Duration</th>
                <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Sanctioned Intake</th>
                <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Syllabus &amp; Labs</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {departmentsData.map((d) => (
                <tr key={d.slug}>
                  <td className="px-4 py-3.5 font-mono-tabular font-semibold text-slate-900 dark:text-white">{d.code}</td>
                  <td className="px-4 py-3.5 font-medium text-slate-900 dark:text-white">Diploma in {d.name}</td>
                  <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300">3 Years (6 Semesters)</td>
                  <td className="px-4 py-3.5 font-mono-tabular text-slate-700 dark:text-slate-300">{d.intakePlaceholder}</td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => navigate(d.route as PageRoute)}
                      className="text-sm font-semibold text-blue-800 dark:text-blue-300 hover:underline"
                    >
                      View {d.code} Details →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Admission Brochure & Official Portal References */}
      <section aria-labelledby="admission-docs-heading" className="space-y-3">
        <h2 id="admission-docs-heading" className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Information Brochure, Fee Structure &amp; Reporting Guidelines
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AccessibleFileLink
            file={{
              label: 'Assam PAT Admissions Guide, Eligibility & Reservation Matrix',
              fileType: 'PDF',
              fileSize: '820 KB',
              accessibleTag: 'Official Goalpara Polytechnic Admission Portal',
              url: 'https://goalparapolytechnic.com/admissions/',
            }}
          />
          <AccessibleFileLink
            file={{
              label: 'DTE Assam Polytechnic Admission Test (PAT) Centralized Counselling',
              fileType: 'WEB',
              fileSize: 'Official Portal',
              accessibleTag: 'Directorate of Technical Education Assam',
              url: 'https://dte.assam.gov.in/',
            }}
          />
        </div>
      </section>

      {/* Admission FAQ Accordion */}
      <section aria-labelledby="faq-heading" className="space-y-4">
        <h2 id="faq-heading" className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Admission Frequently Asked Questions
        </h2>
        <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
          {ADMISSION_FAQS.map((item) => {
            const isOpen = openFaq === item.id;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    onClick={() => setOpenFaq(isOpen ? null : item.id)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                  >
                    <span className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white">
                      {item.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 shrink-0 text-blue-800 dark:text-blue-400" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-5 h-5 shrink-0 text-slate-500" aria-hidden="true" />
                    )}
                  </button>
                </h3>
                {isOpen && (
                  <div id={`${item.id}-panel`} className="px-5 pb-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-prose">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export const AcademicCalendarPage: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');
  const categories = ['All', 'Academic', 'Examination', 'Holiday', 'Institutional'];

  const events = filterCalendarEvents(calendarData as CalendarEvent[], filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
            Academic Calendar &amp; Schedules (2026–2027)
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
            Official 2026–2027 session schedule of Government of Assam gazetted holidays, SCTE semester examinations, and institutional milestones.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                filter === c
                  ? 'bg-blue-800 text-white dark:bg-blue-600'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
        Showing {events.length} of {(calendarData as CalendarEvent[]).length} scheduled events
      </p>

      <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70">
              <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Month</th>
              <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Dates</th>
              <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Category</th>
              <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Event &amp; Remarks</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {events.map((ev) => (
              <tr key={ev.id}>
                <td className="px-4 py-3.5 font-medium text-slate-900 dark:text-white whitespace-nowrap">{ev.month}</td>
                <td className="px-4 py-3.5 font-mono-tabular text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">{ev.dateRange}</td>
                <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300 whitespace-nowrap">{ev.category}</td>
                <td className="px-4 py-3.5">
                  <p className="font-semibold text-slate-900 dark:text-white">{ev.title}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{ev.details}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const StudentServicesPage: React.FC = () => {
  const { navigate } = usePortal();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
          Student Services: Examinations, Hostel, Scholarships &amp; T&amp;P
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 mt-2 max-w-3xl">
          Official support services for SCTE Assam examinations (Centre Code: 025), state fees &amp; hostel facilities, financial scholarships, and Training &amp; Placement (T&amp;P / NATS / JLEE).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            SCTE Assam Examination Cell (Centre Code: 025)
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            Operates under the <strong>70:30 evaluation scheme</strong> (70% End-Semester Board Examination with 35% min pass &amp; 40% aggregate + 30% Internal Sessional) with mandatory <strong>75% class attendance</strong> and a 15-day re-scrutiny window. Branch Executive: <strong>Mr. Sapna Das</strong> (<span className="font-mono-tabular">03663-241224</span>). SCTE Assam HQ: DTE Campus, Kahilipara, Guwahati – 781019 (<span className="font-mono-tabular">0361-2382270</span>).
          </p>
          <div className="flex flex-wrap gap-4 pt-1">
            <button
              type="button"
              onClick={() => navigate('notices')}
              className="text-sm font-semibold text-blue-800 dark:text-blue-300 hover:underline"
            >
              Check Exam Circulars →
            </button>
            <AccessibleFileLink
              file={{
                label: 'SCTE Assam Exam Portal (scteassam.in)',
                fileType: 'WEB',
                fileSize: 'Official',
                accessibleTag: 'SCTE Assam HQ',
                url: 'https://scteassam.in/',
              }}
              compact
            />
          </div>
        </article>

        <article className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Tuition Fees, Hostel &amp; Student Insurance
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            State gazetted diploma tuition fee is <strong>₹3,000 per year</strong> (collected via Assam Govt. / Samarth modes). On-campus hostel accommodation is allotted on merit and distance, equipped with backup generator power, RO/UV PHED-tested drinking water, and student mess. Enrolled students are covered under Group Accidental Student Insurance through <strong>Oriental Insurance Company Ltd.</strong>
          </p>
          <AccessibleFileLink
            file={{
              label: 'Campus Infrastructure & Hostel Facilities Overview',
              fileType: 'WEB',
              fileSize: 'Portal Guide',
              accessibleTag: 'Goalpara Polytechnic',
              url: 'https://goalparapolytechnic.com/campus-infrastructure/',
            }}
            compact
          />
        </article>

        <article className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Scholarships &amp; Verification Desk
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            Students may apply for <strong>National Scholarship Portal (NSP)</strong> pre/post-matric schemes, <strong>AICTE Pragati Scholarship</strong> (₹50,000/yr for girl students), <strong>AICTE Saksham Scholarship</strong> (₹50,000/yr for differently-abled students), and <strong>UGC Ishan Uday NER</strong> grants. Institute Verification Officer: <strong>Mr. Krishnab Barman</strong> (<span className="font-mono-tabular">03663-241224</span>).
          </p>
          <button
            type="button"
            onClick={() => navigate('contact')}
            className="text-sm font-semibold text-blue-800 dark:text-blue-300 hover:underline"
          >
            Contact Scholarship Verification Desk →
          </button>
        </article>

        <article className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Training &amp; Placement Cell (NATS &amp; JLEE)
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            Located on the 1st Floor, Academic Block B. Head TPO: <strong>Miss Karabee Devi</strong> (<span className="font-mono-tabular">9365821286</span>, <span className="font-mono-tabular">devik3204@gmail.com</span>); Coordinator: <strong>Mr. Jigyas Das</strong> (<span className="font-mono-tabular">7002143604</span>). Facilitates mandatory 4–6 week industrial internships, <strong>NATS</strong> apprenticeships, <strong>JLEE</strong> B.Tech lateral entry (AEC, JEC, BBEC, BVEC), and PSU drives (APDCL, OIL, ONGC, IOCL, NHPC, PGCIL, PWD, RRB JE).
          </p>
          <AccessibleFileLink
            file={{
              label: 'Training & Placement Cell and NATS Portal Guide',
              fileType: 'WEB',
              fileSize: 'Official',
              accessibleTag: 'Goalpara Polytechnic T&P',
              url: 'https://goalparapolytechnic.com/training-placement/',
            }}
            compact
          />
        </article>
      </div>
    </div>
  );
};
