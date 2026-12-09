import { useState } from 'react';
import { AboutLegalSection } from './components/AboutLegalSection';
import { AppDetailModal } from './components/AppDetailModal';
import { AppsShowcase } from './components/AppsShowcase';
import { ContactSupportSection } from './components/ContactSupportSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PrivacyPolicySection } from './components/PrivacyPolicySection';
import type { StudioAppItem } from './data/studio';

export default function App() {
  const [selectedApp, setSelectedApp] = useState<StudioAppItem | null>(null);

  const handleNavigateSection = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1120] text-slate-100">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-indigo-600 focus:text-white focus:rounded-lg focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AppsShowcase onSelectApp={setSelectedApp} />
        <AboutLegalSection />
        <PrivacyPolicySection />
        <ContactSupportSection />
      </main>

      <Footer />

      <AppDetailModal
        app={selectedApp}
        onClose={() => setSelectedApp(null)}
        onNavigateSection={handleNavigateSection}
      />
    </div>
  );
}
