import { useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { StudioCafeSection } from './components/StudioCafeSection';
import { VisitSection } from './components/VisitSection';
import { WashTiersSection } from './components/WashTiersSection';

export default function App() {
  const [selectedService, setSelectedService] = useState('Diamond Car Wash');

  const scrollToVisit = () => {
    const el = document.getElementById('visit');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    scrollToVisit();
  };

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#F4F4F5]">
      <Header onBookClick={scrollToVisit} />
      <main>
        <Hero onBookClick={scrollToVisit} />
        <WashTiersSection onSelectService={handleSelectService} />
        <ServicesSection onSelectService={handleSelectService} />
        <StudioCafeSection />
        <VisitSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>
      <Footer />
    </div>
  );
}
