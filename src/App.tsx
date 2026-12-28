import { useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroScrollStory } from './components/HeroScrollStory';
import { ScenesScrollStory } from './components/ScenesScrollStory';
import { GallerySection } from './components/GallerySection';
import { ServicesSection } from './components/ServicesSection';
import { MaterialsSection } from './components/MaterialsSection';
import { ClosingAndContact } from './components/ClosingAndContact';
import { CORE_SERVICES } from './data/arkaData';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(CORE_SERVICES[0].title);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 650);
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollToContact();
  };

  const handleExplore = () => {
    const scenesEl = document.getElementById('scenes');
    if (scenesEl) {
      scenesEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F5F1EB] text-[#303643]">
        <Navbar onStartProject={scrollToContact} />

        <main>
          <HeroScrollStory onExplore={handleExplore} />
          <ScenesScrollStory />
          <GallerySection />
          <ServicesSection onSelectService={handleSelectService} />
          <MaterialsSection />
          <ClosingAndContact
            selectedService={selectedService}
            onStartProject={scrollToContact}
            nameInputRef={nameInputRef}
          />
        </main>
      </div>
    </MotionConfig>
  );
}
