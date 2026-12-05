import React, { lazy, Suspense, useEffect, useState } from 'react';
import { motion, MotionConfig, useScroll, useSpring } from 'motion/react';
import { CoatOfArmsWork } from './data/works';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AtelierEmbers } from './components/AtelierEmbers';
import { FloatingWhatsAppButton } from './components/EditorialMotion';

const loadWorksGallery = () =>
  import('./components/WorksGallery').then((m) => ({ default: m.WorksGallery }));
const loadAboutArtist = () =>
  import('./components/AboutArtist').then((m) => ({ default: m.AboutArtist }));
const loadDifferentials = () =>
  import('./components/Differentials').then((m) => ({
    default: m.Differentials,
  }));
const loadSocialProofSection = () =>
  import('./components/SocialProofSection').then((m) => ({
    default: m.SocialProofSection,
  }));
const loadFAQSection = () =>
  import('./components/FAQSection').then((m) => ({ default: m.FAQSection }));
const loadConversionCTA = () =>
  import('./components/ConversionCTA').then((m) => ({
    default: m.ConversionCTA,
  }));
const loadFooter = () =>
  import('./components/Footer').then((m) => ({ default: m.Footer }));

const WorksGallery = lazy(loadWorksGallery);
const AboutArtist = lazy(loadAboutArtist);
const Differentials = lazy(loadDifferentials);
const SocialProofSection = lazy(loadSocialProofSection);
const FAQSection = lazy(loadFAQSection);
const ConversionCTA = lazy(loadConversionCTA);
const Footer = lazy(loadFooter);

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

function SectionPlaceholder({
  id,
  bg = 'bg-[#100A06]',
  minHeight = 'min-h-[680px]',
}: {
  id?: string;
  bg?: string;
  minHeight?: string;
}) {
  return (
    <div
      id={id}
      aria-hidden="true"
      className={`${bg} ${minHeight} border-t border-[#B58A3B]/15`}
    />
  );
}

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

  // Prefetch below-the-fold sections on idle right after Hero paints
  useEffect(() => {
    const prefetchBelowFold = () => {
      loadWorksGallery();
      loadAboutArtist();
      loadDifferentials();
      loadSocialProofSection();
      loadFAQSection();
      loadConversionCTA();
      loadFooter();
    };

    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(prefetchBelowFold, { timeout: 600 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(prefetchBelowFold, 120);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#100A06] text-[#F2E8D4] flex flex-col relative">
        <AtelierEmbers />
        <GoldScrollProgress />
        <Header onOpenConsultation={() => handleOpenConsultation()} />

        <main className="flex-1">
          <Hero onOpenConsultation={() => handleOpenConsultation()} />

          <Suspense
            fallback={<SectionPlaceholder id="trabalhos" bg="bg-[#140C07]" minHeight="min-h-[760px]" />}
          >
            <WorksGallery onSelectWork={(work) => setSelectedWork(work)} />
          </Suspense>

          <div className="perf-section">
            <Suspense
              fallback={<SectionPlaceholder id="sobre" bg="bg-[#100A06]" minHeight="min-h-[760px]" />}
            >
              <AboutArtist />
            </Suspense>
          </div>

          <div className="perf-section">
            <Suspense fallback={<SectionPlaceholder bg="bg-[#170E09]" minHeight="min-h-[260px]" />}>
              <Differentials />
            </Suspense>
          </div>

          <div className="perf-section">
            <Suspense
              fallback={<SectionPlaceholder id="depoimentos" bg="bg-[#100A06]" minHeight="min-h-[760px]" />}
            >
              <SocialProofSection
                onOpenConsultation={() => handleOpenConsultation()}
              />
            </Suspense>
          </div>

          <div className="perf-section">
            <Suspense
              fallback={<SectionPlaceholder id="duvidas" bg="bg-[#140C07]" minHeight="min-h-[620px]" />}
            >
              <FAQSection />
            </Suspense>
          </div>

          <div className="perf-section">
            <Suspense
              fallback={<SectionPlaceholder id="contato" bg="bg-[#0D0704]" minHeight="min-h-[580px]" />}
            >
              <ConversionCTA onOpenConsultation={() => handleOpenConsultation()} />
            </Suspense>
          </div>
        </main>

        <div className="perf-section">
          <Suspense fallback={<SectionPlaceholder bg="bg-[#090503]" minHeight="min-h-[380px]" />}>
            <Footer />
          </Suspense>
        </div>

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
