import { ArrowDownRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/studio';
import { StudioImage } from './StudioImage';

export function HeroSection() {
  const scrollToSection = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Balanced 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Studio Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-amber-400 tracking-wide mb-4">
              {STUDIO_INFO.heroSubtitle}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-slate-50 leading-[1.08] mb-6">
              {STUDIO_INFO.brandName}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mb-9">
              {STUDIO_INFO.heroTagline}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('#apps')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
              >
                <span>Explore Our Apps</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#about')}
                className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] text-sm font-semibold text-slate-200 bg-transparent hover:bg-slate-800/70 border border-slate-700 hover:border-slate-600 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
              >
                Legal &amp; Verification Info
              </button>
            </div>
          </div>

          {/* Right Column: Dominant 16:9 / Full-Height Focal Visual */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px] rounded-xl overflow-hidden border border-slate-800 bg-[#131C31]">
              <StudioImage
                src={STUDIO_INFO.heroImage}
                alt={STUDIO_INFO.heroImageAlt}
                fallbackTitle="KineticForge Studio Workspace"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/85 via-[#0B1120]/20 to-transparent pointer-events-none"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs sm:text-sm text-slate-200 font-medium">
                  Android Productivity &amp; Casual Publishing
                </div>
                <div className="text-xs text-slate-300 font-mono tabular-nums">
                  Nadiad, Gujarat · India
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Verifiable Enterprise Strip Below Hero Split */}
        <div className="mt-14 pt-8 border-t border-slate-800/80">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div>
              <dt className="text-xs text-slate-400 mb-1.5">Legal Parent Entity</dt>
              <dd className="text-sm font-semibold text-slate-100">{STUDIO_INFO.legalEntity}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400 mb-1.5">MSME (Udyam) Registration</dt>
              <dd className="text-sm font-mono tabular-nums text-amber-400">
                {STUDIO_INFO.udyamNumber}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400 mb-1.5">D-U-N-S® Number</dt>
              <dd className="text-sm font-mono tabular-nums text-slate-100">
                {STUDIO_INFO.dunsNumber}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400 mb-1.5">Registered Office</dt>
              <dd className="text-sm font-medium text-slate-200">
                Nadiad, District Kheda, Gujarat
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
