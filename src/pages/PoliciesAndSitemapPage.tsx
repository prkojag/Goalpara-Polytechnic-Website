import React from 'react';
import { usePortal } from '../context/PortalContext';
import siteConfig from '../data/siteConfig.json';
import { PageRoute } from '../types/portal';

const SITEMAP_GROUPS: { heading: string; items: { route: PageRoute; label: string; description: string }[] }[] = [
  {
    heading: 'Main & Institutional',
    items: [
      { route: 'home', label: 'Home', description: 'Hero, ticker, quick links, departments, Principal message, metrics, gallery preview.' },
      { route: 'about', label: 'About Institution', description: 'Governance, SCTE Assam affiliation, AICTE mandate.' },
      { route: 'contact', label: 'Contact & Campus Map', description: 'Mornai Road address, nodal officers, locator map, and CAPTCHA feedback form.' },
      { route: 'gallery', label: 'Events & Photo Gallery', description: 'Campus and laboratory photography with accessible lightbox.' },
    ],
  },
  {
    heading: 'Academic Departments & Students',
    items: [
      { route: 'departments', label: 'All Departments', description: 'Overview of 3-year Diploma programmes.' },
      { route: 'department-civil', label: 'Civil Engineering', description: 'Overview, Faculty, 5 Labs, 6-Sem Syllabus, and Downloads.' },
      { route: 'department-mechanical', label: 'Mechanical Engineering', description: 'Overview, Faculty, Workshops, 6-Sem Syllabus, and Downloads.' },
      { route: 'department-electrical', label: 'Electrical Engineering', description: 'Overview, Faculty, Labs, 6-Sem Syllabus, and Downloads.' },
      { route: 'admissions', label: 'Admissions & FAQ', description: 'Assam PAT counselling, 180-seat intake, ₹3,000 fee, TFW & FAQs.' },
      { route: 'faculty', label: 'Faculty & Staff Directory', description: 'Searchable roster of 31 personnel across 6 institutional units.' },
      { route: 'calendar', label: 'Academic Calendar', description: '2026–2027 SCTE exams, milestones, and Assam Govt. holidays.' },
      { route: 'student-services', label: 'Exams, Hostel, Scholarships & T&P', description: 'SCTE Centre 025, hostel & insurance, NSP/Pragati, NATS & JLEE.' },
      { route: 'notices', label: 'Notice Board', description: 'Searchable and date/category-filterable official circulars.' },
    ],
  },
  {
    heading: 'Statutory & Mandatory Disclosures',
    items: [
      { route: 'disclosures', label: 'AICTE, RTI, ICC & Anti-Ragging', description: 'AICTE PID 1-3512808031, SPIO/FAA officers, ICC, and Anti-Ragging Squad.' },
      { route: 'tenders', label: 'Tenders & Procurement', description: 'Active and archived NIQ notices with official PDF sizes.' },
    ],
  },
  {
    heading: 'GIGW 3.0 Policies & Documentation',
    items: [
      { route: 'terms', label: 'Terms and Conditions', description: 'Standard portal usage terms.' },
      { route: 'privacy', label: 'Privacy Policy', description: 'Visitor data protection and zero-tracking policy.' },
      { route: 'copyright', label: 'Copyright Policy', description: 'Government institutional content reproduction terms.' },
      { route: 'hyperlinking', label: 'Hyperlinking Policy', description: 'External and inbound linking rules.' },
      { route: 'accessibility', label: 'Accessibility Statement', description: 'WCAG 2.1 Level AA and GIGW 3.0 commitment.' },
      { route: 'screen-reader', label: 'Screen Reader Access', description: 'NVDA, JAWS, Narrator, and TalkBack compatibility guide.' },
      { route: 'help-feedback', label: 'Help & Feedback', description: 'Supported document viewers and feedback channels.' },
      { route: 'compliance-docs', label: 'Compliance & Docs Hub', description: 'Design rationale, wireframes, GIGW 3.0 checklist & data registry.' },
    ],
  },
];

