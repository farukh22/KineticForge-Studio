import { useState } from 'react';
import { LEGAL_CREDENTIALS, STUDIO_INFO } from '../data/studio';

function MailInlineIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4 text-amber-400 shrink-0"
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function CopyInlineIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-3.5 h-3.5 text-slate-400"
      aria-hidden="true"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

function CheckInlineIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-3.5 h-3.5 text-amber-400"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function AboutLegalSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    } catch {
      // Fallback for restricted iframe clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopiedId(id);
        window.setTimeout(() => {
          setCopiedId((current) => (current === id ? null : current));
        }, 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 border-t border-slate-800/80 bg-[#0D1526]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Enterprise Overview Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-12 lg:mb-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-amber-400 tracking-wide mb-2">
              Enterprise Profile &amp; Verification
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 mb-4">
              About &amp; Legal Credentials
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Public business identity and statutory registration details published for Google Play Console, Google Search Console, and partner verification.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <h3 className="text-sm font-semibold text-slate-200 mb-3">Enterprise Overview</h3>
            <p className="text-base text-slate-300 leading-relaxed mb-6">
              {STUDIO_INFO.enterpriseOverview}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-slate-800/80">
              <div>
                <h4 className="text-sm font-semibold text-slate-100 mb-1.5">
                  01. Practical Engineering Focus
                </h4>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Tools such as GeoTag Pro and PDF-Tools draw directly from real-world site documentation, inspection, and office workflows.
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-100 mb-1.5">
                  02. Lightweight Mobile Publishing
                </h4>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Every Android release prioritizes low storage overhead, offline reliability, and transparent data practices.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Official Business & Registration Card */}
        <div className="rounded-xl bg-[#11192C] border border-slate-800 overflow-hidden">
          <div className="px-6 py-5 sm:px-8 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-xl font-semibold text-slate-50">
                Official Business &amp; Registration Card
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Verified entity record for {STUDIO_INFO.legalEntity} — Registered Unit 2 ({STUDIO_INFO.brandName})
              </p>
            </div>
            <span className="text-xs font-mono tabular-nums text-amber-400 whitespace-nowrap shrink-0">
              MSME · Udyam Registered
            </span>
          </div>

          <dl className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-800/80">
            {LEGAL_CREDENTIALS.map((item) => {
              const isCopied = copiedId === item.id;
              return (
                <div
                  key={item.id}
                  className={`p-6 sm:px-8 bg-[#11192C] flex items-start justify-between gap-4 ${
                    item.fullWidth ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-slate-400 mb-1.5">{item.label}</dt>
                    <dd
                      className={`text-sm sm:text-base text-slate-100 ${
                        item.monospace ? 'font-mono tabular-nums tracking-tight' : 'font-medium'
                      }`}
                    >
                      {item.href ? (
                        <a
                          href={item.href}
                          className="inline-flex items-center gap-2 text-indigo-300 hover:text-indigo-200 underline decoration-indigo-500/40 underline-offset-4 transition-colors break-all sm:break-words focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                        >
                          <MailInlineIcon />
                          <span className="break-all sm:break-words">{item.value}</span>
                        </a>
                      ) : (
                        <span className="break-words">{item.value}</span>
                      )}
                    </dd>
                  </div>

                  {item.copyable && (
                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, item.value)}
                      aria-label={`Copy ${item.label}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium text-slate-300 hover:text-white bg-slate-800/70 hover:bg-slate-800 border border-slate-700/80 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                    >
                      {isCopied ? (
                        <>
                          <CheckInlineIcon />
                          <span className="text-amber-300">Copied!</span>
                        </>
                      ) : (
                        <>
                          <CopyInlineIcon />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
