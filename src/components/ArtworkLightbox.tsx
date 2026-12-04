import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CoatOfArmsWork, WORKS_COLLECTION } from '../data/works';
import { WhatsAppGoldIcon } from './HeraldicOrnaments';

interface ArtworkLightboxProps {
  work: CoatOfArmsWork | null;
  onClose: () => void;
  onSelectWork: (work: CoatOfArmsWork) => void;
  onRequestSimilar: (familyName: string) => void;
}

export function ArtworkLightbox({
  work,
  onClose,
  onSelectWork,
  onRequestSimilar,
}: ArtworkLightboxProps) {
  useEffect(() => {
    if (!work) return;

    const currentIndex = WORKS_COLLECTION.findIndex((item) => item.id === work.id);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const nextIndex = (currentIndex + 1) % WORKS_COLLECTION.length;
        onSelectWork(WORKS_COLLECTION[nextIndex]);
      } else if (e.key === 'ArrowLeft') {
        const prevIndex =
          (currentIndex - 1 + WORKS_COLLECTION.length) % WORKS_COLLECTION.length;
        onSelectWork(WORKS_COLLECTION[prevIndex]);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [work, onClose, onSelectWork]);

  if (!work) return null;

  const currentIndex = WORKS_COLLECTION.findIndex((item) => item.id === work.id);
  const handlePrev = () => {
    const prevIndex =
      (currentIndex - 1 + WORKS_COLLECTION.length) % WORKS_COLLECTION.length;
    onSelectWork(WORKS_COLLECTION[prevIndex]);
  };
  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % WORKS_COLLECTION.length;
    onSelectWork(WORKS_COLLECTION[nextIndex]);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
        className="fixed inset-0 z-50 bg-[#090503]/94 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={work.title}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-[1040px] max-h-[92vh] overflow-y-auto bg-[#140C07] border border-[#B58A3B]/45 shadow-[0_32px_100px_rgba(0,0,0,0.95)] p-5 sm:p-8"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar visualização"
            className="absolute top-4 right-4 z-10 w-10 h-10 inline-flex items-center justify-center border border-[#B58A3B]/40 bg-[#100A06]/90 text-[#E5D4B2] hover:text-[#D8B66A] hover:border-[#D8B66A] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* High-Resolution Framed Plate */}
            <div className="lg:col-span-6 relative flex items-center justify-center bg-[#0B0604] border border-[#B58A3B]/20 p-4">
              <img
                src={work.fullImage}
                alt={work.title}
                referrerPolicy="no-referrer"
                decoding="async"
                className="max-h-[68vh] w-auto object-contain shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
              />

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Obra anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center bg-[#100A06]/85 border border-[#B58A3B]/40 text-[#E5D4B2] hover:text-[#D8B66A] hover:border-[#D8B66A] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Próxima obra"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center bg-[#100A06]/85 border border-[#B58A3B]/40 text-[#E5D4B2] hover:text-[#D8B66A] hover:border-[#D8B66A] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Museum Accession Details */}
            <div className="lg:col-span-6 flex flex-col justify-between pr-2">
              <div>
                <p className="font-display text-xs tracking-[0.22em] uppercase text-[#B58A3B] mb-2">
                  Acervo Léo Garcia · Peça {currentIndex + 1} de{' '}
                  {WORKS_COLLECTION.length}
                </p>

                <h3 className="font-display text-2xl sm:text-3xl text-[#F2E8D4] mb-4">
                  {work.title}
                </h3>

                <div className="h-px w-20 bg-[#B58A3B]/60 mb-6" />

                <p className="text-sm sm:text-base text-[#E5D4B2]/85 leading-relaxed mb-8">
                  {work.description}
                </p>

                <dl className="space-y-4 border-t border-b border-[#B58A3B]/20 py-5 text-sm">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-display text-xs tracking-[0.14em] uppercase text-[#B58A3B]">
                      Sobrenome
                    </dt>
                    <dd className="text-[#F2E8D4]">{work.familyName}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-display text-xs tracking-[0.14em] uppercase text-[#B58A3B]">
                      Técnica
                    </dt>
                    <dd className="text-[#E5D4B2]">{work.technique}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-display text-xs tracking-[0.14em] uppercase text-[#B58A3B]">
                      Moldura
                    </dt>
                    <dd className="text-[#E5D4B2]">{work.frame}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-display text-xs tracking-[0.14em] uppercase text-[#B58A3B]">
                      Tradição
                    </dt>
                    <dd className="text-[#E5D4B2]">{work.origin}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    const fam = work.familyName;
                    onClose();
                    onRequestSimilar(fam);
                  }}
                  className="gold-shimmer-btn inline-flex items-center gap-3 px-6 py-3.5 bg-gradient-to-r from-[#B58A3B] via-[#D8B66A] to-[#B58A3B] text-[#100A06] font-display font-semibold text-xs sm:text-sm tracking-[0.08em] uppercase cursor-pointer"
                >
                  <WhatsAppGoldIcon className="w-4 h-4" />
                  <span>Solicitar brasão para minha família</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
