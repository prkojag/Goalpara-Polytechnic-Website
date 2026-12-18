import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import facultyData from '../data/faculty.json';
import { FacultyMember } from '../types/portal';
import { filterFaculty } from '../utils/portalData';

const DEPT_FILTERS = [
  { slug: 'all', label: 'All Units (31)' },
  { slug: 'civil', label: 'Civil Engg.' },
  { slug: 'mechanical', label: 'Mechanical Engg.' },
  { slug: 'electrical', label: 'Electrical Engg.' },
  { slug: 'science-humanities', label: 'Science & Humanities' },
  { slug: 'workshop', label: 'Central Workshop' },
  { slug: 'office', label: 'Office Administration' },
] as const;

export const FacultyDirectoryPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState<string>('all');

  const filtered = useMemo(
    () =>
      filterFaculty(facultyData as FacultyMember[], {
        query,
        unitSlug: deptFilter,
      }),
    [query, deptFilter]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
          Faculty &amp; Staff Directory
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 mt-2 max-w-3xl">
          Verified directory of 31 academic faculty, Science &amp; Humanities lecturers, Central Workshop instructors, library, and administrative personnel at Goalpara Polytechnic.
        </p>
      </div>

      <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-4">
            <label htmlFor="faculty-search" className="sr-only">
              Search faculty by name, designation, or specialization
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                id="faculty-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, designation, or specialization..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-wrap items-center gap-1.5">
            {DEPT_FILTERS.map((df) => (
              <button
                key={df.slug}
                type="button"
                onClick={() => setDeptFilter(df.slug)}
                aria-pressed={deptFilter === df.slug}
                className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  deptFilter === df.slug
                    ? 'bg-blue-800 text-white dark:bg-blue-600'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {df.label}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
          Showing {filtered.length} of {(facultyData as FacultyMember[]).length} personnel
        </p>
      </div>

      <div aria-live="polite" className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-600 dark:text-slate-300">
            No personnel entries match &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70">
                <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">ID</th>
                <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Name &amp; Qualification</th>
                <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Designation</th>
                <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Department / Unit</th>
                <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Specialization</th>
                <th scope="col" className="px-4 py-3 font-semibold text-slate-900 dark:text-white">Official Email</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filtered.map((f) => (
                <tr key={f.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="px-4 py-3.5 font-mono-tabular text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {f.id}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-slate-900 dark:text-white">
                    {f.name}
                    <span className="block text-xs font-normal text-slate-500 dark:text-slate-400">
                      {f.qualification}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300">{f.designation}</td>
                  <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                    {f.departmentName}
                    <span className="block text-xs text-slate-500 dark:text-slate-400">
                      {f.officePlaceholder}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-slate-700 dark:text-slate-300">{f.specialization}</td>
                  <td className="px-4 py-3.5 font-mono-tabular text-xs text-slate-600 dark:text-slate-300">
                    {f.emailPlaceholder}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
