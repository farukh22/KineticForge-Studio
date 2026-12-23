import { useEffect, useState } from 'react';
import { AboutLegalSection } from './components/AboutLegalSection';
import { AppDetailModal } from './components/AppDetailModal';
import { AppsShowcase } from './components/AppsShowcase';
import { BvrPrivacyPolicyPage } from './components/BvrPrivacyPolicyPage';
import { ContactSupportSection } from './components/ContactSupportSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PrivacyPolicySection } from './components/PrivacyPolicySection';
import { WtmpPrivacyPolicyPage } from './components/WtmpPrivacyPolicyPage';
import type { StudioAppItem } from './data/studio';

const HOME_TITLE =
  'KineticForge Studio — Software & Mobile Game Publishing Unit of GUJARAT CONSTRUCTION';
const BVR_POLICY_TITLE =
  'Privacy Policy — Screen Off Video Recorder: BVR | KineticForge Studio';
const WTMP_POLICY_TITLE =
  'Privacy Policy — WTMP: TouchGuard Phone Alarm | KineticForge Studio';

type ActiveRoute = 'home' | 'bvr-policy' | 'wtmp-policy';

function resolveRoute(pathname: string): ActiveRoute {
  const normalized = pathname.replace(/\/+$/, '');
  if (normalized === '/privacy-policy-bvr' || normalized === '/privacy-policy-bvr.html') {
    return 'bvr-policy';
  }
  if (normalized === '/wtmp-privacy-policy' || normalized === '/wtmp-privacy-policy.html') {
    return 'wtmp-policy';
  }
  return 'home';
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [selectedApp, setSelectedApp] = useState<StudioAppItem | null>(null);

  const activeRoute = resolveRoute(pathname);
  const onHomeRoute = activeRoute === 'home';

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (activeRoute === 'bvr-policy') {
      document.title = BVR_POLICY_TITLE;
    } else if (activeRoute === 'wtmp-policy') {
      document.title = WTMP_POLICY_TITLE;
    } else {
      document.title = HOME_TITLE;
    }
  }, [activeRoute]);

  const scrollToSelector = (selector: string) => {
    window.requestAnimationFrame(() => {
      const target = document.querySelector(selector);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleNavigateHomeSection = (selector: string) => {
    if (!onHomeRoute) {
      window.history.pushState({}, '', '/');
      setPathname('/');
      if (selector === '#home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        window.setTimeout(() => scrollToSelector(selector), 60);
      }
      return;
    }
    scrollToSelector(selector);
  };

  const handleOpenBvrPolicy = () => {
    setSelectedApp(null);
    window.history.pushState({}, '', '/privacy-policy-bvr');
    setPathname('/privacy-policy-bvr');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenWtmpPolicy = () => {
    setSelectedApp(null);
    window.history.pushState({}, '', '/wtmp-privacy-policy');
    setPathname('/wtmp-privacy-policy');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackHome = () => {
    window.history.pushState({}, '', '/');
    setPathname('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const skipHref =
    activeRoute === 'bvr-policy'
      ? '#bvr-policy-title'
      : activeRoute === 'wtmp-policy'
        ? '#wtmp-policy-title'
        : '#home';

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1120] text-slate-100">
      <a
        href={skipHref}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-indigo-600 focus:text-white focus:rounded-lg focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <Navbar
        onHomeRoute={onHomeRoute}
        onNavigateSection={handleNavigateHomeSection}
      />

      <main className="flex-1">
        {activeRoute === 'bvr-policy' ? (
          <BvrPrivacyPolicyPage onBackHome={handleBackHome} />
        ) : activeRoute === 'wtmp-policy' ? (
          <WtmpPrivacyPolicyPage onBackHome={handleBackHome} />
        ) : (
          <>
            <HeroSection />
            <AppsShowcase onSelectApp={setSelectedApp} />
            <AboutLegalSection />
            <PrivacyPolicySection
              onOpenBvrPolicy={handleOpenBvrPolicy}
              onOpenWtmpPolicy={handleOpenWtmpPolicy}
            />
            <ContactSupportSection />
          </>
        )}
      </main>

      <Footer
        onNavigateSection={handleNavigateHomeSection}
        onOpenBvrPolicy={handleOpenBvrPolicy}
        onOpenWtmpPolicy={handleOpenWtmpPolicy}
      />

      {onHomeRoute && (
        <AppDetailModal
          app={selectedApp}
          onClose={() => setSelectedApp(null)}
          onNavigateSection={handleNavigateHomeSection}
        />
      )}
    </div>
  );
}
