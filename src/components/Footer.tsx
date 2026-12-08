import { STUDIO_INFO } from '../data/studio';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Apps & Games', href: '#apps' },
  { label: 'Legal Credentials', href: '#about' },
  { label: 'Privacy Policy', href: '#privacy' },
];

export function Footer() {
  const handleNavigate = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-slate-800/80 bg-[#080D19]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-800/70">
          <div>
            <p className="font-display text-lg font-semibold text-slate-100">
              {STUDIO_INFO.brandName}
            </p>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {STUDIO_INFO.legalEntity} · Nadiad, District Kheda, Gujarat – 387001, India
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

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            Copyright © 2026 KineticForge Studio — A Unit of GUJARAT CONSTRUCTION. All rights reserved.
          </p>
          <p className="font-mono tabular-nums text-slate-500">
            UDYAM: {STUDIO_INFO.udyamNumber} · D-U-N-S®: {STUDIO_INFO.dunsNumber}
          </p>
        </div>
      </div>
    </footer>
  );
}
