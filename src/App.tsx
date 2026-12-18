import React from 'react';
import { PortalProvider, usePortal } from './context/PortalContext';
import { PortalHeader } from './components/PortalHeader';
import { Breadcrumbs } from './components/Breadcrumbs';
import { PortalFooter } from './components/PortalFooter';
import { SearchModal } from './components/SearchModal';
import { DocumentPreviewModal } from './components/AccessibleFileLink';
import { HomePage } from './pages/HomePage';
import { DepartmentPage } from './pages/DepartmentPage';
import { NoticeBoardPage } from './pages/NoticeBoardPage';
import { FacultyDirectoryPage } from './pages/FacultyDirectoryPage';
import { GalleryPage } from './pages/GalleryPage';
import {
  AdmissionsPage,
  AcademicCalendarPage,
  StudentServicesPage,
} from './pages/AdmissionsAndCalendarPage';
import {
  AboutPage,
  MandatoryDisclosuresPage,
  TendersPage,
} from './pages/AboutAndDisclosuresPage';
import { ContactPage } from './pages/ContactPage';
import { SitemapPage, PolicyPage } from './pages/PoliciesAndSitemapPage';
import { ComplianceDocsPage } from './pages/ComplianceDocsPage';

const PortalShell: React.FC = () => {
  const { route, liveAnnouncement } = usePortal();

  const renderPage = () => {
    switch (route) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'admissions':
        return <AdmissionsPage />;
      case 'departments':
        return <DepartmentPage />;
      case 'department-civil':
        return <DepartmentPage slug="civil" />;
      case 'department-mechanical':
        return <DepartmentPage slug="mechanical" />;
      case 'department-electrical':
        return <DepartmentPage slug="electrical" />;
      case 'notices':
        return <NoticeBoardPage />;
      case 'faculty':
        return <FacultyDirectoryPage />;
      case 'calendar':
        return <AcademicCalendarPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'student-services':
        return <StudentServicesPage />;
      case 'disclosures':
        return <MandatoryDisclosuresPage />;
      case 'tenders':
        return <TendersPage />;
      case 'contact':
        return <ContactPage />;
      case 'sitemap':
        return <SitemapPage />;
      case 'terms':
      case 'privacy':
      case 'copyright':
      case 'hyperlinking':
      case 'accessibility':
      case 'screen-reader':
      case 'help-feedback':
        return <PolicyPage kind={route} />;
      case 'compliance-docs':
        return <ComplianceDocsPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      <PortalHeader />
      <Breadcrumbs />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {renderPage()}
      </main>

      <PortalFooter />
      <SearchModal />
      <DocumentPreviewModal />
    </div>
  );
};

export default function App() {
  return (
    <PortalProvider>
      <PortalShell />
    </PortalProvider>
  );
}
