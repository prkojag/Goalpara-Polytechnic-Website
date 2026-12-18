import React from 'react';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import siteConfig from '../data/siteConfig.json';
import { PageRoute } from '../types/portal';

export const PortalFooter: React.FC = () => {
  const { navigate } = usePortal();

  const linkBtn = (route: PageRoute, label: string) => (
    <a
      href={`#/${route}`}
      onClick={(e) => {
        e.preventDefault();
        navigate(route);
      }}
      className="text-sm text-slate-300 hover:text-white underline-offset-4 hover:underline transition-colors"
    >
      {label}
    </a>
  );

  return (
    <footer className="bg-slate-950 text-slate-200 border-t border-slate-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          {/* Column 1: Address & Contact */}
          <div className="space-y-3">
            <h2 className="font-display text-base font-bold text-white">
              {siteConfig.institutionName}
            </h2>
            <p className="text-xs text-slate-400">
              {siteConfig.affiliationLine}
            </p>
            <address className="not-italic space-y-2 text-sm text-slate-300 pt-1">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-blue-400" aria-hidden="true" />
                <span>{siteConfig.contact.address}</span>
              </p>
              <p className="flex items-center gap-2 font-mono-tabular text-xs">
                <Phone className="w-4 h-4 shrink-0 text-blue-400" aria-hidden="true" />
                <span>{siteConfig.contact.phone}</span>
              </p>
              <p className="flex items-center gap-2 text-xs break-all">
                <Mail className="w-4 h-4 shrink-0 text-blue-400" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </p>
            </address>
          </div>

          {/* Column 2: Useful Academic & Statutory Links */}
          <div>
            <h2 className="font-display text-sm font-bold text-white mb-3">
              Useful Links
            </h2>
            <ul className="space-y-2">
              <li>{linkBtn('admissions', 'Admissions & PAT Counselling')}</li>
              <li>{linkBtn('departments', 'Academic Departments')}</li>
              <li>{linkBtn('notices', 'Notices & Circulars')}</li>
              <li>{linkBtn('faculty', 'Faculty Directory')}</li>
              <li>{linkBtn('disclosures', 'AICTE, RTI, ICC & Anti-Ragging')}</li>
              <li>{linkBtn('tenders', 'Tenders & Procurement')}</li>
              <li>{linkBtn('compliance-docs', 'Compliance, Wireframes & Docs')}</li>
            </ul>
          </div>

          {/* Column 3: Mandatory GIGW 3.0 Website Policies */}
          <div>
            <h2 className="font-display text-sm font-bold text-white mb-3">
              Website Policies (GIGW 3.0)
            </h2>
            <ul className="space-y-2">
              <li>{linkBtn('sitemap', 'Sitemap')}</li>
              <li>{linkBtn('terms', 'Terms and Conditions')}</li>
              <li>{linkBtn('privacy', 'Privacy Policy')}</li>
              <li>{linkBtn('copyright', 'Copyright Policy')}</li>
              <li>{linkBtn('hyperlinking', 'Hyperlinking Policy')}</li>
              <li>{linkBtn('accessibility', 'Accessibility Statement')}</li>
              <li>{linkBtn('screen-reader', 'Screen Reader Access')}</li>
              <li>{linkBtn('help-feedback', 'Help & Feedback')}</li>
            </ul>
          </div>

          {/* Column 4: Campus Map Placeholder & Social Links */}
          <div className="space-y-4">
            <h2 className="font-display text-sm font-bold text-white">
              Campus Location & Channels
            </h2>
            <div className="rounded-md border border-slate-800 bg-slate-900 p-3 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>East Goalpara, Assam</span>
                <span className="font-mono-tabular text-slate-400">PIN: 783121</span>
              </div>
              <p className="text-xs text-slate-400">
                {siteConfig.contact.coordinatesPlaceholder}
              </p>
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300 hover:text-white underline-offset-2 hover:underline"
              >
                <span>Open Campus Map &amp; Directions</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-400 mb-1.5">
                Official Institutional Channels
              </p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-300">
                <li>
                  <a
                    href="https://scteassam.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white underline-offset-2 hover:underline"
                  >
                    <span>SCTE Assam</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://dte.assam.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white underline-offset-2 hover:underline"
                  >
                    <span>DTE Assam</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.aicte-india.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white underline-offset-2 hover:underline"
                  >
                    <span>AICTE</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://rtionline.assam.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white underline-offset-2 hover:underline"
                  >
                    <span>Assam RTI Online</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://nats.education.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white underline-offset-2 hover:underline"
                  >
                    <span>NATS Portal</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* GIGW 3.0 Ownership & Last Updated Metadata */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="space-y-1 max-w-3xl">
            <p>{siteConfig.ownershipStatement}</p>
            <p>Web Information Manager (WIM): {siteConfig.contact.webInformationManager}</p>
          </div>
          <div className="shrink-0 font-mono-tabular text-slate-300">
            Last Updated: <time dateTime={siteConfig.lastUpdated}>{siteConfig.lastUpdated}</time>
          </div>
        </div>
      </div>
    </footer>
  );
};
