import { useState } from 'react';
import { STUDIO_INFO } from '../data/studio';

function MailIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function CopyIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

function CheckIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function ContactSupportSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const email = STUDIO_INFO.supportEmail;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-support-heading"
      className="py-16 sm:py-20 border-t border-slate-800/80 bg-[#0D1526]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl bg-[#11192C] border border-slate-800 overflow-hidden">
          <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <p className="text-xs font-medium text-amber-400 tracking-wide mb-2">
                Direct Developer &amp; Verification Desk
              </p>
              <h2
                id="contact-support-heading"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-50 mb-3"
              >
                Contact &amp; App Support
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Reach out directly for Android app technical support, feature inquiries, privacy requests, or official Google Play and business verification correspondence for{' '}
                <span className="text-slate-100 font-medium">{STUDIO_INFO.brandName}</span> ({STUDIO_INFO.legalEntity}).
              </p>
            </div>

            {/* Right Email Action Box */}
            <div className="lg:col-span-6">
              <div className="p-5 sm:p-6 rounded-lg bg-[#0B1120] border border-slate-800">
                <div className="text-xs font-medium text-slate-400 mb-3">
                  Official Business &amp; Support Email
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <a
                    href={`mailto:${STUDIO_INFO.supportEmail}`}
                    className="inline-flex items-center gap-3 min-w-0 text-base sm:text-lg font-mono font-medium text-indigo-300 hover:text-indigo-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                  >
                    <MailIcon className="w-5 h-5 text-amber-400 shrink-0" />
                    <span className="break-all sm:break-words underline decoration-indigo-500/40 underline-offset-4">
                      {STUDIO_INFO.supportEmail}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy official support email address"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
                  >
                    {copied ? (
                      <>
                        <CheckIcon className="w-4 h-4 text-amber-300" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="w-4 h-4 text-indigo-100" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                <div
                  role="status"
                  aria-live="polite"
                  className="sr-only"
                >
                  {copied ? 'Email address copied to clipboard.' : ''}
                </div>

                <div className="mt-5 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-slate-400">
                  <span>
                    Support Phone:{' '}
                    <span className="font-mono tabular-nums text-slate-200">
                      {STUDIO_INFO.supportPhone}
                    </span>
                  </span>
                  <span>Nadiad, District Kheda, Gujarat – 387001, India</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
