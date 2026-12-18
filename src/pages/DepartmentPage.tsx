import React, { useState } from 'react';
import { ArrowRight, Users, FlaskConical, BookOpen, Download } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import departmentsData from '../data/departments.json';
import facultyData from '../data/faculty.json';
import { DepartmentData, DepartmentSlug, PageRoute } from '../types/portal';
import { AccessibleFileLink } from '../components/AccessibleFileLink';

type DeptTab = 'overview' | 'faculty' | 'labs' | 'syllabus' | 'downloads';

const TABS: { id: DeptTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'faculty', label: 'Faculty' },
  { id: 'labs', label: 'Labs & Workshops' },
  { id: 'syllabus', label: 'Syllabus' },
  { id: 'downloads', label: 'Downloads' },
];

export const DepartmentPage: React.FC<{ slug?: DepartmentSlug }> = ({ slug }) => {
  const { navigate } = usePortal();
  const [activeTab, setActiveTab] = useState<DeptTab>('overview');

  if (!slug) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
            Academic Departments
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
            Goalpara Polytechnic conducts three-year full-time diploma engineering programmes affiliated to the State Council for Technical Education (SCTE), Assam and approved by AICTE.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(departmentsData as DepartmentData[]).map((dept) => (
            <article
              key={dept.slug}
              className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-800">
                <img
                  src={dept.image}
                  alt={dept.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                    Code: {dept.code} · {dept.intakePlaceholder}
                  </p>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mt-1">
                    Department of {dept.name}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
                    {dept.overview}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(dept.route as PageRoute)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-md self-start"
                >
                  <span>Open Department</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  const department = (departmentsData as DepartmentData[]).find((d) => d.slug === slug) || (departmentsData[0] as DepartmentData);
  const deptFaculty = facultyData.filter((f) => f.departmentSlug === department.slug);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowRight') {
      const next = TABS[(index + 1) % TABS.length];
      setActiveTab(next.id);
    } else if (e.key === 'ArrowLeft') {
      const prev = TABS[(index - 1 + TABS.length) % TABS.length];
      setActiveTab(prev.id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Department Banner */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
            <p className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
              Department Code: {department.code} · {department.intakePlaceholder}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Department of {department.name}
            </h1>
            <p className="text-base text-slate-700 dark:text-slate-300 max-w-2xl">
              {department.tagline}
            </p>
            <div className="pt-2 flex flex-wrap gap-6 text-sm text-slate-700 dark:text-slate-300 border-t border-slate-200 dark:border-slate-800">
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400 block">Head of Department (i/c)</span>
                <span className="font-semibold text-slate-900 dark:text-white">{department.hodPlaceholder}</span>
                {department.hodEmail && (
                  <span className="block text-xs font-mono-tabular text-slate-500 dark:text-slate-400 mt-0.5">
                    {department.hodEmail}
                  </span>
                )}
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400 block">Duration &amp; Location</span>
                <span className="font-semibold text-slate-900 dark:text-white">3 Years (6 Semesters) · SCTE Assam</span>
                {department.location && (
                  <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {department.location}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-100 dark:bg-slate-800 min-h-[220px]">
            <img
              src={department.image}
              alt={department.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Department Switcher Links */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div
          role="tablist"
          aria-label="Department sections"
          className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-900 p-1 rounded-lg border border-slate-200 dark:border-slate-800"
        >
          {TABS.map((tab, idx) => (
            <button
              key={tab.id}
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'bg-blue-800 text-white dark:bg-blue-600'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-500 dark:text-slate-400">Switch Branch:</span>
          {(departmentsData as DepartmentData[]).map((d) => (
            <button
              key={d.slug}
              type="button"
              onClick={() => {
                setActiveTab('overview');
                navigate(d.route as PageRoute);
              }}
              className={`px-2.5 py-1.5 rounded border font-medium whitespace-nowrap ${
                d.slug === department.slug
                  ? 'border-blue-800 text-blue-900 dark:border-blue-400 dark:text-blue-300 bg-blue-50 dark:bg-slate-800'
                  : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {d.code}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Panels */}
      {activeTab === 'overview' && (
        <section
          role="tabpanel"
          id="panel-overview"
          aria-labelledby="tab-overview"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                About the Department
              </h2>
              <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-prose">
                {department.overview}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Programme Outcomes
              </h2>
              <ul className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 list-disc pl-5">
                {department.programmeOutcomes.map((po, i) => (
                  <li key={i}>{po}</li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-4">
            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Quick Department Facts
              </h2>
              <dl className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400">Programme Level</dt>
                  <dd className="font-medium text-slate-900 dark:text-white text-right">Diploma (Engg.)</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400">Sanctioned Intake</dt>
                  <dd className="font-mono-tabular font-medium text-slate-900 dark:text-white text-right">{department.intakePlaceholder}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400">Laboratories</dt>
                  <dd className="font-mono-tabular font-medium text-slate-900 dark:text-white text-right">{department.labs.length} Listed</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400">Faculty Listed</dt>
                  <dd className="font-mono-tabular font-medium text-slate-900 dark:text-white text-right">{deptFaculty.length} Members</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => navigate('admissions')}
                className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-md transition-colors"
              >
                Admission &amp; Eligibility Guide
              </button>
            </div>
          </aside>
        </section>
      )}

      {activeTab === 'faculty' && (
        <section
          role="tabpanel"
          id="panel-faculty"
          aria-labelledby="tab-faculty"
          className="space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <span>Department Faculty &amp; Staff</span>
            </h2>
            <button
              type="button"
              onClick={() => navigate('faculty')}
              className="text-sm font-semibold text-blue-800 dark:text-blue-300 hover:underline"
            >
              Open Full Institute Directory →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {deptFaculty.map((member) => (
              <div
                key={member.id}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-2"
              >
                {member.photoUrl ? (
                  <div className="flex items-start gap-4">
                    <img
                      src={member.photoUrl}
                      alt={`${member.name}, ${member.designation}`}
                      className="w-20 h-24 rounded-md border border-slate-200 dark:border-slate-700 object-cover object-top shrink-0 bg-slate-100 dark:bg-slate-800"
                    />
                    <div className="min-w-0 space-y-1">
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-white leading-snug">
                        {member.name}
                      </h3>
                      <p className="text-sm font-medium text-blue-800 dark:text-blue-300 leading-snug">
                        {member.designation}
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                      {member.id}
                    </p>
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {member.name}
                    </h3>
                    <p className="text-sm font-medium text-blue-800 dark:text-blue-300">
                      {member.designation}
                    </p>
                  </>
                )}
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Qualification: {member.qualification}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Area: {member.specialization}
                </p>
                <p className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400 pt-1">
                  {member.emailPlaceholder}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'labs' && (
        <section
          role="tabpanel"
          id="panel-labs"
          aria-labelledby="tab-labs"
          className="space-y-4"
        >
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
            <span>Laboratories &amp; Workshops</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {department.labs.map((lab) => (
              <div
                key={lab.id}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {lab.name}
                  </h3>
                  <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                    {lab.roomCode}
                  </span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {lab.equipmentSummary}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Batch Size: {lab.capacityPlaceholder} · In-Charge: {lab.inChargePlaceholder}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'syllabus' && (
        <section
          role="tabpanel"
          id="panel-syllabus"
          aria-labelledby="tab-syllabus"
          className="space-y-4"
        >
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
            <span>SCTE Assam Curriculum &amp; Syllabus</span>
          </h2>

          <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70">
                  <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Semester</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Code</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Curriculum Scope</th>
                  <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Document</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {department.syllabus.map((row) => (
                  <tr key={row.semester}>
                    <td className="px-4 py-3.5 font-medium text-slate-900 dark:text-white whitespace-nowrap">
                      {row.semester}
                    </td>
                    <td className="px-4 py-3.5 font-mono-tabular text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {row.subjectCode}
                    </td>
                    <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300">
                      {row.title}
                    </td>
                    <td className="px-4 py-3.5">
                      <AccessibleFileLink file={row.attachment} compact />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {activeTab === 'downloads' && (
        <section
          role="tabpanel"
          id="panel-downloads"
          aria-labelledby="tab-downloads"
          className="space-y-4"
        >
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Download className="w-5 h-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
            <span>Departmental Downloads &amp; Timetables</span>
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            All downloadable documents indicate file format and size per GIGW 3.0 guidelines.
          </p>
          <div className="space-y-3">
            {department.downloads.map((doc, idx) => (
              <AccessibleFileLink key={idx} file={doc} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
