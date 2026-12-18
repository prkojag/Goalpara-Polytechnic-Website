import React, { useState, useMemo } from 'react';
import galleryData from '../data/gallery.json';
import { GalleryItem } from '../types/portal';
import { GalleryLightbox } from '../components/GalleryLightbox';

const CATEGORIES = ['All', 'Campus', 'Laboratories', 'Events'] as const;

export const GalleryPage: React.FC = () => {
  const [category, setCategory] = useState<string>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items = useMemo(() => {
    const all = galleryData as GalleryItem[];
    return category === 'All' ? all : all.filter((item) => item.category === category);
  }, [category]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
            Events &amp; Photo Gallery
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
            Campus infrastructure, laboratory facilities, and academic events. All images include descriptive alternative text and keyboard lightbox controls.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setActiveIndex(null);
              }}
              aria-pressed={category === cat}
              className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                category === cat
                  ? 'bg-blue-800 text-white dark:bg-blue-600'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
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
            <div className="p-4 space-y-1">
              <p className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                {item.category} · {item.dateLabel}
              </p>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                {item.title}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 pt-1">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      <GalleryLightbox
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </div>
  );
};
