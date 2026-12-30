import { ArrowLeft, Printer } from 'lucide-react';
import { STUDIO_INFO } from '../data/studio';

interface WtmpPrivacyPolicyPageProps {
  onBackHome: () => void;
}

const WTMP_TOC = [
  { id: 'wtmp-section-1', number: '01.', title: 'Local-First Privacy Overview' },
  { id: 'wtmp-section-2', number: '02.', title: 'Information Stored Locally on Your Device' },
  { id: 'wtmp-section-3', number: '03.', title: 'Optional Anti-Theft Geo-Tag & Map Tile Fetching' },
  { id: 'wtmp-section-4', number: '04.', title: 'Optional Gallery Export & Google Drive Cloud Backup' },
  { id: 'wtmp-section-5', number: '05.', title: 'Android Permissions & Why They Are Used' },
  { id: 'wtmp-section-6', number: '06.', title: 'Third-Party Advertising (Google AdMob)' },
  { id: 'wtmp-section-7', number: '07.', title: 'Data Retention, Deletion & Uninstall' },
  { id: 'wtmp-section-8', number: '08.', title: "Children's Privacy" },
  { id: 'wtmp-section-9', number: '09.', title: 'Policy Updates & Contact' },
];

export function WtmpPrivacyPolicyPage({ onBackHome }: WtmpPrivacyPolicyPageProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      aria-labelledby="wtmp-policy-title"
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
              href="/wtmp-privacy-policy.html"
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
                Effective Date · December 30, 2026
              </p>
              <h2 className="font-display text-lg font-semibold text-slate-50 mb-1.5">
                Table of Contents
              </h2>
              <p className="text-xs text-slate-400 mb-5">
                WTMP: TouchGuard Phone Alarm
              </p>

              <nav aria-label="Privacy Policy Table of Contents">
                <ul className="space-y-1.5 border-t border-slate-800/80 pt-4">
                  {WTMP_TOC.map((item) => (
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
              id="wtmp-policy-title"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 leading-tight mb-6"
            >
              Privacy Policy — WTMP: TouchGuard Phone Alarm
            </h1>

            {/* Policy Metadata Grid */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-6 mb-8 border-b border-slate-800/80 text-sm">
              <div>
                <dt className="text-xs text-slate-400 mb-1">Effective Date</dt>
                <dd className="font-mono tabular-nums text-slate-100">December 30, 2026</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400 mb-1">Developer</dt>
                <dd className="text-slate-100 font-medium">{STUDIO_INFO.brandName}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400 mb-1">Package Name</dt>
                <dd className="font-mono text-xs sm:text-sm text-indigo-300 break-all">
                  com.wtmp.whotouchedmyphone.touchguard
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400 mb-1">Contact Email</dt>
                <dd>
                  <a
                    href={`mailto:${STUDIO_INFO.supportEmail}`}
                    className="font-mono text-xs sm:text-sm text-indigo-300 hover:text-indigo-200 underline decoration-indigo-500/40 underline-offset-4 break-all transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                  >
                    {STUDIO_INFO.supportEmail}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="space-y-9">
              {/* Section 1 */}
              <div id="wtmp-section-1" className="scroll-mt-24">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-50 mb-3 flex items-baseline gap-3">
                  <span className="font-mono text-sm text-indigo-400 tabular-nums shrink-0">01.</span>
                  <span>Local-First Privacy Overview</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-[68ch]">
                  <strong className="text-slate-100 font-semibold">WTMP: TouchGuard Phone Alarm</strong>{' '}
                  (&ldquo;the App&rdquo;, Package:{' '}
                  <span className="font-mono text-xs sm:text-sm text-slate-200 break-all">
                    com.wtmp.whotouchedmyphone.touchguard
                  </span>
                  ) is built as a local-first anti-theft and intruder detection utility. KineticForge Studio does not operate backend servers to collect, transmit, view, store, or sell your intruder photos, PINs, GPS location stamps, or security event logs.
                </p>
              </div>

              {/* Section 2 */}
              <div id="wtmp-section-2" className="pt-8 border-t border-slate-800/80 scroll-mt-24">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-50 mb-3 flex items-baseline gap-3">
                  <span className="font-mono text-sm text-indigo-400 tabular-nums shrink-0">02.</span>
                  <span>Information Stored Locally on Your Device</span>
                </h2>
                <ul className="space-y-3 pl-5 list-disc marker:text-amber-400 text-sm sm:text-base text-slate-300 leading-relaxed max-w-[68ch]">
                  <li className="pl-1">
                    <strong className="text-slate-100 font-semibold">Intruder Photos &amp; Event Logs:</strong>{' '}
                    When protection is armed, front-camera photos and event logs (failed lock-screen PIN/pattern attempts, motion/touch alerts, charger unplug events, pocket removal alerts, optional Safe Place unlock logs, plus device battery level and network type at the time of the event) are stored privately inside the App&rsquo;s internal storage on your device.
                  </li>
                  <li className="pl-1">
                    <strong className="text-slate-100 font-semibold">Optional Geo-Tag Data:</strong>{' '}
                    If you turn on the optional Anti-Theft Geo-Tag Stamp in Settings, captured alert records also store GPS coordinates, offline Plus Code, approximate street address, compass heading, and sea-level (MSL) altitude locally on your device and inside the photo&rsquo;s watermark and EXIF metadata.
                  </li>
                  <li className="pl-1">
                    <strong className="text-slate-100 font-semibold">Disarm PIN &amp; Biometrics:</strong>{' '}
                    Your 4-digit PIN and app preferences remain stored locally on your device. Fingerprint and face unlock are handled exclusively by Android&rsquo;s system{' '}
                    <span className="font-mono text-xs sm:text-sm text-slate-200">BiometricPrompt</span>; the App never accesses, collects, or stores biometric templates.
                  </li>
                </ul>
              </div>

              {/* Section 3 */}
              <div id="wtmp-section-3" className="pt-8 border-t border-slate-800/80 scroll-mt-24">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-50 mb-3 flex items-baseline gap-3">
                  <span className="font-mono text-sm text-indigo-400 tabular-nums shrink-0">03.</span>
                  <span>Optional Anti-Theft Geo-Tag &amp; Map Tile Fetching</span>
                </h2>
                <ul className="space-y-3 pl-5 list-disc marker:text-amber-400 text-sm sm:text-base text-slate-300 leading-relaxed max-w-[68ch]">
                  <li className="pl-1">
                    <strong className="text-slate-100 font-semibold">Disabled by Default:</strong>{' '}
                    Location features are strictly opt-in and inactive unless you explicitly turn on &ldquo;Anti-Theft Geo-Tag Stamp&rdquo; in Settings and grant permission.
                  </li>
                  <li className="pl-1">
                    <strong className="text-slate-100 font-semibold">Purpose:</strong>{' '}
                    When enabled and the Shield is armed, the App reads device location (coordinates, sea-level altitude, compass direction, Plus Code, and street address via Android Geocoder) solely to stamp location details onto captured intruder photos and embed GPS EXIF data to help you locate a lost or stolen device.
                  </li>
                  <li className="pl-1">
                    <strong className="text-slate-100 font-semibold">Satellite Map Thumbnail:</strong>{' '}
                    When an alert triggers while online with Geo-Tag enabled, the App requests a public map tile image (from ArcGIS World Imagery or OpenStreetMap) for the alert coordinates solely to render the mini map preview onto the photo. No account information or personal identifiers are sent to map tile servers.
                  </li>
                  <li className="pl-1">
                    <strong className="text-slate-100 font-semibold">No Continuous Background Tracking:</strong>{' '}
                    The App does not request{' '}
                    <span className="font-mono text-xs sm:text-sm text-slate-200 break-all">
                      ACCESS_BACKGROUND_LOCATION
                    </span>{' '}
                    and never tracks your location continuously in the background or sends location data to KineticForge Studio servers.
                  </li>
                </ul>
              </div>

              {/* Section 4 */}
              <div id="wtmp-section-4" className="pt-8 border-t border-slate-800/80 scroll-mt-24">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-50 mb-3 flex items-baseline gap-3">
                  <span className="font-mono text-sm text-indigo-400 tabular-nums shrink-0">04.</span>
                  <span>Optional Gallery Export &amp; Google Drive Cloud Backup</span>
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-[68ch]">
                  <ul className="space-y-3 pl-5 list-disc marker:text-amber-400">
                    <li className="pl-1">
                      <strong className="text-slate-100 font-semibold">
                        Gallery / Google Photos Export (Optional):
                      </strong>{' '}
                      Only when enabled by you in Settings, stamped alert photos are copied to your device&rsquo;s{' '}
                      <span className="font-mono text-xs sm:text-sm text-slate-200">
                        Pictures/WTMP_Alerts
                      </span>{' '}
                      folder so you can view or back them up with your preferred gallery or cloud photos app.
                    </li>
                    <li className="pl-1">
                      <strong className="text-slate-100 font-semibold">
                        Google Drive Backup (Optional):
                      </strong>{' '}
                      Only when explicitly connected by you in Settings, the App requests the single non-sensitive scope{' '}
                      <span className="font-mono text-xs sm:text-sm text-indigo-300 break-all">
                        https://www.googleapis.com/auth/drive.file
                      </span>{' '}
                      solely to create a folder named{' '}
                      <strong className="text-slate-100 font-semibold">
                        &ldquo;WTMP TouchGuard Alerts&rdquo;
                      </strong>{' '}
                      and upload alert photos (along with optional location, elevation, and Google Maps link metadata in the file description if Geo-Tag is enabled) directly from your device to your own personal Google Drive.
                    </li>
                    <li className="pl-1">
                      <strong className="text-slate-100 font-semibold">Strict Scope Limit:</strong>{' '}
                      The App cannot view, read, modify, or delete any other files or folders in your Google Drive.
                    </li>
                    <li className="pl-1">
                      <strong className="text-slate-100 font-semibold">Limited Use Commitments:</strong>{' '}
                      Google user data accessed through the App is never sold, never transferred to third parties, never used for advertising (including personalized or retargeting ads), never read by humans, and never used to develop, improve, or train generalized AI or machine learning models.
                    </li>
                    <li className="pl-1">
                      <strong className="text-slate-100 font-semibold">Revoking Access:</strong>{' '}
                      You can disconnect Google Drive at any time inside the App&rsquo;s Settings or revoke access directly at{' '}
                      <a
                        href="https://myaccount.google.com/permissions"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-300 hover:text-indigo-200 underline decoration-indigo-500/40 underline-offset-4 break-all transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                      >
                        https://myaccount.google.com/permissions
                      </a>
                      .
                    </li>
                  </ul>

                  <div className="p-4 sm:p-5 rounded-lg bg-[#0B1120] border border-amber-500/30 text-sm text-slate-100 space-y-2">
                    <p className="text-xs font-semibold text-amber-400 tracking-wide">
                      Google API Limited Use Disclosure
                    </p>
                    <p className="leading-relaxed">
                      WTMP: TouchGuard Phone Alarm&rsquo;s use and transfer to any other app of information received from Google APIs will adhere to the{' '}
                      <a
                        href="https://developers.google.com/terms/api-services-user-data-policy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-indigo-300 hover:text-indigo-200 underline decoration-indigo-500/40 underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                      >
                        Google API Services User Data Policy
                      </a>
                      , including the Limited Use requirements.
                    </p>
                  </div>
                </div>
              </div>

              {/* Section 5 */}
              <div id="wtmp-section-5" className="pt-8 border-t border-slate-800/80 scroll-mt-24">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-50 mb-3 flex items-baseline gap-3">
                  <span className="font-mono text-sm text-indigo-400 tabular-nums shrink-0">05.</span>
                  <span>Android Permissions &amp; Why They Are Used</span>
                </h2>
                <ul className="space-y-3 pl-5 list-disc marker:text-amber-400 text-sm sm:text-base text-slate-300 leading-relaxed max-w-[68ch]">
                  <li className="pl-1">
                    <strong className="text-slate-100 font-semibold">
                      Camera &amp; Camera Foreground Service (
                    </strong>
                    <span className="font-mono text-xs sm:text-sm text-slate-200">CAMERA</span>,{' '}
                    <span className="font-mono text-xs sm:text-sm text-slate-200 break-all">
                      FOREGROUND_SERVICE_CAMERA
                    </span>
                    <strong className="text-slate-100 font-semibold">):</strong> Used only while protection is armed by you to capture silent front-camera intruder photos when an alarm or failed unlock attempt occurs.
                  </li>
                  <li className="pl-1">
                    <strong className="text-slate-100 font-semibold">Device Administrator (</strong>
                    <span className="font-mono text-xs sm:text-sm text-slate-200">
                      BIND_DEVICE_ADMIN
                    </span>{' '}
                    with{' '}
                    <span className="font-mono text-xs sm:text-sm text-slate-200">
                      &lt;watch-login /&gt;
                    </span>{' '}
                    <strong className="text-slate-100 font-semibold">policy only):</strong> Used solely to detect failed lock-screen unlock attempts. The App does not request or use permissions to wipe device data, remotely lock the screen, or reset passwords. You can deactivate Device Admin and uninstall the App in one tap from Settings.
                  </li>
                  <li className="pl-1">
                    <strong className="text-slate-100 font-semibold">
                      Optional Location &amp; Location Foreground Service (
                    </strong>
                    <span className="font-mono text-xs sm:text-sm text-slate-200 break-all">
                      ACCESS_FINE_LOCATION
                    </span>
                    ,{' '}
                    <span className="font-mono text-xs sm:text-sm text-slate-200 break-all">
                      ACCESS_COARSE_LOCATION
                    </span>
                    ,{' '}
                    <span className="font-mono text-xs sm:text-sm text-slate-200 break-all">
                      FOREGROUND_SERVICE_LOCATION
                    </span>
                    <strong className="text-slate-100 font-semibold">):</strong> Disabled by default. Used only when Geo-Tagging is turned ON and Shield is armed to stamp GPS coordinates, street address, Plus Code, and sea-level altitude onto alert photos.
                  </li>
                  <li className="pl-1">
                    <strong className="text-slate-100 font-semibold">
                      Special-Use Foreground Service &amp; Device Sensors (
                    </strong>
                    <span className="font-mono text-xs sm:text-sm text-slate-200 break-all">
                      FOREGROUND_SERVICE_SPECIAL_USE
                    </span>
                    <strong className="text-slate-100 font-semibold">):</strong> Keeps motion (accelerometer), pocket (proximity), compass/rotation, and charger-unplug monitoring active with a visible persistent notification while protection is armed.
                  </li>
                  <li className="pl-1">
                    <strong className="text-slate-100 font-semibold">Notifications (</strong>
                    <span className="font-mono text-xs sm:text-sm text-slate-200 break-all">
                      POST_NOTIFICATIONS
                    </span>
                    <strong className="text-slate-100 font-semibold">):</strong> Displays the active protection status notification while armed.
                  </li>
                </ul>
              </div>

              {/* Section 6 */}
              <div id="wtmp-section-6" className="pt-8 border-t border-slate-800/80 scroll-mt-24">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-50 mb-3 flex items-baseline gap-3">
                  <span className="font-mono text-sm text-indigo-400 tabular-nums shrink-0">06.</span>
                  <span>Third-Party Advertising (Google AdMob)</span>
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-[68ch]">
                  <p>
                    We use Google AdMob to display banner and interstitial ads. Google AdMob may automatically collect device identifiers (including the Android Advertising ID), approximate location, IP address, app interaction events, and crash diagnostics to serve and measure ads under{' '}
                    <a
                      href="https://policies.google.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-300 hover:text-indigo-200 underline decoration-indigo-500/40 underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                    >
                      Google&rsquo;s Privacy Policy
                    </a>
                    .
                  </p>
                  <p className="p-4 rounded-lg bg-[#0B1120] border border-slate-800 text-sm text-slate-200">
                    Users can reset or opt out of personalized ads anytime in{' '}
                    <strong className="text-amber-300 font-semibold">
                      Android Settings &rarr; Google &rarr; Ads
                    </strong>
                    .
                  </p>
                </div>
              </div>

              {/* Section 7 */}
              <div id="wtmp-section-7" className="pt-8 border-t border-slate-800/80 scroll-mt-24">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-50 mb-3 flex items-baseline gap-3">
                  <span className="font-mono text-sm text-indigo-400 tabular-nums shrink-0">07.</span>
                  <span>Data Retention, Deletion &amp; Uninstall</span>
                </h2>
                <ul className="space-y-2.5 pl-5 list-disc marker:text-amber-400 text-sm sm:text-base text-slate-300 leading-relaxed max-w-[68ch]">
                  <li className="pl-1">
                    Users can delete individual alert photos or clear all logs inside the Reports tab at any time.
                  </li>
                  <li className="pl-1">
                    Uninstalling the App permanently deletes all locally stored photos, PINs, and settings. Photos previously exported to{' '}
                    <span className="font-mono text-xs sm:text-sm text-slate-200">
                      Pictures/WTMP_Alerts
                    </span>{' '}
                    or uploaded to your personal Google Drive remain under your control and can be deleted directly from the Gallery or Google Drive.
                  </li>
                </ul>
              </div>

              {/* Section 8 */}
              <div id="wtmp-section-8" className="pt-8 border-t border-slate-800/80 scroll-mt-24">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-50 mb-3 flex items-baseline gap-3">
                  <span className="font-mono text-sm text-indigo-400 tabular-nums shrink-0">08.</span>
                  <span>Children&rsquo;s Privacy</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-[68ch]">
                  This App is not directed to children under 13, and KineticForge Studio does not knowingly collect personal information from children.
                </p>
              </div>

              {/* Section 9 */}
              <div id="wtmp-section-9" className="pt-8 border-t border-slate-800/80 scroll-mt-24">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-50 mb-3 flex items-baseline gap-3">
                  <span className="font-mono text-sm text-indigo-400 tabular-nums shrink-0">09.</span>
                  <span>Policy Updates &amp; Contact</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-[68ch] mb-4">
                  Updates to this policy will be posted on this page with a revised Effective Date. For privacy questions or support requests, email{' '}
                  <a
                    href={`mailto:${STUDIO_INFO.supportEmail}`}
                    className="font-mono text-indigo-300 hover:text-indigo-200 underline decoration-indigo-500/40 underline-offset-4 break-all transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                  >
                    {STUDIO_INFO.supportEmail}
                  </a>
                  .
                </p>
                <address className="not-italic p-5 sm:p-6 rounded-lg bg-[#0B1120] border border-slate-800 space-y-2 text-sm text-slate-200">
                  <p className="font-semibold text-slate-50">
                    {STUDIO_INFO.legalEntity} (Unit: {STUDIO_INFO.brandName})
                  </p>
                  <p className="text-slate-300">{STUDIO_INFO.privacyAddress}</p>
                  <p className="text-xs font-mono tabular-nums text-slate-400">
                    UDYAM: {STUDIO_INFO.udyamNumber} · D-U-N-S®: {STUDIO_INFO.dunsNumber}
                  </p>
                  <p className="pt-1 text-slate-300">
                    Email:{' '}
                    <a
                      href={`mailto:${STUDIO_INFO.supportEmail}`}
                      className="font-mono text-indigo-300 hover:text-indigo-200 underline decoration-indigo-500/40 underline-offset-4 break-all transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded-sm"
                    >
                      {STUDIO_INFO.supportEmail}
                    </a>
                  </p>
                  <p className="text-slate-300">
                    Phone:{' '}
                    <span className="font-mono tabular-nums text-slate-100">
                      {STUDIO_INFO.supportPhone}
                    </span>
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
