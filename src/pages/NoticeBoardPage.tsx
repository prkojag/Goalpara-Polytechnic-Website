import React, { useState, useMemo } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import noticesData from '../data/notices.json';
import { NoticeItem } from '../types/portal';
import { AccessibleFileLink } from '../components/AccessibleFileLink';
import { filterNotices } from '../utils/portalData';

const CATEGORIES = ['All', 'Admission', 'Examination', 'Scholarship', 'Tender', 'General'] as const;

export const NoticeBoardPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const filteredNotices = useMemo(
    () =>
      filterNotices(noticesData as NoticeItem[], {
        query: searchQuery,
        category: selectedCategory,
        dateFrom,
        dateTo,
      }),
    [searchQuery, selectedCategory, dateFrom, dateTo]
  );

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setDateFrom('');
    setDateTo('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
          Notice Board &amp; Official Circulars
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
          Search and filter circulars by category or date. Staff can update entries directly in the notices JSON file.
        </p>
      </div>

      {/* Filter Controls */}
      <section
        aria-label="Filter notices"
        className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-5">
            <label htmlFor="notice-search" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Search by keyword or issuing cell
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                id="notice-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="e.g., NIQ, SCTE, NATS, Admission..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="notice-date-from" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              From Date
            </label>
            <input
              id="notice-date-from"
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono-tabular"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="notice-date-to" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              To Date
            </label>
            <input
              id="notice-date-to"
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950 text-slate-900 dark:text-white font-mono-tabular"
            />
          </div>

          <div className="md:col-span-1">
            <button
              type="button"
              onClick={resetFilters}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium rounded-md border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Reset notice filters"
              title="Reset filters"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span className="md:hidden">Reset</span>
            </button>
          </div>
        </div>

        {/* Category Segmented Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={selectedCategory === cat}
              className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-blue-800 text-white dark:bg-blue-600'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Notice Results */}
      <div aria-live="polite" className="space-y-4">
        <p className="text-xs font-mono-tabular text-slate-600 dark:text-slate-400">
          Showing {filteredNotices.length} of {noticesData.length} notices
        </p>

        {filteredNotices.length === 0 ? (
          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center space-y-3">
            <p className="text-base font-semibold text-slate-900 dark:text-white">
              No notices match your current filter criteria.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-md"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredNotices.map((notice) => (
              <article
                key={notice.id}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-3"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                  <span>{notice.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{notice.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{notice.department}</span>
                  {notice.referenceNo && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Ref: {notice.referenceNo}</span>
                    </>
                  )}
                  {notice.isImportant && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-blue-800 dark:text-blue-300">Priority Circular</span>
                    </>
                  )}
                </div>

                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {notice.title}
                </h2>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
                  {notice.summary}
                </p>

                {notice.attachment && (
                  <div className="pt-2">
                    <AccessibleFileLink file={notice.attachment} />
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
