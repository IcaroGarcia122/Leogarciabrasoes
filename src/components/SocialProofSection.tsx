import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Play, Quote, X } from 'lucide-react';
import { FamilyTestimonial, SOCIAL_PROOF_ITEMS } from '../data/atelier';
import { FleurDeLisDivider } from './HeraldicOrnaments';
import {
  AnimatedHairlineArrow,
  ClipReveal,
  SplitText,
} from './EditorialMotion';
import { ViewportVideoPreview, warmMediaAsset } from './ViewportVideoPreview';

interface SocialProofSectionProps {
  onOpenConsultation: () => void;
}

export function SocialProofSection({
  onOpenConsultation,
}: SocialProofSectionProps) {
  const [activeVideo, setActiveVideo] = useState<FamilyTestimonial | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeVideo]);

  return (
    <section
      id="depoimentos"
      className="relative py-24 lg:py-32 bg-[#100A06] border-t border-[#B58A3B]/20 atelier-texture overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scaleX: 0.45 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <FleurDeLisDivider className="mb-6" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-xs tracking-[0.24em] uppercase text-[#B58A3B] mb-3"
          >
            Prova Social · Depoimentos Reais
          </motion.p>

          <SplitText
            as="h2"
            text="Famílias que eternizaram sua história"
            highlightWords={['eternizaram']}
            delay={0.1}
            className="font-display text-[#F2E8D4] font-medium tracking-[0.02em] leading-[1.18]"
            style={{
              fontSize: 'clamp(1.95rem, 3.2vw, 2.85rem)',
              textWrap: 'balance',
            }}
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 text-sm sm:text-base text-[#E5D4B2]/75 leading-relaxed"
          >
            Relatos reais de clientes que receberam seus brasões exclusivos e
            transformaram sua história familiar em patrimônio.
          </motion.p>
        </div>

        {/* 2-Column Centered Video Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-4xl mx-auto">
          {SOCIAL_PROOF_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.7,
                delay: idx * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col border border-[#B58A3B]/35 bg-[#150D08]/95 shadow-[0_24px_60px_rgba(0,0,0,0.75)] transition-colors duration-300 hover:border-[#D8B66A]/75"
            >
              <div className="p-3 pb-0">
                <button
                  type="button"
                  onClick={() => setActiveVideo(item)}
                  onMouseEnter={() => warmMediaAsset(item.videoLocalSrc)}
                  onTouchStart={() => warmMediaAsset(item.videoLocalSrc)}
                  aria-label={`Assistir depoimento com áudio: ${item.familyName}`}
                  className="w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B66A]"
                >
                  <ClipReveal
                    delay={idx * 0.08}
                    className="relative aspect-[9/14] bg-[#0B0604] border border-[#B58A3B]/25"
                  >
                    <ViewportVideoPreview
                      src={item.previewVideoSrc}
                      fallbackSrc={item.videoLocalSrc}
                      poster={item.posterSrc}
                      className="w-full h-full object-cover object-[center_18%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100A06]/85 via-[#100A06]/10 to-transparent"
                    />

                    {/* Centered Gold Play Trigger */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                      <span className="w-16 h-16 rounded-full bg-[#100A06]/78 backdrop-blur-md border border-[#D8B66A] text-[#D8B66A] group-hover:bg-[#D8B66A] group-hover:text-[#100A06] group-hover:scale-110 inline-flex items-center justify-center shadow-[0_12px_34px_rgba(0,0,0,0.75)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </span>
                      <span className="mt-3.5 px-4 py-1.5 rounded-full bg-[#100A06]/85 backdrop-blur-md border border-[#D8B66A]/55 font-display text-[11px] tracking-[0.16em] uppercase text-[#F2E8D4] group-hover:border-[#D8B66A] transition-colors">
                        Assistir com áudio
                      </span>
                    </div>
                  </ClipReveal>
                </button>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <Quote
                    className="w-5 h-5 text-[#B58A3B]/70 mb-3"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <p className="text-sm sm:text-[15px] text-[#E5D4B2]/88 leading-[1.72]">
                    {item.caption}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#B58A3B]/20">
                  <h3 className="font-display text-base text-[#F2E8D4]">
                    {item.familyName}
                  </h3>
                  <p className="text-xs text-[#D8B66A] mt-0.5">
                    {item.clientAttribution}
                  </p>
                  <p className="text-xs text-[#E5D4B2]/60 mt-1">
                    {item.deliveryLabel}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 text-center"
        >
          <button
            type="button"
            onClick={onOpenConsultation}
            className="group inline-flex items-center gap-3 text-sm font-display tracking-[0.12em] uppercase text-[#D8B66A] hover:text-[#F2E8D4] transition-colors cursor-pointer"
          >
            <span>Consultar disponibilidade para o sobrenome da sua família</span>
            <AnimatedHairlineArrow className="text-[#D8B66A]" />
          </button>
        </motion.div>
      </div>

      {/* Video Testimonial Lightbox Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => setActiveVideo(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Depoimento — ${activeVideo.familyName}`}
            className="fixed inset-0 z-50 bg-[#060302]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Fechar depoimento"
              className="fixed top-5 right-5 z-50 w-11 h-11 rounded-full border border-[#B58A3B]/60 bg-[#100A06]/90 text-[#E5D4B2] hover:text-[#100A06] hover:bg-[#D8B66A] hover:border-[#D8B66A] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-[86vh] max-h-[820px] aspect-[9/16] max-w-[92vw] p-[5px] shadow-[0_32px_100px_rgba(0,0,0,0.96)]"
              style={{
                background:
                  'linear-gradient(135deg, #D8B66A 0%, #6D4B1B 45%, #F2D68B 80%, #B58A3B 100%)',
              }}
            >
              <div className="w-full h-full bg-black overflow-hidden">
                <video
                  key={activeVideo.id}
                  autoPlay
                  controls
                  playsInline
                  preload="auto"
                  poster={activeVideo.posterSrc}
                  className="w-full h-full object-contain bg-black"
                >
                  <source src={activeVideo.videoLocalSrc} type="video/mp4" />
                  <source src={activeVideo.videoFallbackSrc} type="video/mp4" />
                </video>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
