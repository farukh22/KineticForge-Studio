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
import type { StudioAppItem } from './data/studio';

const HOME_TITLE =
  'KineticForge Studio — Software & Mobile Game Publishing Unit of GUJARAT CONSTRUCTION';
const BVR_POLICY_TITLE =
  'Privacy Policy — Screen Off Video Recorder: BVR | KineticForge Studio';

function isBvrPolicyPath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '');
  return normalized === '/privacy-policy-bvr' || normalized === '/privacy-policy-bvr.html';
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [selectedApp, setSelectedApp] = useState<StudioAppItem | null>(null);

  const showingBvrPolicy = isBvrPolicyPath(pathname);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = showingBvrPolicy ? BVR_POLICY_TITLE : HOME_TITLE;
  }, [showingBvrPolicy]);

  const scrollToSelector = (selector: string) => {
    window.requestAnimationFrame(() => {
      const target = document.querySelector(selector);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleNavigateHomeSection = (selector: string) => {
    if (showingBvrPolicy) {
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

  const handleBackHome = () => {
    window.history.pushState({}, '', '/');
    setPathname('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1120] text-slate-100">
      <a
        href={showingBvrPolicy ? '#bvr-policy-title' : '#home'}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-indigo-600 focus:text-white focus:rounded-lg focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <Navbar
        onHomeRoute={!showingBvrPolicy}
        onNavigateSection={handleNavigateHomeSection}
      />

      <main className="flex-1">
        {showingBvrPolicy ? (
          <BvrPrivacyPolicyPage onBackHome={handleBackHome} />
        ) : (
          <>
            <HeroSection />
            <AppsShowcase onSelectApp={setSelectedApp} />
            <AboutLegalSection />
            <PrivacyPolicySection onOpenBvrPolicy={handleOpenBvrPolicy} />
            <ContactSupportSection />
          </>
        )}
      </main>

      <Footer
        onNavigateSection={handleNavigateHomeSection}
        onOpenBvrPolicy={handleOpenBvrPolicy}
      />

      {!showingBvrPolicy && (
        <AppDetailModal
          app={selectedApp}
          onClose={() => setSelectedApp(null)}
          onNavigateSection={handleNavigateHomeSection}
        />
      )}
    </div>
  );
}
