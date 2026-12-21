import { ArrowLeft, Printer } from 'lucide-react';
import { STUDIO_INFO } from '../data/studio';

interface BvrPrivacyPolicyPageProps {
  onBackHome: () => void;
}

const BVR_TOC = [
  { id: 'bvr-section-1', number: '01.', title: 'Overview' },
  { id: 'bvr-section-2', number: '02.', title: '100% Local Video & Audio Storage' },
  { id: 'bvr-section-3', number: '03.', title: 'Device Permissions & How They Are Used' },
  { id: 'bvr-section-4', number: '04.', title: 'Advertising & Third-Party Services (Google AdMob)' },
  { id: 'bvr-section-5', number: '05.', title: 'Data Retention, Control & Deletion' },
  { id: 'bvr-section-6', number: '06.', title: "Children's Privacy" },
  { id: 'bvr-section-7', number: '07.', title: 'Changes to This Privacy Policy' },
  { id: 'bvr-section-8', number: '08.', title: 'Contact Us' },
];

export function BvrPrivacyPolicyPage({ onBackHome }: BvrPrivacyPolicyPageProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      aria-labelledby="bvr-policy-title"
      className="py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Action Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 no-print">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-medium text-slate-200 hover:text-white bg-[#11192C] hover:bg-slate-800 border border-slate-700/80 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <ArrowLeft className="w-4 h-4 text-indigo-400" aria-hidden="true" />
            <span>Back to Home</span>
          </a>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/privacy-policy-bvr.html"
              className="text-xs sm:text-sm text-slate-400 hover:text-slate-100 underline decoration-slate-700 underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
            >
              Standalone HTML Version
            </a>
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Sticky Table of Contents */}
          <aside className="lg:col-span-4 no-print">
            <div className="lg:sticky lg:top-24 rounded-xl bg-[#11192C] border border-slate-800 p-6">
              <p className="text-xs font-medium text-amber-400 tracking-wide mb-2">
                Effective Date · December 21, 2026
              </p>
              <h2 className="font-display text-lg font-semibold text-slate-50 mb-1.5">
                Table of Contents
              </h2>
              <p className="text-xs text-slate-400 mb-5">
                Screen Off Video Recorder: BVR
              </p>

              <nav aria-label="Privacy Policy Table of Contents">
                <ul className="space-y-1.5 border-t border-slate-800/80 pt-4">
                  {BVR_TOC.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="flex items-baseline gap-2.5 py-1.5 text-sm text-slate-400 hover:text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                      >
                        <span className="font-mono text-xs text-indigo-400 tabular-nums shrink-0">
                          {item.number}
                        </span>
                        <span>{item.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          {/* Main Policy Document */}
          <article className="lg:col-span-8 rounded-xl bg-[#11192C] border border-slate-800 p-6 sm:p-8 lg:p-10">
            <p className="text-xs font-medium text-amber-400 tracking-wide mb-3">
              App Privacy Policy · Android Utility
            </p>
            <h1
              id="bvr-policy-title"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 leading-tight mb-6"
            >
              Privacy Policy — Screen Off Video Recorder: BVR
            </h1>

            {/* Policy Metadata Grid */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-6 mb-8 border-b border-slate-800/80 text-sm">
              <div>
                <dt className="text-xs text-slate-400 mb-1">Effective / Last Updated Date</dt>
                <dd className="font-mono tabular-nums text-slate-100">December 21, 2026</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400 mb-1">Developer</dt>
                <dd className="text-slate-100 font-medium">{STUDIO_INFO.brandName}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400 mb-1">App Name</dt>
                <dd className="text-slate-100 font-medium">Screen Off Video Recorder: BVR</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400 mb-1">Package Name</dt>
                <dd className="font-mono text-xs sm:text-sm text-indigo-300 break-all">
                  com.backgroundvideorecorder.screenoffvideorecorder
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-slate-400 mb-1">Website</dt>
                <dd>
                  <a
                    href="https://www.kineticforgestudio.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs sm:text-sm text-indigo-300 hover:text-indigo-200 underline decoration-indigo-500/40 underline-offset-4 break-all transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                  >
                    https://www.kineticforgestudio.in/
                  </a>
                </dd>
              </div>
            </dl>

            <div className="space-y-9">
              {/* Section 1 */}
              <div id="bvr-section-1" className="scroll-mt-24">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-50 mb-3 flex items-baseline gap-3">
                  <span className="font-mono text-sm text-indigo-400 tabular-nums shrink-0">01.</span>
                  <span>Overview</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-[68ch]">
                  KineticForge Studio (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) built{' '}
                  <strong className="text-slate-100 font-semibold">Screen Off Video Recorder: BVR</strong>{' '}
                  (Package:{' '}
                  <span className="font-mono text-xs sm:text-sm text-slate-200 break-all">
                    com.backgroundvideorecorder.screenoffvideorecorder
                  </span>
                  ) as an ad-supported utility application. This Privacy Policy explains what information is accessed on your device, how third-party advertising services operate, and how you control your data.
                </p>
              </div>

              {/* Section 2 */}
              <div id="bvr-section-2" className="pt-8 border-t border-slate-800/80 scroll-mt-24">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-50 mb-3 flex items-baseline gap-3">
                  <span className="font-mono text-sm text-indigo-400 tabular-nums shrink-0">02.</span>
                  <span>100% Local Video &amp; Audio Storage</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-[68ch]">
                  All videos, audio recordings, and thumbnails captured with Screen Off Video Recorder: BVR are stored strictly locally on your device (inside the app&rsquo;s Private Vault or your device&rsquo;s{' '}
                  <span className="font-mono text-xs sm:text-sm text-slate-200">
                    Movies/ScreenOffBVR
                  </span>{' '}
                  folder if exported). We do NOT collect, view, access, upload, share, or transmit your recorded videos, audio files, or camera feed to any external server or cloud service.
                </p>
              </div>

              {/* Section 3 */}
              <div id="bvr-section-3" className="pt-8 border-t border-slate-800/80 scroll-mt-24">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-50 mb-3 flex items-baseline gap-3">
                  <span className="font-mono text-sm text-indigo-400 tabular-nums shrink-0">03.</span>
                  <span>Device Permissions &amp; How They Are Used</span>
                </h2>
                <ul className="space-y-3 pl-5 list-disc marker:text-amber-400 text-sm sm:text-base text-slate-300 leading-relaxed max-w-[68ch]">
                  <li className="pl-1">
                    <strong className="text-slate-100 font-semibold">Camera &amp; Microphone:</strong>{' '}
                    Used solely to record video and audio when you explicitly tap the Record button. When Microphone audio is toggled off inside the app, audio is not recorded.
                  </li>
                  <li className="pl-1">
                    <strong className="text-slate-100 font-semibold">Foreground Service &amp; Notifications:</strong>{' '}
                    Used to display a visible, ongoing Android system recording notification with a live timer and Stop button while background recording is active.
                  </li>
                  <li className="pl-1">
                    <strong className="text-slate-100 font-semibold">Biometrics &amp; Device Lock:</strong>{' '}
                    Handled exclusively by Android&rsquo;s native{' '}
                    <span className="font-mono text-xs sm:text-sm text-slate-200">BiometricPrompt</span>{' '}
                    system API to unlock the app or Private Vault. We never see, collect, or store your fingerprint, face data, or device screen lock credentials. If you set a custom app password, it is stored strictly locally on your device as a one-way cryptographic hash (
                    <span className="font-mono text-xs sm:text-sm text-slate-200">PBKDF2-HMAC-SHA256</span>
                    ).
                  </li>
                </ul>
              </div>

              {/* Section 4 */}
              <div id="bvr-section-4" className="pt-8 border-t border-slate-800/80 scroll-mt-24">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-50 mb-3 flex items-baseline gap-3">
                  <span className="font-mono text-sm text-indigo-400 tabular-nums shrink-0">04.</span>
                  <span>Advertising &amp; Third-Party Services (Google AdMob)</span>
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-[68ch]">
                  <p>
                    This app displays advertisements served by Google AdMob to support free usage. While KineticForge Studio does not collect your personal media, the Google AdMob SDK may automatically collect and transmit certain device and usage data—including your Android Advertising ID, approximate location, app interaction events (ad impressions and clicks), and crash/diagnostic performance logs—encrypted in transit over HTTPS, to serve, personalize (where permitted), and measure ads and prevent fraud.
                  </p>
                  <p>
                    Learn more about how Google uses data from partner sites and apps:{' '}
                    <a
                      href="https://policies.google.com/technologies/partner-sites"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-300 hover:text-indigo-200 underline decoration-indigo-500/40 underline-offset-4 break-all transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                    >
                      https://policies.google.com/technologies/partner-sites
                    </a>
                  </p>
                  <p className="p-4 rounded-lg bg-[#0B1120] border border-slate-800 text-sm text-slate-200">
                    You can opt out of personalized advertising or reset your Advertising ID anytime via{' '}
                    <strong className="text-amber-300 font-semibold">
                      Android Settings &rarr; Google &rarr; Ads
                    </strong>
                    .
                  </p>
                </div>
              </div>

              {/* Section 5 */}
              <div id="bvr-section-5" className="pt-8 border-t border-slate-800/80 scroll-mt-24">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-50 mb-3 flex items-baseline gap-3">
                  <span className="font-mono text-sm text-indigo-400 tabular-nums shrink-0">05.</span>
                  <span>Data Retention, Control &amp; Deletion</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-[68ch] mb-3">
                  Because no user account is required and all recordings remain strictly on your device, you have complete control over your files at all times:
                </p>
                <ul className="space-y-2.5 pl-5 list-disc marker:text-amber-400 text-sm sm:text-base text-slate-300 leading-relaxed max-w-[68ch]">
                  <li className="pl-1">Delete individual videos inside the Private Vault tab.</li>
                  <li className="pl-1">Clear all stored Vault recordings from the app&rsquo;s Settings screen.</li>
                  <li className="pl-1">
                    Uninstall the application at any time to permanently erase all app-private data and lock settings from your device.
                  </li>
                </ul>
              </div>

              {/* Section 6 */}
              <div id="bvr-section-6" className="pt-8 border-t border-slate-800/80 scroll-mt-24">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-50 mb-3 flex items-baseline gap-3">
                  <span className="font-mono text-sm text-indigo-400 tabular-nums shrink-0">06.</span>
                  <span>Children&rsquo;s Privacy</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-[68ch]">
                  Screen Off Video Recorder: BVR is intended for general utility use and is not directed to children under the age of 13. We do not knowingly collect personal information from children under 13.
                </p>
              </div>

              {/* Section 7 */}
              <div id="bvr-section-7" className="pt-8 border-t border-slate-800/80 scroll-mt-24">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-50 mb-3 flex items-baseline gap-3">
                  <span className="font-mono text-sm text-indigo-400 tabular-nums shrink-0">07.</span>
                  <span>Changes to This Privacy Policy</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-[68ch]">
                  We may update this Privacy Policy periodically to reflect app updates or legal requirements. Any changes will be posted on this page with an updated &ldquo;Last Updated&rdquo; date.
                </p>
              </div>

              {/* Section 8 */}
              <div id="bvr-section-8" className="pt-8 border-t border-slate-800/80 scroll-mt-24">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-50 mb-3 flex items-baseline gap-3">
                  <span className="font-mono text-sm text-indigo-400 tabular-nums shrink-0">08.</span>
                  <span>Contact Us</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-[68ch] mb-4">
                  If you have any questions, concerns, or requests regarding this Privacy Policy, contact KineticForge Studio at:
                </p>
                <address className="not-italic p-5 sm:p-6 rounded-lg bg-[#0B1120] border border-slate-800 space-y-2.5 text-sm text-slate-200">
                  <p className="font-semibold text-slate-50">
                    {STUDIO_INFO.legalEntity} (Unit: {STUDIO_INFO.brandName})
                  </p>
                  <p className="text-slate-300">
                    Email:{' '}
                    <a
                      href={`mailto:${STUDIO_INFO.supportEmail}`}
                      className="font-mono text-indigo-300 hover:text-indigo-200 underline decoration-indigo-500/40 underline-offset-4 break-all transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                    >
                      {STUDIO_INFO.supportEmail}
                    </a>
                  </p>
                  <p className="text-slate-300">
                    Website:{' '}
                    <a
                      href="https://www.kineticforgestudio.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-indigo-300 hover:text-indigo-200 underline decoration-indigo-500/40 underline-offset-4 break-all transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                    >
                      https://www.kineticforgestudio.in/
                    </a>
                  </p>
                </address>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
