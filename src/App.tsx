import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { LightboxModal, VideoModal } from './components/LightboxModal';
import { ContactModal } from './components/ContactModal';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesStackSection } from './sections/ServicesStackSection';
import { RecentWorkSection } from './sections/RecentWorkSection';
import { GlobalProjectsSection } from './sections/GlobalProjectsSection';
import { ClientsPresenceSection } from './sections/ClientsPresenceSection';
import { TeamSection } from './sections/TeamSection';
import { FooterSection } from './sections/FooterSection';
import type { CampaignWork, MediaItem } from './data/siteContent';

export function App() {
  const lenisRef = useRef<Lenis | null>(null);

  const [contactOpen, setContactOpen] = useState(false);
  const [contactService, setContactService] = useState<string | undefined>();

  const [lightboxItems, setLightboxItems] = useState<MediaItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const [activeCampaign, setActiveCampaign] = useState<CampaignWork | null>(null);

  // Initialize Lenis smooth wheel ONLY on fine-pointer desktop devices
  // so mobile phones use native 120Hz OS touch momentum with zero CPU drag/stutter
  useEffect(() => {
    const isDesktopPointer = window.matchMedia('(pointer: fine)').matches;
    if (!isDesktopPointer) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis scroll when a modal is open
  useEffect(() => {
    const modalOpen = contactOpen || lightboxIndex !== null || activeCampaign !== null;
    if (modalOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [contactOpen, lightboxIndex, activeCampaign]);

  const handleNavigate = (selector: string) => {
    const el = document.querySelector(selector);
    if (el && lenisRef.current) {
      lenisRef.current.scrollTo(el as HTMLElement, { offset: 0, duration: 1.2 });
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenContact = (defaultSrv?: string) => {
    setContactService(defaultSrv);
    setContactOpen(true);
  };

  const handleOpenLightbox = (items: MediaItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  return (
    <div className="film-grain min-h-screen bg-[#0A0A0B] text-[#F5F2EC]">
      <Navbar onOpenContact={handleOpenContact} onNavigate={handleNavigate} />

      <main>
        {/* Layer 0: Receding Full-Viewport Architectural Hero */}
        <HeroSection
          onOpenContact={() => handleOpenContact()}
          onNavigate={handleNavigate}
        />

        {/* Layer 1: Rising Warm-Ivory Philosophy & 7-Step Engine Sheet */}
        <AboutSection
          onOpenLightbox={handleOpenLightbox}
          onNavigate={handleNavigate}
        />

        {/* Layer 2: Signature Sticky Stacking Deck — 8 Merging Service Layers */}
        <ServicesStackSection
          onOpenLightbox={handleOpenLightbox}
          onOpenContact={(srv) => handleOpenContact(srv)}
        />

        {/* Layer 3: Rising Warm-Ivory Selected Campaigns & Case Study Sheet */}
        <RecentWorkSection onSelectCampaign={setActiveCampaign} />

        {/* Layer 4: Deep Obsidian Global Presence & International Projects */}
        <GlobalProjectsSection onOpenLightbox={handleOpenLightbox} />

        {/* Layer 5: Rising Warm-Ivory Clients & Pan-India Hubs Sheet */}
        <ClientsPresenceSection />

        {/* Editorial Leadership & Team Portrait Gallery */}
        <TeamSection />
      </main>

      {/* Layer 6: Architectural Curtain Footer */}
      <FooterSection
        onOpenContact={() => handleOpenContact()}
        onNavigate={handleNavigate}
      />

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />

      <VideoModal
        campaign={activeCampaign}
        onClose={() => setActiveCampaign(null)}
      />

      <ContactModal
        isOpen={contactOpen}
        defaultService={contactService}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}

export default App;
