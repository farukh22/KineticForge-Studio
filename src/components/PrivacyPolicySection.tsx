import { useEffect, useState } from 'react';
import { Maximize2, Printer, X } from 'lucide-react';
import { PRIVACY_POLICY, STUDIO_INFO } from '../data/studio';

function PolicyDocumentBody() {
  return (
    <div className="space-y-10">
      <p className="text-base text-slate-300 leading-relaxed max-w-[68ch]">
        {PRIVACY_POLICY.intro}
      </p>

      {PRIVACY_POLICY.sections.map((section) => (
        <div
          key={section.id}
          id={`policy-${section.id}`}
          className="pt-8 border-t border-slate-800/80 scroll-mt-24"
        >
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-50 mb-4 flex items-baseline gap-3">
            <span className="font-mono text-sm text-indigo-400 tabular-nums shrink-0">
              {section.number}
            </span>
            <span>{section.title}</span>
          </h3>

          <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-[68ch]">
            {section.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            {section.bullets && (
              <ul className="space-y-2.5 pt-1 pl-5 list-disc marker:text-amber-400">
                {section.bullets.map((bullet, idx) => (
                  <li key={idx} className="pl-1">
                    {bullet}
                  </li>
                ))}
              </ul>
            )}

            {section.links && (
              <div className="pt-2 space-y-1.5">
                <p className="text-xs font-medium text-slate-400">Third-Party Policy References:</p>
                <ul className="space-y-1.5 text-sm">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-300 hover:text-indigo-200 underline decoration-indigo-500/40 underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {section.id === 'contact-details' && (
              <address className="not-italic mt-5 p-5 sm:p-6 rounded-lg bg-[#0B1120] border border-slate-800 space-y-2 text-sm text-slate-200">
                <p className="font-semibold text-slate-50">
                  {STUDIO_INFO.legalEntity} (Unit: {STUDIO_INFO.brandName})
                </p>
                <p className="text-slate-300">{STUDIO_INFO.privacyAddress}</p>
                <p className="text-xs font-mono tabular-nums text-slate-400">
                  UDYAM: {STUDIO_INFO.udyamNumber} · D-U-N-S®: {STUDIO_INFO.dunsNumber}
                </p>
                <p className="pt-1 text-slate-300">
                  Official Developer Contact Email:{' '}
                  <a
                    href={`mailto:${STUDIO_INFO.supportEmail}`}
                    className="font-mono text-indigo-300 hover:text-indigo-200 underline decoration-indigo-500/40 underline-offset-4 break-all transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                  >
                    {STUDIO_INFO.supportEmail}
                  </a>
                </p>
                <p className="text-slate-300">
                  Support Phone:{' '}
                  <span className="font-mono tabular-nums text-slate-100">
                    {STUDIO_INFO.supportPhone}
                  </span>
                </p>
              </address>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

interface PrivacyPolicySectionProps {
  onOpenBvrPolicy?: () => void;
  onOpenWtmpPolicy?: () => void;
}

export function PrivacyPolicySection({
  onOpenBvrPolicy,
  onOpenWtmpPolicy,
}: PrivacyPolicySectionProps) {
  const [readerOpen, setReaderOpen] = useState(false);

  useEffect(() => {
    if (!readerOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setReaderOpen(false);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [readerOpen]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="privacy" className="py-16 sm:py-20 lg:py-24 border-t border-slate-800/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Sticky Policy Navigation & Actions */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-medium text-amber-400 tracking-wide mb-2">
                Effective Date · {PRIVACY_POLICY.effectiveDate}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-50 mb-4 leading-tight">
                {PRIVACY_POLICY.title}
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">
                Applies to GPS Fields Area Measure, Scientific Calculator 991, and all Android utilities and casual mobile games published under KineticForge Studio by GUJARAT CONSTRUCTION.
              </p>

              <div className="mb-6 pt-4 border-t border-slate-800/80">
                <p className="text-xs font-medium text-slate-400 mb-2.5">
                  Standalone App Policy URLs
                </p>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="/wtmp-privacy-policy"
                      onClick={(e) => {
                        if (onOpenWtmpPolicy) {
                          e.preventDefault();
                          onOpenWtmpPolicy();
                        }
                      }}
                      className="text-sm font-medium text-indigo-300 hover:text-indigo-200 underline decoration-indigo-500/40 underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                    >
                      WTMP: TouchGuard Phone Alarm — Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="/privacy-policy-bvr"
                      onClick={(e) => {
                        if (onOpenBvrPolicy) {
                          e.preventDefault();
                          onOpenBvrPolicy();
                        }
                      }}
                      className="text-sm font-medium text-indigo-300 hover:text-indigo-200 underline decoration-indigo-500/40 underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                    >
                      Screen Off Video Recorder: BVR — Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="/privacy-gps-fields-area-measure.html"
                      className="text-sm font-medium text-indigo-300 hover:text-indigo-200 underline decoration-indigo-500/40 underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                    >
                      GPS Fields Area Measure Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="/privacy-calculator-991.html"
                      className="text-sm font-medium text-indigo-300 hover:text-indigo-200 underline decoration-indigo-500/40 underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                    >
                      Scientific Calculator 991 Privacy Policy
                    </a>
                  </li>
                </ul>
              </div>

              <nav aria-label="Privacy Policy Sections" className="hidden lg:block mb-7">
                <ul className="space-y-2 border-t border-slate-800/80 pt-5">
                  {PRIVACY_POLICY.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#policy-${section.id}`}
                        className="flex items-baseline gap-2.5 py-1.5 text-sm text-slate-400 hover:text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                      >
                        <span className="font-mono text-xs text-slate-500 tabular-nums">
                          {section.number}
                        </span>
                        <span>{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex flex-wrap items-center gap-3 no-print">
                <button
                  type="button"
                  onClick={() => setReaderOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs sm:text-sm font-medium text-slate-200 bg-[#11192C] hover:bg-slate-800 border border-slate-700/80 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <Maximize2 className="w-4 h-4 text-indigo-400" aria-hidden="true" />
                  <span>Reader View</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs sm:text-sm font-medium text-slate-300 hover:text-white bg-transparent hover:bg-slate-800/70 border border-slate-800 hover:border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <Printer className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  <span>Print Policy</span>
                </button>
              </div>
            </div>
          </aside>

          {/* Right Full Readable Privacy Policy Document */}
          <div className="lg:col-span-8">
            <div className="rounded-xl bg-[#11192C] border border-slate-800 p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-6 mb-6 border-b border-slate-800/80 text-xs text-slate-400">
                <span>Document: Public Privacy Policy</span>
                <span className="font-mono tabular-nums text-slate-300">
                  Effective: {PRIVACY_POLICY.effectiveDate}
                </span>
              </div>

              <PolicyDocumentBody />
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated Full-Screen Reader Modal */}
      {readerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#020617]/85 backdrop-blur-sm no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-reader-heading"
          onClick={() => setReaderOpen(false)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-xl bg-[#0F172A] border border-slate-800 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between gap-4 bg-[#11192C]">
              <div className="min-w-0">
                <p className="text-xs text-amber-400 font-medium">
                  Effective Date · {PRIVACY_POLICY.effectiveDate}
                </p>
                <h3
                  id="privacy-reader-heading"
                  className="font-display text-lg font-semibold text-slate-50 truncate"
                >
                  {PRIVACY_POLICY.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white border border-slate-700 hover:border-slate-600 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Print</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReaderOpen(false)}
                  aria-label="Close privacy policy reader"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto">
              <PolicyDocumentBody />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
