import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { Play, X } from 'lucide-react';
import { FleurDeLisDivider } from './HeraldicOrnaments';
import {
  ClipReveal,
  CountUpMetric,
  RotatingAtelierSeal,
  SplitText,
} from './EditorialMotion';
import { ViewportVideoPreview, warmMediaAsset } from './ViewportVideoPreview';

const VIDEO_PREVIEW_SRC = '/assets/optimized/videos/atelier-leo-garcia-2-preview.mp4';
const VIDEO_LOCAL_SRC = '/assets/optimized/videos/atelier-leo-garcia-2-full.mp4';
const VIDEO_FALLBACK_SRC = 'https://i.imgur.com/28LJYIZ.mp4';
const VIDEO_POSTER_SRC = '/assets/optimized/atelier-leo-garcia-2-poster.webp';

function CornerBrassFiligree({
  position,
}: {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}) {
  const posClasses: Record<typeof position, string> = {
    'top-left': 'top-[4px] left-[4px]',
    'top-right': 'top-[4px] right-[4px] -scale-x-100',
    'bottom-left': 'bottom-[4px] left-[4px] -scale-y-100',
    'bottom-right': 'bottom-[4px] right-[4px] -scale-x-100 -scale-y-100',
  };

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none absolute w-6 h-6 z-30 ${posClasses[position]}`}
    >
      <path
        d="M2 28V5C2 3.34315 3.34315 2 5 2H28"
        stroke="url(#brassGrad)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M6 19C9.5 17 11 13.5 11 9.5C11 7 13 5.5 15.5 5.5"
        stroke="#FCE7A2"
        strokeWidth="1"
        strokeOpacity="0.85"
        strokeLinecap="round"
      />
      <circle cx="6.5" cy="6.5" r="1.4" fill="#FCE7A2" />
      <defs>
        <linearGradient id="brassGrad" x1="2" y1="2" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FCE7A2" />
          <stop offset="0.5" stopColor="#D8B66A" />
          <stop offset="1" stopColor="#8B6123" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function AboutArtist() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const frameParallaxY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  useEffect(() => {
    if (!isVideoOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsVideoOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isVideoOpen]);

  return (
    <section
      id="sobre"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#100A06] border-t border-[#B58A3B]/15 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, scaleX: 0.5 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <FleurDeLisDivider className="mb-14 lg:mb-16" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Editorial Essay Column */}
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-xs tracking-[0.24em] uppercase text-[#B58A3B] mb-4"
            >
              O Artista · Ofício & Identidade
            </motion.p>

            <SplitText
              as="h2"
              text="Léo Garcia"
              highlightWords={['Garcia']}
              delay={0.05}
              className="font-display text-[#F2E8D4] font-medium leading-[1.08] tracking-[0.02em] mb-3"
              style={{
                fontSize: 'clamp(2.35rem, 3.8vw, 3.4rem)',
                textWrap: 'balance',
              }}
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-lg sm:text-xl text-[#E5D4B2]/90 tracking-[0.015em] mb-6"
            >
              O legado da sua família, eternizado à mão
            </motion.p>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="h-px w-20 bg-gradient-to-r from-[#D8B66A] to-transparent mb-8 origin-left"
            />

            <div className="space-y-5 max-w-[54ch]">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="text-[17px] leading-[1.75] text-[#F2E8D4]/92"
              >
                Todo sobrenome carrega uma origem única. Léo Garcia conduz uma
                pesquisa heráldica precisa para localizar o primeiro brasão
                concedido originalmente à sua linhagem — resgatando símbolos,
                emblemas e história autêntica.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="text-[15.5px] leading-[1.78] text-[#E5D4B2]/80"
              >
                Da pesquisa documental à peça final, cada obra nasce em couro
                legítimo através da pirogravura pura: traços, luz e relevo
                esculpidos exclusivamente pelo calor, sem qualquer uso de tintas
                ou impressões.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
                className="pl-4 border-l-2 border-[#D8B66A]/65 text-sm sm:text-[15px] text-[#E5D4B2] tracking-[0.01em] py-0.5"
              >
                Mais de 25 anos transformando raízes familiares em peças únicas
                para atravessar gerações.
              </motion.p>
            </div>

            {/* Clean Attribution Strip */}
            <motion.dl
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 pt-8 border-t border-[#B58A3B]/20 grid grid-cols-2 gap-6"
            >
              <div>
                <dt className="font-display text-[11px] tracking-[0.18em] uppercase text-[#B58A3B]">
                  Trajetória
                </dt>
                <dd className="mt-1.5 text-lg font-display text-[#F2E8D4] tabular-nums">
                  <CountUpMetric target={25} prefix="+" suffix=" Anos" />
                </dd>
                <dd className="text-xs text-[#E5D4B2]/70 mt-0.5">
                  Em pesquisa e arte heráldica
                </dd>
              </div>
              <div>
                <dt className="font-display text-[11px] tracking-[0.18em] uppercase text-[#B58A3B]">
                  Execução
                </dt>
                <dd className="mt-1.5 text-lg font-display text-[#F2E8D4]">
                  Pirogravura Pura
                </dd>
                <dd className="text-xs text-[#E5D4B2]/70 mt-0.5">
                  Couro legítimo gravado à mão, sem tintas
                </dd>
              </div>
            </motion.dl>
          </div>

          {/* Larger Video inside a Crisp, Slim-Bordered Realistic 3D Metallic Gold Museum Frame */}
          <motion.div
            style={{ y: frameParallaxY }}
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-center will-change-transform"
          >
            <div className="relative w-full max-w-[440px] sm:max-w-[470px] mx-auto">
              {/* Rotating Circular Atelier Seal (.hero__spin style) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.65 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="hidden sm:block absolute -left-11 top-8 z-30"
              >
                <RotatingAtelierSeal />
              </motion.div>

              {/* Warm studio ambient halo behind frame (zero blur filter cost) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-10 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(181,138,59,0.22) 0%, rgba(181,138,59,0.05) 45%, transparent 72%)',
                }}
              />

              <motion.button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                onMouseEnter={() => warmMediaAsset(VIDEO_LOCAL_SRC)}
                onTouchStart={() => warmMediaAsset(VIDEO_LOCAL_SRC)}
                whileHover={{ scale: 1.016 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                aria-label="Entrar por dentro da moldura e assistir ao vídeo de Léo Garcia"
                className="group relative w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B66A] will-change-transform"
              >
                {/* Realistic Slim Sculpted Gold-Leaf & Walnut Beveled Frame */}
                <div
                  className="relative p-[7px] sm:p-[9px] rounded-[2px] shadow-[0_38px_100px_rgba(0,0,0,0.94),0_2px_10px_rgba(0,0,0,0.9)]"
                  style={{
                    background:
                      'linear-gradient(135deg, #F6E09B 0%, #C49342 16%, #5B3B16 36%, #E5C16C 52%, #795220 72%, #FCE7A2 88%, #6B471B 100%)',
                  }}
                >
                  {/* Dark Recessed Groove */}
                  <div className="relative p-[3px] bg-[#1B1007] shadow-[inset_0_1px_4px_rgba(0,0,0,0.95)]">
                    {/* Inner Polished Gold Fillet Lip */}
                    <div
                      className="relative p-[4px]"
                      style={{
                        background:
                          'linear-gradient(145deg, #FCE7A2 0%, #B58A3B 45%, #5A3B16 80%, #D8B66A 100%)',
                      }}
                    >
                      {/* Crisp Vector Corner Brass Filigree */}
                      <CornerBrassFiligree position="top-left" />
                      <CornerBrassFiligree position="top-right" />
                      <CornerBrassFiligree position="bottom-left" />
                      <CornerBrassFiligree position="bottom-right" />

                      {/* Fluid Specular Light Sheen Across the Gold Bevel */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-20 overflow-hidden mix-blend-soft-light"
                      >
                        <motion.div
                          animate={{ x: ['-130%', '150%'] }}
                          transition={{
                            repeat: Infinity,
                            repeatDelay: 2.8,
                            duration: 3.4,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="w-[55%] h-full -skew-x-12 will-change-transform"
                          style={{
                            background:
                              'linear-gradient(90deg, transparent 0%, rgba(255,248,225,0.4) 50%, transparent 100%)',
                          }}
                        />
                      </div>

                      {/* Large Video Aperture with Clip-Path Curtain Unveil */}
                      <ClipReveal className="relative aspect-[480/854] max-h-[680px] w-full bg-[#090503] shadow-[inset_0_0_24px_rgba(0,0,0,0.95)]">
                        <ViewportVideoPreview
                          src={VIDEO_PREVIEW_SRC}
                          fallbackSrc={VIDEO_LOCAL_SRC}
                          poster={VIDEO_POSTER_SRC}
                          className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
                        />

                        {/* Realistic inner glass/rabbet shadow & lower vignette */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_32px_rgba(0,0,0,0.82)] bg-gradient-to-t from-[#100A06]/80 via-transparent to-[#100A06]/20"
                        />

                        {/* Centered Luminous Play Portal Trigger */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                          <div className="relative flex items-center justify-center">
                            <motion.span
                              aria-hidden="true"
                              animate={{ scale: [1, 1.32, 1], opacity: [0.55, 0, 0.55] }}
                              transition={{
                                repeat: Infinity,
                                duration: 2.8,
                                ease: 'easeInOut',
                              }}
                              className="absolute w-24 h-24 rounded-full border border-[#D8B66A]/75"
                            />
                            <span className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-[#100A06]/75 backdrop-blur-md border border-[#D8B66A] text-[#D8B66A] group-hover:bg-[#D8B66A] group-hover:text-[#100A06] group-hover:scale-110 inline-flex items-center justify-center shadow-[0_14px_40px_rgba(0,0,0,0.75)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                              <Play className="w-7 h-7 fill-current ml-1" />
                            </span>
                          </div>

                          <span className="mt-5 px-5 py-2 rounded-full bg-[#100A06]/85 backdrop-blur-md border border-[#D8B66A]/55 font-display text-xs tracking-[0.18em] uppercase text-[#F2E8D4] group-hover:border-[#D8B66A] transition-colors">
                            Assistir com áudio
                          </span>
                        </div>
                      </ClipReveal>
                    </div>
                  </div>
                </div>
              </motion.button>

              <p className="mt-5 text-center text-xs sm:text-sm text-[#E5D4B2]/75 tracking-[0.01em]">
                Toque na moldura para entrar e conhecer o processo de Léo Garcia
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Fluid Enter-Through-The-Frame Portal Cinema Modal */}
      <AnimatePresence mode="wait">
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setIsVideoOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Apresentação em vídeo de Léo Garcia"
            className="fixed inset-0 z-50 bg-[#060302]/96 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 overflow-hidden"
          >
            {/* Slim Realistic Gold Frame Portal: zooms fluidly past the screen edges as you enter inside */}
            <motion.div
              aria-hidden="true"
              initial={{ scale: 0.78, opacity: 1 }}
              animate={{ scale: 3.1, opacity: 0 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute w-[440px] max-w-[90vw] aspect-[464/780] p-[9px] z-40 will-change-transform"
              style={{
                background:
                  'linear-gradient(135deg, #F6E09B 0%, #C49342 25%, #5B3B16 50%, #E5C16C 75%, #FCE7A2 100%)',
                boxShadow: '0 0 90px rgba(216,182,106,0.45)',
              }}
            >
              <div className="w-full h-full bg-[#060302]/60 border border-[#D8B66A]/60" />
            </motion.div>

            {/* Close Button */}
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.3, delay: 0.15 }}
              onClick={() => setIsVideoOpen(false)}
              aria-label="Fechar vídeo"
              className="fixed top-5 right-5 z-50 w-11 h-11 rounded-full border border-[#B58A3B]/60 bg-[#100A06]/90 text-[#E5D4B2] hover:text-[#100A06] hover:bg-[#D8B66A] hover:border-[#D8B66A] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </motion.button>

            {/* Full-Scale Vertical Video Stage Emerging Smoothly From Inside the Frame */}
            <motion.div
              initial={{ scale: 0.68, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.78, opacity: 0 }}
              transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-[88vh] max-h-[860px] aspect-[480/854] max-w-[92vw] p-[6px] shadow-[0_36px_120px_rgba(0,0,0,0.98)] will-change-transform"
              style={{
                background:
                  'linear-gradient(135deg, #D8B66A 0%, #6D4B1B 45%, #F2D68B 80%, #B58A3B 100%)',
              }}
            >
              <div className="relative overflow-hidden w-full h-full bg-black">
                <video
                  ref={modalVideoRef}
                  autoPlay
                  controls
                  playsInline
                  preload="auto"
                  poster={VIDEO_POSTER_SRC}
                  className="w-full h-full object-contain bg-black"
                >
                  <source src={VIDEO_LOCAL_SRC} type="video/mp4" />
                  <source src={VIDEO_FALLBACK_SRC} type="video/mp4" />
                </video>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
