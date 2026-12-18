import React, { useState } from 'react';
import { ShieldCheck, Scale, FileCheck, AlertTriangle, Users } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import siteConfig from '../data/siteConfig.json';
import tendersData from '../data/tenders.json';
import { TenderItem } from '../types/portal';
import { AccessibleFileLink } from '../components/AccessibleFileLink';
import { filterTenders } from '../utils/portalData';

export const AboutPage: React.FC = () => {
  const { navigate } = usePortal();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="max-w-3xl space-y-3">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
          About Goalpara Polytechnic
        </h1>
        <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          Established on 1st August 2017 by the Government of Assam under the Centrally Funded Scheme (Package No. POLY-14), Goalpara Polytechnic is a premier technical education institute spanning 30 Bighas (9.17 Acres) at Mornai Road, Beltola Chariali, East Goalpara. Approved by AICTE and affiliated to SCTE Assam (Centre Code: 025), it delivers three-year diploma engineering programmes with an initial Phase-1 outlay of ₹12.30 Crores.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Vision &amp; Institutional Mission
          </h2>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            <strong>Vision:</strong> To emerge as a leading technical institute in Lower Assam empowering students from diverse backgrounds with engineering skill, ethics, and industrial readiness.
          </p>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
            <li><strong>M1 (Skill Mastery):</strong> Impart hands-on practical training in Civil, Mechanical, and Electrical workshops alongside classroom theory.</li>
            <li><strong>M2 (Industry Alignment):</strong> Foster mandatory 4–6 week industrial internships, NATS apprenticeships, and JLEE academic progression.</li>
            <li><strong>M3 (Social Responsibility):</strong> Nurture safety-conscious, ethical diploma engineers contributing to Assam&apos;s regional infrastructure and utilities.</li>
          </ul>
        </section>

        <section className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Governance, Campus &amp; Phase-1 Outlay
          </h2>
          <dl className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
            <div className="py-2 flex justify-between gap-4">
              <dt className="text-slate-500 dark:text-slate-400">Controlling Directorate</dt>
              <dd className="font-medium text-slate-900 dark:text-white text-right">DTE, Assam</dd>
            </div>
            <div className="py-2 flex justify-between gap-4">
              <dt className="text-slate-500 dark:text-slate-400">Affiliating Board</dt>
              <dd className="font-medium text-slate-900 dark:text-white text-right">SCTE, Assam (Centre Code: 025)</dd>
            </div>
            <div className="py-2 flex justify-between gap-4">
              <dt className="text-slate-500 dark:text-slate-400">AICTE Permanent ID</dt>
              <dd className="font-mono-tabular font-medium text-slate-900 dark:text-white text-right">1-3512808031 (EoA 2025–26)</dd>
            </div>
            <div className="py-2 flex justify-between gap-4">
              <dt className="text-slate-500 dark:text-slate-400">Campus Footprint</dt>
              <dd className="font-medium text-slate-900 dark:text-white text-right">30 Bighas (9.17 Acres)</dd>
            </div>
            <div className="py-2 flex justify-between gap-4">
              <dt className="text-slate-500 dark:text-slate-400">Phase-1 Outlay &amp; Library</dt>
              <dd className="font-medium text-slate-900 dark:text-white text-right">₹12.30 Cr · e-Granthalaya (5,000+ vols)</dd>
            </div>
            <div className="py-2 flex justify-between gap-4">
              <dt className="text-slate-500 dark:text-slate-400">Head of Institution</dt>
              <dd className="font-medium text-slate-900 dark:text-white text-right">{siteConfig.principalMessage.namePlaceholder}</dd>
            </div>
          </dl>
        </section>
      </div>

      <section className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-3">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Infrastructure Outlay Breakdown &amp; Campus Boundaries
        </h2>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          Phase-1 capital expenditure under Package No. POLY-14 comprises Civil Works (₹8.00 Crores), Laboratory Machinery &amp; Equipment (₹3.59 Crores), Academic Furniture (₹56.03 Lakhs), and Library Books &amp; NIC e-Granthalaya Automation (₹15.00 Lakhs). Campus boundaries: West — D.N. Singha Stadium; North — Beltola Chariali &amp; Mornai Road; South — ITI Goalpara Campus; East — Green Residential Buffer.
        </p>
      </section>

      <div className="flex flex-wrap gap-4">
        <button
          type="button"
          onClick={() => navigate('departments')}
          className="px-4 py-2.5 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-md"
        >
          Explore Academic Departments
        </button>
        <button
          type="button"
          onClick={() => navigate('disclosures')}
          className="px-4 py-2.5 text-sm font-semibold border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          View Mandatory Disclosures &amp; RTI
        </button>
      </div>
    </div>
  );
};

