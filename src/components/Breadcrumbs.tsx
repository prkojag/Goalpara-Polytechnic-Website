import React from 'react';
import { ChevronRight } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { ROUTE_METADATA } from '../data/navigationI18n';

export const Breadcrumbs: React.FC = () => {
  const { route, navigate, t } = usePortal();

  if (route === 'home') return null;

  const meta = ROUTE_METADATA[route];
  const currentLabel = meta.labelKey ? t.nav[meta.labelKey] : meta.title;
  const parentLabel = meta.parent ? t.nav[meta.parent.labelKey] : null;

  return (
    <div className="bg-slate-100 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5">
        <nav aria-label={t.breadcrumbs.youAreHere}>
          <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <li>
              <a
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('home');
                }}
                className="hover:text-blue-800 dark:hover:text-blue-300 underline-offset-2 hover:underline"
              >
                {t.breadcrumbs.home}
              </a>
            </li>
            {meta.parent && parentLabel && (
              <>
                <li aria-hidden="true">
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                </li>
                <li>
                  <a
                    href={`#/${meta.parent.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(meta.parent!.route);
                    }}
                    className="hover:text-blue-800 dark:hover:text-blue-300 underline-offset-2 hover:underline"
                  >
                    {parentLabel}
                  </a>
                </li>
              </>
            )}
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </li>
            <li aria-current="page" className="font-semibold text-slate-900 dark:text-white">
              {currentLabel}
            </li>
          </ol>
        </nav>
      </div>
    </div>
  );
};
