import { STUDIO_INFO } from '../data/studio';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Apps & Games', href: '#apps' },
  { label: 'Legal Credentials', href: '#about' },
  { label: 'Privacy Policy', href: '#privacy' },
];

interface FooterProps {
  onNavigateSection?: (selector: string) => void;
  onOpenBvrPolicy?: () => void;
  onOpenWtmpPolicy?: () => void;
}

export function Footer({ onNavigateSection, onOpenBvrPolicy, onOpenWtmpPolicy }: FooterProps) {
  const handleNavigate = (href: string) => {
    if (onNavigateSection) {
      onNavigateSection(href);
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-slate-800/80 bg-[#080D19]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-800/70">
          <div className="min-w-0">
            <p className="font-display text-lg font-semibold text-slate-100">
              {STUDIO_INFO.brandName}
            </p>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {STUDIO_INFO.legalEntity} · Nadiad, District Kheda, Gujarat – 387001, India
            </p>
            <p className="mt-2">
              <a
                href={`mailto:${STUDIO_INFO.supportEmail}`}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-indigo-300 hover:text-indigo-200 underline decoration-indigo-500/40 underline-offset-4 transition-colors break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
              >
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
                <span className="break-all">{STUDIO_INFO.supportEmail}</span>
              </a>
            </p>
          </div>

          <nav aria-label="Footer Quick Links" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(link.href);
                }}
                className="text-sm text-slate-400 hover:text-slate-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 flex flex-col gap-3 text-xs text-slate-400">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p>
              Copyright © 2026 KineticForge Studio — A Unit of GUJARAT CONSTRUCTION. All rights reserved.
            </p>
            <p className="font-mono tabular-nums text-slate-500">
              UDYAM: {STUDIO_INFO.udyamNumber} · D-U-N-S®: {STUDIO_INFO.dunsNumber}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="/wtmp-privacy-policy"
              onClick={(e) => {
                if (onOpenWtmpPolicy) {
                  e.preventDefault();
                  onOpenWtmpPolicy();
                }
              }}
              className="text-xs text-slate-400 hover:text-indigo-300 underline decoration-slate-700 hover:decoration-indigo-400/50 underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
            >
              WTMP: TouchGuard Phone Alarm — Privacy Policy
            </a>
            <a
              href="/privacy-policy-bvr"
              onClick={(e) => {
                if (onOpenBvrPolicy) {
                  e.preventDefault();
                  onOpenBvrPolicy();
                }
              }}
              className="text-xs text-slate-400 hover:text-indigo-300 underline decoration-slate-700 hover:decoration-indigo-400/50 underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
            >
              Screen Off Video Recorder: BVR — Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
