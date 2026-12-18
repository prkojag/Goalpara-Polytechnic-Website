import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  ChevronDown,
  Menu,
  X,
  Contrast,
  Volume2,
  Globe,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { LanguageCode, PageRoute } from '../types/portal';

type DropdownKey = 'departments' | 'academics' | 'disclosures' | null;

export const PortalHeader: React.FC = () => {
  const {
    route,
    navigate,
    language,
    setLanguage,
    t,
    fontScale,
    adjustFontScale,
    highContrast,
    toggleHighContrast,
    setSearchOpen,
  } = usePortal();

  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleNavClick = (target: PageRoute) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    navigate(target);
  };

  const toggleDropdown = (key: DropdownKey) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const isDepartmentRoute =
    route === 'departments' ||
    route === 'department-civil' ||
    route === 'department-mechanical' ||
    route === 'department-electrical';

  const isAcademicsRoute =
    route === 'admissions' ||
    route === 'faculty' ||
    route === 'calendar' ||
    route === 'student-services';

  const isDisclosuresRoute =
    route === 'disclosures' ||
    route === 'tenders' ||
    route === 'gallery' ||
    route === 'about' ||
    route === 'contact' ||
    route === 'compliance-docs';

  return (
    <div className="w-full">
      {/* GIGW 3.0 Skip to Main Content */}
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          const el = document.getElementById('main-content');
          if (el) {
            el.focus();
            el.scrollIntoView({ behavior: 'auto' });
          }
        }}
        className="skip-link"
      >
        {t.skipToMain}
      </a>

      {/* GIGW 3.0 Top Accessibility & Language Utility Bar (non-sticky to preserve mobile viewport budget) */}
      <div className="bg-slate-900 text-slate-100 dark:bg-slate-950 dark:border-b dark:border-slate-800 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="font-medium text-slate-200 hidden sm:inline">
              Government of Assam · Directorate of Technical Education · SCTE Code: 025
            </span>
            <button
              type="button"
              onClick={() => handleNavClick('screen-reader')}
              className="inline-flex items-center gap-1.5 px-2 py-1 rounded text-slate-100 hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.screenReaderAccess}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {/* Search Site Trigger */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-100 transition-colors whitespace-nowrap shrink-0"
              aria-label="Open site search"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.searchButton}</span>
            </button>

            {/* Text Size Controls */}
            <div
              className="inline-flex items-center border border-slate-700 rounded overflow-hidden"
              role="group"
              aria-label={t.textSizeLabel}
            >
              <button
                type="button"
                onClick={() => adjustFontScale('decrease')}
                disabled={fontScale <= 0.875}
                className="px-2 py-1 hover:bg-slate-800 disabled:opacity-40 font-mono-tabular whitespace-nowrap shrink-0"
                aria-label="Decrease text size"
                title="Decrease text size"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => adjustFontScale('reset')}
                className="px-2 py-1 border-x border-slate-700 hover:bg-slate-800 font-mono-tabular whitespace-nowrap shrink-0"
                aria-label="Reset text size to default"
                title="Default text size"
              >
                A
              </button>
              <button
                type="button"
                onClick={() => adjustFontScale('increase')}
                disabled={fontScale >= 1.25}
                className="px-2 py-1 hover:bg-slate-800 disabled:opacity-40 font-mono-tabular whitespace-nowrap shrink-0"
                aria-label="Increase text size"
                title="Increase text size"
              >
                A+
              </button>
            </div>

            {/* High Contrast Toggle */}
            <button
              type="button"
              onClick={toggleHighContrast}
              aria-pressed={highContrast}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border transition-colors whitespace-nowrap shrink-0 ${
                highContrast
                  ? 'bg-yellow-400 text-slate-950 border-yellow-300 font-semibold'
                  : 'bg-slate-800 text-slate-100 border-slate-700 hover:bg-slate-700'
              }`}
            >
              <Contrast className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{highContrast ? t.contrastLight : t.contrastHigh}</span>
            </button>

            {/* Language Switcher */}
            <div className="inline-flex items-center gap-1" role="group" aria-label={t.languageLabel}>
              <Globe className="w-3.5 h-3.5 text-slate-300 hidden sm:inline" aria-hidden="true" />
              {(
                [
                  { code: 'en', label: 'English' },
                  { code: 'as', label: 'অসমীয়া' },
                  { code: 'hi', label: 'हिन्दी' },
                ] as { code: LanguageCode; label: string }[]
              ).map((item) => (
                <button
                  key={item.code}
                  type="button"
                  lang={item.code}
                  onClick={() => setLanguage(item.code)}
                  aria-pressed={language === item.code}
                  className={`px-2 py-1 rounded transition-colors whitespace-nowrap shrink-0 ${
                    language === item.code
                      ? 'bg-blue-700 text-white font-semibold'
                      : 'text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Header (Strictly 3 zones: Brand Wordmark | Nav Links | 1 Primary CTA) */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Institutional Brand Mark + Wordmark (Single line) */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="flex items-center gap-2.5 text-slate-900 dark:text-white hover:text-blue-800 dark:hover:text-blue-300 transition-colors whitespace-nowrap shrink-0"
          >
            <img
              src="/assets/aistudio/Goalpara_Poly_Logo-removebg-preview_5331d3da.png"
              alt=""
              className="w-8 h-8 object-contain shrink-0 dark:bg-white dark:rounded p-0.5"
            />
            <span className="font-display text-lg font-bold tracking-tight">
              {t.collegeShortName}
            </span>
          </a>

          {/* Zone 2: Desktop 2-Level Main Navigation */}
          <nav ref={navRef} className="hidden lg:flex items-center gap-5" aria-label="Main Navigation">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              aria-current={route === 'home' ? 'page' : undefined}
              className={`text-sm font-medium py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                route === 'home'
                  ? 'border-blue-800 text-blue-900 dark:border-blue-400 dark:text-blue-300'
                  : 'border-transparent text-slate-700 dark:text-slate-200 hover:text-blue-800 dark:hover:text-blue-300'
              }`}
            >
              {t.nav.home}
            </a>

            {/* Departments Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown('departments')}
                aria-expanded={openDropdown === 'departments'}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1 text-sm font-medium py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  isDepartmentRoute
                    ? 'border-blue-800 text-blue-900 dark:border-blue-400 dark:text-blue-300'
                    : 'border-transparent text-slate-700 dark:text-slate-200 hover:text-blue-800 dark:hover:text-blue-300'
                }`}
              >
                <span>{t.nav.departments}</span>
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </button>
              {openDropdown === 'departments' && (
                <ul
                  role="menu"
                  className="absolute left-0 top-full mt-2 w-60 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg py-1.5 z-50"
                >
                  <li>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavClick('departments')}
                      className="w-full text-left px-4 py-2 text-sm text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium"
                    >
                      All Departments
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavClick('department-civil')}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {t.nav.civil}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavClick('department-mechanical')}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {t.nav.mechanical}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavClick('department-electrical')}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {t.nav.electrical}
                    </button>
                  </li>
                </ul>
              )}
            </div>

            {/* Academics Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown('academics')}
                aria-expanded={openDropdown === 'academics'}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1 text-sm font-medium py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  isAcademicsRoute
                    ? 'border-blue-800 text-blue-900 dark:border-blue-400 dark:text-blue-300'
                    : 'border-transparent text-slate-700 dark:text-slate-200 hover:text-blue-800 dark:hover:text-blue-300'
                }`}
              >
                <span>{t.nav.academics}</span>
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </button>
              {openDropdown === 'academics' && (
                <ul
                  role="menu"
                  className="absolute left-0 top-full mt-2 w-60 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg py-1.5 z-50"
                >
                  <li>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavClick('admissions')}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {t.nav.admissions}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavClick('faculty')}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {t.nav.faculty}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavClick('calendar')}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {t.nav.calendar}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavClick('student-services')}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {t.nav.studentServices}
                    </button>
                  </li>
                </ul>
              )}
            </div>

            <a
              href="#/notices"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('notices');
              }}
              aria-current={route === 'notices' ? 'page' : undefined}
              className={`text-sm font-medium py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                route === 'notices'
                  ? 'border-blue-800 text-blue-900 dark:border-blue-400 dark:text-blue-300'
                  : 'border-transparent text-slate-700 dark:text-slate-200 hover:text-blue-800 dark:hover:text-blue-300'
              }`}
            >
              {t.nav.notices}
            </a>

            {/* Disclosures & Institute Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown('disclosures')}
                aria-expanded={openDropdown === 'disclosures'}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1 text-sm font-medium py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  isDisclosuresRoute
                    ? 'border-blue-800 text-blue-900 dark:border-blue-400 dark:text-blue-300'
                    : 'border-transparent text-slate-700 dark:text-slate-200 hover:text-blue-800 dark:hover:text-blue-300'
                }`}
              >
                <span>{t.nav.disclosures}</span>
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </button>
              {openDropdown === 'disclosures' && (
                <ul
                  role="menu"
                  className="absolute right-0 top-full mt-2 w-64 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg py-1.5 z-50"
                >
                  <li>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavClick('about')}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {t.nav.about}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavClick('disclosures')}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {t.nav.mandatoryDisclosures}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavClick('tenders')}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {t.nav.tenders}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavClick('gallery')}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {t.nav.gallery}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavClick('contact')}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {t.nav.contact}
                    </button>
                  </li>
                  <li className="border-t border-slate-200 dark:border-slate-800 mt-1 pt-1">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavClick('compliance-docs')}
                      className="w-full text-left px-4 py-2 text-sm font-semibold text-blue-800 dark:text-blue-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      {t.nav.complianceDocs}
                    </button>
                  </li>
                </ul>
              )}
            </div>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('admissions')}
              className="hidden sm:inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              {t.applyCta}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-2.5 rounded-md border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile 2-Level Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-4 max-h-[75vh] overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="space-y-4">
              <div className="grid grid-cols-1 gap-1">
                <button
                  type="button"
                  onClick={() => handleNavClick('home')}
                  className="text-left px-3 py-2.5 rounded-md text-sm font-semibold text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  {t.nav.home}
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick('admissions')}
                  className="text-left px-3 py-2.5 rounded-md text-sm font-semibold text-white bg-blue-800 dark:bg-blue-600"
                >
                  {t.applyCta}
                </button>
              </div>

              <div className="border-t border-slate-200 dark:border-slate-800 pt-3">
                <p className="px-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t.nav.departments}
                </p>
                <div className="mt-1 grid grid-cols-1 gap-1">
                  <button
                    type="button"
                    onClick={() => handleNavClick('department-civil')}
                    className="text-left px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"
                  >
                    {t.nav.civil}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('department-mechanical')}
                    className="text-left px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"
                  >
                    {t.nav.mechanical}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('department-electrical')}
                    className="text-left px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"
                  >
                    {t.nav.electrical}
                  </button>
                </div>
              </div>

              <div className="border-t border-slate-200 dark:border-slate-800 pt-3">
                <p className="px-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t.nav.academics}
                </p>
                <div className="mt-1 grid grid-cols-1 gap-1">
                  <button
                    type="button"
                    onClick={() => handleNavClick('notices')}
                    className="text-left px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"
                  >
                    {t.nav.notices}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('faculty')}
                    className="text-left px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"
                  >
                    {t.nav.faculty}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('calendar')}
                    className="text-left px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"
                  >
                    {t.nav.calendar}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('student-services')}
                    className="text-left px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"
                  >
                    {t.nav.studentServices}
                  </button>
                </div>
              </div>

              <div className="border-t border-slate-200 dark:border-slate-800 pt-3">
                <p className="px-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t.nav.disclosures}
                </p>
                <div className="mt-1 grid grid-cols-1 gap-1">
                  <button
                    type="button"
                    onClick={() => handleNavClick('about')}
                    className="text-left px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"
                  >
                    {t.nav.about}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('disclosures')}
                    className="text-left px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"
                  >
                    {t.nav.mandatoryDisclosures}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('tenders')}
                    className="text-left px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"
                  >
                    {t.nav.tenders}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('gallery')}
                    className="text-left px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"
                  >
                    {t.nav.gallery}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('contact')}
                    className="text-left px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"
                  >
                    {t.nav.contact}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('compliance-docs')}
                    className="text-left px-3 py-2 text-sm font-semibold text-blue-800 dark:text-blue-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"
                  >
                    {t.nav.complianceDocs}
                  </button>
                </div>
              </div>
            </nav>
          </div>
        )}
      </header>
    </div>
  );
};
