import React, { lazy, Suspense, useState } from 'react';
import { motion, MotionConfig, useScroll, useSpring } from 'motion/react';
import { CoatOfArmsWork } from './data/works';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WorksGallery } from './components/WorksGallery';
import { AboutArtist } from './components/AboutArtist';
import { Differentials } from './components/Differentials';
import { SocialProofSection } from './components/SocialProofSection';
import { FAQSection } from './components/FAQSection';
import { ConversionCTA } from './components/ConversionCTA';
import { Footer } from './components/Footer';
import { AtelierEmbers } from './components/AtelierEmbers';
import {
  FloatingWhatsAppButton,
  useSmoothWheelScroll,
} from './components/EditorialMotion';

const ArtworkLightbox = lazy(() =>
  import('./components/ArtworkLightbox').then((m) => ({
    default: m.ArtworkLightbox,
  }))
);
const ConsultationModal = lazy(() =>
  import('./components/ConsultationModal').then((m) => ({
    default: m.ConsultationModal,
  }))
);

function GoldScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left bg-gradient-to-r from-[#B58A3B] via-[#F2E8D4] to-[#D8B66A] pointer-events-none"
    />
  );
}

export default function App() {
  const [selectedWork, setSelectedWork] = useState<CoatOfArmsWork | null>(null);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationReference, setConsultationReference] = useState('');

  const handleOpenConsultation = (reference = '') => {
    setConsultationReference(reference);
    setConsultationOpen(true);
  };

  useSmoothWheelScroll(Boolean(selectedWork) || consultationOpen);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#100A06] text-[#F2E8D4] flex flex-col relative">
        <AtelierEmbers />
        <GoldScrollProgress />
        <Header onOpenConsultation={() => handleOpenConsultation()} />

        <main className="flex-1">
          <Hero onOpenConsultation={() => handleOpenConsultation()} />
          <WorksGallery onSelectWork={(work) => setSelectedWork(work)} />
          <AboutArtist />
          <Differentials />
          <SocialProofSection
            onOpenConsultation={() => handleOpenConsultation()}
          />
          <FAQSection />
          <ConversionCTA onOpenConsultation={() => handleOpenConsultation()} />
        </main>

        <Footer />
        <FloatingWhatsAppButton />

        <Suspense fallback={null}>
          {selectedWork && (
            <ArtworkLightbox
              work={selectedWork}
              onClose={() => setSelectedWork(null)}
              onSelectWork={(work) => setSelectedWork(work)}
              onRequestSimilar={(familyName) =>
                handleOpenConsultation(`Brasão ${familyName}`)
              }
            />
          )}

          {consultationOpen && (
            <ConsultationModal
              isOpen={consultationOpen}
              initialReference={consultationReference}
              onClose={() => setConsultationOpen(false)}
            />
          )}
        </Suspense>
      </div>
    </MotionConfig>
  );
}
