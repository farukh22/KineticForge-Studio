import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_APPS, STUDIO_INFO, type AppCategory, type StudioAppItem } from '../data/studio';
import { StudioImage } from './StudioImage';

type FilterValue = 'all' | AppCategory;

interface AppsShowcaseProps {
  onSelectApp: (app: StudioAppItem) => void;
}

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All Releases' },
  { value: 'utility', label: 'Productivity & Tools' },
  { value: 'game', label: 'Games' },
];

export function AppsShowcase({ onSelectApp }: AppsShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');

  const filteredApps =
    activeFilter === 'all'
      ? STUDIO_APPS
      : STUDIO_APPS.filter((item) => item.category === activeFilter);

  const gridClassName =
    activeFilter === 'game'
      ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
      : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6';

  return (
    <section id="apps" className="py-16 sm:py-20 lg:py-24 border-t border-slate-800/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Segmented Filter Control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-amber-400 tracking-wide mb-2">
              Google Play Portfolio · {STUDIO_APPS.length} Published Titles
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 mb-3">
              Apps &amp; Games
            </h2>
            <p className="text-base text-slate-400 leading-relaxed">
              Published Android utilities for field reporting, scientific calculation, and GPS land measurement, alongside fast-paced multiplayer board and casual puzzle games.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 self-start lg:self-end">
            <div
              role="tablist"
              aria-label="Filter applications by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#131C31] border border-slate-800"
            >
              {FILTER_OPTIONS.map((option) => {
                const isSelected = activeFilter === option.value;
                const count =
                  option.value === 'all'
                    ? STUDIO_APPS.length
                    : STUDIO_APPS.filter((a) => a.category === option.value).length;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(option.value)}
                    className={`px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                      isSelected
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                    }`}
                  >
                    <span>{option.label}</span>
                    <span
                      className={`ml-1.5 font-mono tabular-nums text-xs ${
                        isSelected ? 'text-indigo-200' : 'text-slate-500'
                      }`}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Balanced Portfolio Grid */}
        <div className={gridClassName}>
          {filteredApps.map((app) => {
            const isFeaturedWide =
              (activeFilter === 'all' && app.featured) ||
              (activeFilter === 'utility' && app.featured);

            return (
              <article
                key={app.id}
                className={`group flex flex-col rounded-xl bg-[#11192C] border border-slate-800 hover:border-slate-700 transition-colors duration-150 overflow-hidden ${
                  isFeaturedWide
                    ? activeFilter === 'utility'
                      ? 'md:col-span-2 lg:col-span-1'
                      : 'md:col-span-2 lg:col-span-2 lg:grid lg:grid-cols-12'
                    : ''
                }`}
              >
                {/* Media Frame */}
                <div
                  className={`relative overflow-hidden bg-[#0F172A] ${
                    isFeaturedWide && activeFilter === 'all'
                      ? 'aspect-[16/9] lg:aspect-auto lg:col-span-6 lg:h-full border-b lg:border-b-0 lg:border-r border-slate-800'
                      : 'aspect-[4/3] w-full border-b border-slate-800'
                  }`}
                >
                  <StudioImage
                    src={app.imagePath}
                    alt={app.imageAlt}
                    fallbackTitle={app.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#11192C]/60 via-transparent to-transparent pointer-events-none"
                  />
                </div>

                {/* Card Copy & Actions */}
                <div
                  className={`flex flex-col justify-between p-6 ${
                    isFeaturedWide && activeFilter === 'all'
                      ? 'lg:col-span-6 lg:p-7'
                      : 'flex-1'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-2.5">
                      <span className="text-amber-400 font-medium">{app.shortCategory}</span>
                      <span aria-hidden="true">·</span>
                      <span>{app.platform}</span>
                    </div>

                    <h3 className="font-display text-xl sm:text-[1.35rem] font-semibold tracking-tight text-slate-50 mb-2 leading-snug">
                      {app.name}
                    </h3>

                    {app.packageId && (
                      <p className="text-xs font-mono text-slate-400 break-all mb-3">
                        {app.packageId}
                      </p>
                    )}

                    <p className="text-sm sm:text-[0.95rem] text-slate-300 leading-relaxed mb-6">
                      {app.summary}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-slate-800/90">
                    <div className="flex flex-wrap items-center gap-3">
                      {app.playStoreUrl && (
                        <a
                          href={app.playStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                        >
                          <span>Get it on Google Play</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => onSelectApp(app)}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold text-slate-200 hover:text-white bg-transparent hover:bg-slate-800/70 border border-slate-700/80 hover:border-slate-600 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                      >
                        <span>View Details</span>
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs text-slate-400 truncate">{app.processingMode}</span>
                      {app.privacyPolicyUrl && (
                        <a
                          href={app.privacyPolicyUrl}
                          className="text-xs font-medium text-indigo-400 hover:text-indigo-300 underline decoration-indigo-500/40 underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                        >
                          Privacy Policy
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Developer Storefront CTA */}
        <div className="mt-10 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-slate-400">
            Explore all published releases, updates, and release notes on our official Google Play developer page.
          </p>
          <a
            href={STUDIO_INFO.developerPlayStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-slate-100 bg-[#131C31] hover:bg-slate-800 border border-slate-700 hover:border-slate-600 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <span>View All on Google Play</span>
            <ArrowUpRight className="w-4 h-4 text-amber-400" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
