import React from 'react';
import { FileText, Download, ExternalLink, X } from 'lucide-react';
import { FileAttachment } from '../types/portal';
import { usePortal } from '../context/PortalContext';

interface AccessibleFileLinkProps {
  file: FileAttachment;
  compact?: boolean;
}

export const AccessibleFileLink: React.FC<AccessibleFileLinkProps> = ({ file, compact = false }) => {
  const { setActiveDocumentPreview } = usePortal();

  return (
    <button
      type="button"
      onClick={() => setActiveDocumentPreview(file)}
      className={`group inline-flex items-center gap-2.5 text-left transition-colors rounded-md focus-visible:outline-none ${
        compact
          ? 'text-sm font-medium text-blue-800 hover:text-blue-950 dark:text-blue-300 dark:hover:text-yellow-300'
          : 'w-full justify-between px-4 py-3 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-blue-600 dark:hover:border-blue-400'
      }`}
      aria-label={`${file.label}, ${file.fileType} document, ${file.fileSize}, ${file.accessibleTag}`}
    >
      <span className="flex items-center gap-2.5 min-w-0">
        <FileText className="w-4 h-4 shrink-0 text-blue-700 dark:text-blue-400" aria-hidden="true" />
        <span className="truncate font-medium text-slate-900 dark:text-slate-100 group-hover:text-blue-800 dark:group-hover:text-blue-300">
          {file.label}
        </span>
      </span>
      <span className="flex items-center gap-2 shrink-0 text-xs font-mono-tabular text-slate-600 dark:text-slate-300">
        <span>{file.fileType}</span>
        <span aria-hidden="true">·</span>
        <span>{file.fileSize}</span>
        <Download className="w-3.5 h-3.5 ml-1 text-blue-700 dark:text-blue-400" aria-hidden="true" />
      </span>
    </button>
  );
};

export const DocumentPreviewModal: React.FC = () => {
  const { activeDocumentPreview, setActiveDocumentPreview } = usePortal();

  if (!activeDocumentPreview) return null;

  const isExternalUrl = activeDocumentPreview.url.startsWith('http');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doc-modal-title"
    >
      <div className="w-full max-w-lg rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <p className="text-xs font-mono-tabular text-slate-600 dark:text-slate-400">
              {activeDocumentPreview.fileType} · {activeDocumentPreview.fileSize} · {activeDocumentPreview.accessibleTag}
            </p>
            <h2 id="doc-modal-title" className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
              {activeDocumentPreview.label}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setActiveDocumentPreview(null)}
            className="p-2 rounded-md text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close document preview"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-300">
          {isExternalUrl ? (
            <>
              <p>
                Official Goalpara Polytechnic / SCTE Assam document record verified for GIGW 3.0 file-type and size disclosure.
              </p>
              <p className="text-xs font-mono-tabular break-all rounded-md bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2.5 text-slate-600 dark:text-slate-300">
                {activeDocumentPreview.url}
              </p>
            </>
          ) : (
            <p>
              Document reference (<code className="font-mono-tabular text-xs">{activeDocumentPreview.url}</code>) is maintained by the Goalpara Polytechnic administration office for S3WaaS publication.
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={() => setActiveDocumentPreview(null)}
            className="px-4 py-2 text-sm font-medium border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors"
          >
            Close
          </button>
          {isExternalUrl && (
            <a
              href={activeDocumentPreview.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-md transition-colors"
            >
              <span>Open Official Document</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
