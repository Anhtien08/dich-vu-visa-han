import { useState } from 'react';
import { ChecklistSection } from './components/ChecklistSection';
import { ConsultationForm } from './components/ConsultationForm';
import { FaqSection } from './components/FaqSection';
import { FloatingContactButtons } from './components/FloatingContactButtons';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MobileStickyBar } from './components/MobileStickyBar';
import { OfficesSection } from './components/OfficesSection';
import { PricingSection } from './components/PricingSection';
import { ProcessSection } from './components/ProcessSection';
import { ReviewCasesSection } from './components/ReviewCasesSection';
import { TimelineSection } from './components/TimelineSection';
import { VisaResultsSection } from './components/VisaResultsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import type { VisaNeed } from './data/visaData';

export default function App() {
  const [selectedNeed, setSelectedNeed] = useState<VisaNeed | ''>('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [prefilledNote, setPrefilledNote] = useState('');

  const scrollToForm = () => {
    const formSection = document.getElementById('tu-van');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPackage = (options: {
    need: VisaNeed;
    region?: string;
    note?: string;
  }) => {
    setSelectedNeed(options.need);
    if (options.region !== undefined) {
      setSelectedRegion(options.region);
    }
    if (options.note !== undefined) {
      setPrefilledNote(options.note);
    }
    scrollToForm();
  };

  const handleSelectNeed = (need: VisaNeed) => {
    setSelectedNeed(need);
    scrollToForm();
  };

  const handleSelectSituation = (note: string) => {
    setPrefilledNote(note);
    scrollToForm();
  };

  return (
    <div className="min-h-screen flex flex-col flex-1 bg-light-surface text-light-on-surface">
      <Header />
      <main id="top" className="flex-1 flex flex-col">
        <HeroSection />
        <PricingSection onSelectPackage={handleSelectPackage} />
        <TimelineSection />
        <VisaResultsSection />
        <ChecklistSection onSelectNeed={handleSelectNeed} />
        <ProcessSection />
        <ReviewCasesSection onSelectSituation={handleSelectSituation} />
        <WhyChooseSection />
        <FaqSection />
        <ConsultationForm
          selectedNeed={selectedNeed}
          onNeedChange={setSelectedNeed}
          prefilledRegion={selectedRegion}
          onRegionChange={setSelectedRegion}
          prefilledNote={prefilledNote}
          onNoteChange={setPrefilledNote}
        />
        <OfficesSection />
      </main>
      <Footer />
      <MobileStickyBar />
      <FloatingContactButtons />
    </div>
  );
}