export const MandatoryDisclosuresPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="max-w-3xl space-y-2">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
          Mandatory Disclosures, RTI &amp; Statutory Committees
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300">
          Verified statutory disclosures under AICTE, DTE Assam, UGC/AICTE Anti-Ragging Regulations, PoSH Act 2013, and Section 4(1)(b) of the Right to Information Act, 2005.
        </p>
      </div>

      {/* 1. AICTE Mandatory Disclosure */}
      <section aria-labelledby="aicte-heading" className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <FileCheck className="w-5 h-5 text-blue-800 dark:text-blue-400" aria-hidden="true" />
          <h2 id="aicte-heading" className="font-display text-xl font-bold text-slate-900 dark:text-white">
            AICTE Approval, Safety Clearances &amp; Institutional Registry
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              <tr>
                <th scope="row" className="py-3 pr-4 font-semibold text-slate-900 dark:text-white w-1/3">AICTE Permanent Institute ID</th>
                <td className="py-3 font-mono-tabular text-slate-700 dark:text-slate-300">1-3512808031</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-4 font-semibold text-slate-900 dark:text-white">Founding Letter of Approval (LoA) &amp; EoA</th>
                <td className="py-3 font-mono-tabular text-slate-700 dark:text-slate-300">F.No. Eastern/2017/1-3399607211 (Dated 30-April-2017) · Current: EoA 2025–26</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-4 font-semibold text-slate-900 dark:text-white">Affiliating Board &amp; Centre Code</th>
                <td className="py-3 text-slate-700 dark:text-slate-300">State Council for Technical Education (SCTE), Assam · Centre Code: 025</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-4 font-semibold text-slate-900 dark:text-white">Sanctioned Intake &amp; Land</th>
                <td className="py-3 text-slate-700 dark:text-slate-300">180 Seats/Year (60 Civil, 60 Mechanical, 60 Electrical) · 30 Bighas (9.17 Acres) · ₹12.30 Cr Phase-1 Outlay</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-4 font-semibold text-slate-900 dark:text-white">Building &amp; Structural Stability Order</th>
                <td className="py-3 font-mono-tabular text-slate-700 dark:text-slate-300">Assam PWD Work Order: GMC.78/2012/23-A (Poly-14)</td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-4 font-semibold text-slate-900 dark:text-white">Fire &amp; Potable Water Clearances</th>
                <td className="py-3 text-slate-700 dark:text-slate-300">Fire NOC Ref: FES/GLP/CERT/882/PWD · Assam PHED Chemical &amp; Microbial Water Test Clearance</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
          <AccessibleFileLink
            file={{
              label: 'AICTE Extension of Approval & Compliance Dossier',
              fileType: 'PDF',
              fileSize: '520 KB',
              accessibleTag: 'Official AICTE / College Disclosure',
              url: 'https://goalparapolytechnic.com/compliance/',
            }}
          />
          <AccessibleFileLink
            file={{
              label: 'Statutory Committees & Safety Clearances Record',
              fileType: 'PDF',
              fileSize: '410 KB',
              accessibleTag: 'Official Institute Disclosure',
              url: 'https://goalparapolytechnic.com/committees/',
            }}
          />
        </div>
      </section>

      {/* 2. Anti-Ragging & Grievance Redressal */}
      <section aria-labelledby="antiragging-heading" className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <AlertTriangle className="w-5 h-5 text-blue-800 dark:text-blue-400" aria-hidden="true" />
          <h2 id="antiragging-heading" className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Anti-Ragging Squad &amp; Grievance Redressal Committee (GRC)
          </h2>
        </div>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
          Zero-tolerance ragging policy under AICTE &amp; UGC Regulations. Students may submit anonymous complaints online at{' '}
          <a
            href="https://www.antiragging.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-800 dark:text-blue-300 underline"
          >
            www.antiragging.in
          </a>{' '}
          or call the 24×7 Toll-Free Helpline (<span className="font-mono-tabular font-semibold">1800-180-5522</span> · <span className="font-mono-tabular">helpline@antiragging.in</span>).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="rounded-md border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
            <h3 className="font-display font-bold text-slate-900 dark:text-white">Anti-Ragging Squad</h3>
            <p className="text-slate-600 dark:text-slate-300">Chairperson: Mr. Ananta Kumar Nath (Principal)</p>
            <p className="text-slate-600 dark:text-slate-300">Convener: Mr. Tapash Kumar Ghosh (Selection Grade Lecturer, Mech.)</p>
            <p className="text-slate-600 dark:text-slate-300">Patrol Officers: Mr. Ratan Kumar Ghosh (Civil), Mr. Dwijendra Kumar Roy (Elect), Mrs. Bijuli Goswami (Mech), Miss Karabee Devi (TPO)</p>
            <p className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">Campus Line: 03663-241224 · National Helpline: 1800-180-5522</p>
          </div>
          <div className="rounded-md border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
            <h3 className="font-display font-bold text-slate-900 dark:text-white">Grievance Redressal Committee (GRC)</h3>
            <p className="text-slate-600 dark:text-slate-300">Chairperson: Mr. Ananta Kumar Nath (Principal)</p>
            <p className="text-slate-600 dark:text-slate-300">Convener: Mrs. Bijuli Goswami (HOD Mech) · +91-9864013085</p>
            <p className="text-slate-600 dark:text-slate-300">Members: Mr. Ratan Kumar Ghosh, Mr. Dwijendra Kumar Roy, Dr. Sagarika Patowary</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Email: <span className="font-mono-tabular">bijuliaei@gmail.com</span> · SLAs: 48 hrs ack / 7 working days review / 15 working days final order
            </p>
          </div>
        </div>
      </section>

      {/* 3. Internal Complaints Committee (ICC) & SC/ST/OBC Cell */}
      <section aria-labelledby="icc-heading" className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-6">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-blue-800 dark:text-blue-400" aria-hidden="true" />
          <h2 id="icc-heading" className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Internal Complaints Committee (ICC) &amp; SC/ST/OBC Cell
          </h2>
        </div>

        <div className="space-y-3">
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
            Constituted under Order <span className="font-mono-tabular font-medium">GOA(AICTE)-37/2018/383(b)</span> in compliance with the PoSH Act, 2013 to protect students, faculty, and staff.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="rounded-md border border-slate-200 dark:border-slate-800 p-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">Presiding Officer (ICC)</p>
              <p className="font-semibold text-slate-900 dark:text-white mt-1">Dr. Sagarika Patowary (Lecturer, Civil, Ph.D.)</p>
              <p className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400 mt-1">icc.polyglp@assam.gov.in · 03663-241224</p>
            </div>
            <div className="rounded-md border border-slate-200 dark:border-slate-800 p-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">Faculty Members</p>
              <p className="font-semibold text-slate-900 dark:text-white mt-1">Mrs. Bijuli Goswami &amp; Miss Chandana Rajbongshi</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Senior Teaching Representatives</p>
            </div>
            <div className="rounded-md border border-slate-200 dark:border-slate-800 p-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">Staff Representative</p>
              <p className="font-semibold text-slate-900 dark:text-white mt-1">Mr. Mridul Kumar Rabha (Junior Assistant)</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Administrative Member</p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-800 dark:text-blue-400" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              SC / ST / OBC Prevention of Discrimination Committee (Memo: Goalpoly(E)/AICTE-37/2018)
            </h3>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300">
            <strong>Chairman:</strong> Mr. Dwijendra Kumar Roy (Senior Lecturer, Electrical) ·{' '}
            <strong>Liaison Officer / Secretary:</strong> Er. Mridul Kumar Rabha ·{' '}
            <strong>Members:</strong> Mr. Sourav Nath (Mech.), Dr. Sagarika Patowary (Civil), Md. Mofizul Islam (Elect.).
          </p>
        </div>
      </section>

      {/* 4. Right to Information (RTI) */}
      <section aria-labelledby="rti-heading" className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <Scale className="w-5 h-5 text-blue-800 dark:text-blue-400" aria-hidden="true" />
          <h2 id="rti-heading" className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Right to Information (Section 4(1)(b), RTI Act, 2005)
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70">
                <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Statutory Role</th>
                <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Designated Officer</th>
                <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Official Contact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">State Public Information Officer (SPIO)</td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">Mr. Pranab Kumar Ojah, HOD (i/c), Civil Engineering (Ground Floor, Block A)</td>
                <td className="px-4 py-3 font-mono-tabular text-xs text-slate-600 dark:text-slate-300">rti.polyglp@assam.gov.in · 03663-241224</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">First Appellate Authority (FAA)</td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">Mr. Ananta Kumar Nath, Principal, Goalpara Polytechnic</td>
                <td className="px-4 py-3 font-mono-tabular text-xs text-slate-600 dark:text-slate-300">{siteConfig.contact.email} · +91-9435122373</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">Application Fee &amp; Statutory Timelines</td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-300">₹10 Application Fee (₹2/page A4/A3, BPL exempt) · Apply online at rtionline.assam.gov.in</td>
                <td className="px-4 py-3 font-mono-tabular text-xs text-slate-600 dark:text-slate-300">30 days standard · 48 hrs life/liberty · 40 days 3rd party</td>
              </tr>
            </tbody>
          </table>
        </div>

        <AccessibleFileLink
          file={{
            label: 'RTI Section 4(1)(b) Proactive Disclosure Register',
            fileType: 'PDF',
            fileSize: '490 KB',
            accessibleTag: 'Official RTI Portal Record',
            url: 'https://goalparapolytechnic.com/rti/',
          }}
        />
      </section>
    </div>
  );
};

export const TendersPage: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Archived'>('All');

  const items = filterTenders(tendersData as TenderItem[], statusFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
            Tenders &amp; Quotations
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
            Official notices inviting quotations (NIQ) and procurement updates from Goalpara Polytechnic. For e-procurement tenders, refer to the Government of Assam e-Tender / GeM portals.
          </p>
        </div>

        <div className="flex gap-1.5">
          {(['All', 'Active', 'Archived'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              aria-pressed={statusFilter === st}
              className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                statusFilter === st
                  ? 'bg-blue-800 text-white dark:bg-blue-600'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {items.map((tender) => (
          <article
            key={tender.id}
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-3"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
              <span>Ref: {tender.referenceNo}</span>
              <span aria-hidden="true">·</span>
              <span>Published: {tender.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>Closing: {tender.closingDate}</span>
              <span aria-hidden="true">·</span>
              <span
                className={`font-semibold ${
                  tender.status === 'Active'
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                {tender.status}
              </span>
            </div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {tender.title}
            </h2>
            <AccessibleFileLink file={tender.attachment} />
          </article>
        ))}
      </div>
    </div>
  );
};