export const SitemapPage: React.FC = () => {
  const { navigate } = usePortal();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
          Sitemap
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
          Complete hierarchical map of Goalpara Polytechnic web pages. Every page is reachable within three clicks or fewer.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SITEMAP_GROUPS.map((group) => (
          <section
            key={group.heading}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-4"
          >
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2">
              {group.heading}
            </h2>
            <ul className="space-y-3">
              {group.items.map((item) => (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => navigate(item.route)}
                    className="text-sm font-semibold text-blue-800 dark:text-blue-300 hover:underline text-left"
                  >
                    {item.label}
                  </button>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
};

export type PolicyKind =
  | 'terms'
  | 'privacy'
  | 'copyright'
  | 'hyperlinking'
  | 'accessibility'
  | 'screen-reader'
  | 'help-feedback';

export const PolicyPage: React.FC<{ kind: PolicyKind }> = ({ kind }) => {
  const { navigate } = usePortal();

  const contentMap: Record<PolicyKind, { title: string; paragraphs: string[]; extraTable?: boolean }> = {
    terms: {
      title: 'Terms and Conditions',
      paragraphs: [
        'This website is designed, developed, and maintained to disseminate public academic and administrative information on behalf of Goalpara Polytechnic, Goalpara, Assam.',
        'Though all efforts have been made to ensure accuracy and currency of content, the same should not be construed as a statement of law or used for any legal purposes. In case of any ambiguity or doubts, users are advised to verify with the Office of the Principal or Directorate of Technical Education (DTE), Assam.',
        'Under no circumstances will Goalpara Polytechnic be liable for any expense, loss, or damage including indirect or consequential loss arising from the use of data on this portal.',
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      paragraphs: [
        'As a general rule, this website does not automatically capture any specific personal information from visitors (such as name, phone number, or email address) that allows individual identification.',
        'Where the website requests personal information through the Contact & Feedback form, users are informed of the purpose, and adequate security measures are observed during transmission over HTTPS upon deployment.',
        'We do not sell or share personally identifiable information volunteered on this site with any third-party commercial entity. Accessibility preferences (language, text size, contrast mode) are stored strictly in your browser local storage.',
      ],
    },
    copyright: {
      title: 'Copyright Policy',
      paragraphs: [
        'Material featured on this website may be reproduced free of charge in any format or media without requiring specific permission, subject to the material being reproduced accurately and not being used in a derogatory manner or misleading context.',
        'Wherever the material is being published or issued to others, the source (Goalpara Polytechnic, Goalpara, Assam) must be prominently acknowledged.',
        'Permission to reproduce material identified as being the copyright of a third party must be obtained directly from the respective copyright holders.',
      ],
    },
    hyperlinking: {
      title: 'Hyperlinking Policy',
      paragraphs: [
        'Links to External Websites: At several places on this portal, links to other government portals (such as SCTE Assam, DTE Assam, AICTE, and National Scholarship Portal) may be provided for user convenience. Goalpara Polytechnic is not responsible for the contents and reliability of linked external websites.',
        'Links to Goalpara Polytechnic Website by Other Portals: Prior permission is not required to link directly to the information hosted on this site; however, we do not permit our pages to be loaded into frames on another site. Pages must load into a newly opened browser window.',
      ],
    },
    accessibility: {
      title: 'Accessibility Statement',
      paragraphs: [
        'Goalpara Polytechnic is committed to ensuring digital accessibility for persons with disabilities in accordance with the Guidelines for Indian Government Websites and Apps (GIGW 3.0) and the World Wide Web Consortium (W3C) Web Content Accessibility Guidelines (WCAG) 2.1 Level AA.',
        'Accessibility features implemented on this portal include: Skip to Main Content link, full keyboard navigation with visible focus rings, text-size controls (A- / A / A+), High-Contrast Dark Mode toggle, descriptive alternative text for images, accessible ARIA tabs/accordions/modals, pauseable notice tickers, and document type/size disclosures.',
        `If you encounter any accessibility barrier or require content in an alternative format, please write to the Web Information Manager (${siteConfig.contact.webInformationManager}) via our Contact & Feedback page.`,
      ],
    },
    'screen-reader': {
      title: 'Screen Reader Access',
      paragraphs: [
        'This website complies with WCAG 2.1 Level AA and GIGW 3.0 standards, enabling visitors with visual impairments to navigate using assistive technologies such as screen readers.',
        'Use the "Skip to Main Content" link (first Tab stop on every page) to bypass repetitive header navigation, and use landmark shortcuts (Header, Navigation, Main, Footer) in your screen reader.',
      ],
      extraTable: true,
    },
    'help-feedback': {
      title: 'Help & Feedback',
      paragraphs: [
        'Viewing Information in Various File Formats: Official circulars, syllabi, and tender notices on this website are provided in Portable Document Format (PDF) or standard Office formats. Every link indicates its file type and file size.',
        'To view PDF documents, use any standards-compliant browser PDF viewer, Adobe Acrobat Reader, or open-source viewers such as Okular or SumatraPDF.',
        'To submit suggestions, report broken links, or request corrections to institutional content, please use our validated Enquiry & Feedback Form.',
      ],
    },
  };

  const doc = contentMap[kind];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
        {doc.title}
      </h1>

      <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-4">
        {doc.paragraphs.map((p, idx) => (
          <p key={idx} className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-prose">
            {p}
          </p>
        ))}

        {doc.extraTable && (
          <div className="pt-4 overflow-x-auto">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-3">
              Recommended Compatible Screen Readers
            </h2>
            <table className="w-full text-left border-collapse text-sm border border-slate-200 dark:border-slate-700">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                  <th scope="col" className="px-4 py-2.5 font-semibold text-slate-900 dark:text-white">Screen Reader</th>
                  <th scope="col" className="px-4 py-2.5 font-semibold text-slate-900 dark:text-white">Platform</th>
                  <th scope="col" className="px-4 py-2.5 font-semibold text-slate-900 dark:text-white">Availability</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr>
                  <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-white">NVDA (NonVisual Desktop Access)</td>
                  <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">Windows</td>
                  <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">Free &amp; Open Source</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-white">Windows Narrator</td>
                  <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">Windows 10 / 11</td>
                  <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">Built-in</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-white">JAWS</td>
                  <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">Windows</td>
                  <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">Commercial</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-white">Android TalkBack / Apple VoiceOver</td>
                  <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">Android / iOS / macOS</td>
                  <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">Built-in</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => navigate('contact')}
            className="text-sm font-semibold text-blue-800 dark:text-blue-300 hover:underline"
          >
            Go to Contact &amp; Feedback Form →
          </button>
          <button
            type="button"
            onClick={() => navigate('compliance-docs')}
            className="text-sm font-semibold text-slate-700 dark:text-slate-300 hover:underline"
          >
            View GIGW 3.0 Compliance Docs →
          </button>
        </div>
      </div>
    </div>
  );
};
