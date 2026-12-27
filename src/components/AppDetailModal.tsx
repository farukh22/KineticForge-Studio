import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { STUDIO_INFO, type StudioAppItem } from '../data/studio';
import { StudioImage } from './StudioImage';

interface AppDetailModalProps {
  app: StudioAppItem | null;
  onClose: () => void;
  onNavigateSection: (selector: string) => void;
}

export function AppDetailModal({ app, onClose, onNavigateSection }: AppDetailModalProps) {
  useEffect(() => {
    if (!app) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [app, onClose]);

  if (!app) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#020617]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-detail-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-[#0F172A] border border-slate-800 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full bg-[#131C31] border-b border-slate-800 overflow-hidden">
          <StudioImage
            src={app.imagePath}
            alt={app.imageAlt}
            fallbackTitle={app.name}
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/20 to-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close app details"
            className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#0B1120]/85 text-slate-200 hover:text-white hover:bg-[#0B1120] border border-slate-700/80 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-2">
            <span className="text-amber-400 font-medium">{app.shortCategory}</span>
            <span aria-hidden="true">·</span>
            <span>{app.platform}</span>
            <span aria-hidden="true">·</span>
            <span>{app.processingMode}</span>
          </div>

          <h3 id="app-detail-title" className="font-display text-2xl sm:text-3xl font-bold text-slate-50 mb-2">
            {app.name}
          </h3>

          {app.packageId && (
            <p className="text-xs font-mono text-slate-400 break-all mb-4">{app.packageId}</p>
          )}

          <p className="text-base text-slate-300 leading-relaxed mb-6">
            {app.fullDescription ?? app.summary}
          </p>

          <div className="border-t border-slate-800 pt-6 mb-6">
            <h4 className="text-sm font-semibold text-slate-100 mb-3">Key Features</h4>
            <ul className="space-y-2.5 text-sm text-slate-300 leading-relaxed">
              {app.highlights.map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="font-mono text-xs text-indigo-400 mt-0.5 tabular-nums shrink-0">
                    0{index + 1}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-800 pt-6 mb-7">
            <h4 className="text-sm font-semibold text-slate-100 mb-2">Data &amp; Privacy Overview</h4>
            <p className="text-sm text-slate-400 leading-relaxed">{app.privacyNote}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-800">
            <div className="text-xs text-slate-400">
              Published by <span className="text-slate-200 font-medium">{STUDIO_INFO.brandName}</span> ({STUDIO_INFO.legalEntity})
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {app.playStoreUrl && (
                <a
                  href={app.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <span>Get it on Google Play</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {app.privacyPolicyUrl ? (
                <a
                  href={app.privacyPolicyUrl}
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] text-sm font-medium text-indigo-300 hover:text-indigo-200 border border-slate-700 hover:border-slate-600 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <span>Privacy Policy</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigateSection('#privacy');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] text-sm font-medium text-indigo-300 hover:text-indigo-200 border border-slate-700 hover:border-slate-600 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <span>Privacy Policy</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-sm font-medium text-slate-200 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
