import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { CoatOfArmsWork, WORKS_COLLECTION } from '../data/works';
import { FleurDeLisDivider } from './HeraldicOrnaments';
import { SplitText } from './EditorialMotion';
import { warmMediaAsset } from './ViewportVideoPreview';

interface WorksGalleryProps {
  onSelectWork: (work: CoatOfArmsWork) => void;
}

const LEFT_CREST_BG_SRC = '/assets/optimized/crest-watermark.webp';

export function WorksGallery({ onSelectWork }: WorksGalleryProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return (
    <section
      id="trabalhos"
      className="relative py-24 lg:py-32 bg-[#140C07] border-t border-[#B58A3B]/20 atelier-texture overflow-hidden"
    >
      {/* Subtle far-left background heraldic crest watermark */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 0.085, x: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none select-none absolute left-0 top-1/2 -translate-y-1/2 -translate-x-[24%] sm:-translate-x-[16%] lg:-translate-x-[10%] w-[300px] sm:w-[430px] lg:w-[540px] z-0 will-change-transform"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, rgba(0,0,0,0.95) 18%, rgba(0,0,0,0.45) 62%, transparent 95%)',
          maskImage:
            'linear-gradient(to right, rgba(0,0,0,0.95) 18%, rgba(0,0,0,0.45) 62%, transparent 95%)',
        }}
      >
        <img
          src={LEFT_CREST_BG_SRC}
          alt=""
          width={560}
          height={582}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          className="w-full h-auto object-contain sepia-[0.2] brightness-[0.82] contrast-[1.08]"
        />
      </motion.div>

      {/* Discrete Museum Spotlights from Upper Corners Pointing Toward the Coats of Arms */}
      <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 z-[1] overflow-hidden">
        {/* Top-left spotlight beam */}
        <div
          className="absolute -top-6 -left-6 w-[78%] sm:w-[68%] h-[92%] origin-top-left opacity-90"
          style={{
            background:
              'conic-gradient(from 118deg at 0% 0%, transparent 0deg, rgba(216, 182, 106, 0.025) 7deg, rgba(246, 224, 155, 0.11) 17deg, rgba(216, 182, 106, 0.03) 27deg, transparent 36deg)',
            WebkitMaskImage:
              'radial-gradient(ellipse 92% 95% at 0% 0%, black 18%, rgba(0,0,0,0.45) 56%, transparent 88%)',
            maskImage:
              'radial-gradient(ellipse 92% 95% at 0% 0%, black 18%, rgba(0,0,0,0.45) 56%, transparent 88%)',
          }}
        />

        {/* Top-right spotlight beam */}
        <div
          className="absolute -top-6 -right-6 w-[78%] sm:w-[68%] h-[92%] origin-top-right opacity-90"
          style={{
            background:
              'conic-gradient(from 206deg at 100% 0%, transparent 0deg, rgba(216, 182, 106, 0.03) 9deg, rgba(246, 224, 155, 0.11) 19deg, rgba(216, 182, 106, 0.025) 29deg, transparent 36deg)',
            WebkitMaskImage:
              'radial-gradient(ellipse 92% 95% at 100% 0%, black 18%, rgba(0,0,0,0.45) 56%, transparent 88%)',
            maskImage:
              'radial-gradient(ellipse 92% 95% at 100% 0%, black 18%, rgba(0,0,0,0.45) 56%, transparent 88%)',
          }}
        />

        {/* Soft upper-corner fixture flares & converging warm glow (zero blur filter cost) */}
        <div
          className="absolute -top-12 -left-12 w-56 h-56 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(246,224,155,0.14) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute -top-12 -right-12 w-56 h-56 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(246,224,155,0.14) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute top-[60%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] sm:w-[640px] h-[360px] sm:h-[440px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(216,182,106,0.08) 0%, rgba(216,182,106,0.02) 45%, transparent 72%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Centered Editorial Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 lg:mb-16">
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
            className="font-display text-xs tracking-[0.26em] uppercase text-[#B58A3B] mb-3"
          >
            Nossos Trabalhos
          </motion.p>
          <SplitText
            as="h2"
            text="Brasões que contam histórias"
            highlightWords={['histórias']}
            delay={0.1}
            className="font-display text-[#F2E8D4] font-medium tracking-[0.03em] leading-[1.18]"
            style={{
              fontSize: 'clamp(2rem, 3.3vw, 3rem)',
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
            Deslize pelas obras do ateliê ou clique em qualquer brasão para
            observar os detalhes em alta definição.
          </motion.p>
        </div>

        {/* Skiper47 Coverflow Carousel adapted to the Dark Atelier Palette */}
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-[1060px] mx-auto"
        >
          <style>{`
            .atelier-coverflow {
              padding-top: 14px !important;
              padding-bottom: 58px !important;
            }
            .atelier-coverflow .swiper-wrapper {
              transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1) !important;
            }
            .atelier-coverflow .swiper-slide {
              transition-property: transform, opacity;
              transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1) !important;
            }
            .atelier-coverflow .swiper-slide:not(.swiper-slide-active) {
              opacity: 0.56;
            }
            .atelier-coverflow .swiper-slide-active {
              opacity: 1;
            }
            .atelier-coverflow .swiper-pagination-bullet {
              width: 8px;
              height: 8px;
              background: rgba(181, 138, 59, 0.35);
              opacity: 1;
              transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1), background-color 300ms ease;
            }
            .atelier-coverflow .swiper-pagination-bullet-active {
              background: #D8B66A;
              transform: scale(1.35);
            }
          `}</style>

          <Swiper
            key={isMobile ? 'coverflow-mobile' : 'coverflow-desktop'}
            speed={820}
            watchSlidesProgress={true}
            spaceBetween={isMobile ? 0 : 32}
            autoplay={{
              delay: 3800,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            loop={true}
            slidesPerView={isMobile ? 'auto' : 1.85}
            breakpoints={
              isMobile
                ? undefined
                : {
                    640: {
                      slidesPerView: 1.85,
                      spaceBetween: 32,
                    },
                    1024: {
                      slidesPerView: 2.43,
                      spaceBetween: 40,
                    },
                  }
            }
            coverflowEffect={
              isMobile
                ? {
                    rotate: 0,
                    slideShadows: false,
                    stretch: '24%',
                    depth: 150,
                    scale: 0.86,
                    modifier: 1,
                  }
                : {
                    rotate: 0,
                    slideShadows: false,
                    stretch: 0,
                    depth: 100,
                    modifier: 2.5,
                  }
            }
            pagination={{
              clickable: true,
            }}
            navigation={{
              nextEl: '.atelier-swiper-next',
              prevEl: '.atelier-swiper-prev',
            }}
            className="atelier-coverflow"
            modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
          >
            {WORKS_COLLECTION.map((work, idx) => (
              <SwiperSlide
                key={work.id}
                className={
                  isMobile
                    ? '!w-[235px] !h-[285px] flex items-center justify-center'
                    : '!h-[480px] lg:!h-[520px] flex items-center justify-center'
                }
              >
                <button
                  type="button"
                  onClick={() => onSelectWork(work)}
                  onMouseEnter={() => warmMediaAsset(work.fullImage)}
                  onTouchStart={() => warmMediaAsset(work.fullImage)}
                  aria-label={`Ampliar ${work.title}`}
                  className="group relative w-full h-full flex items-center justify-center bg-transparent border-0 p-1 sm:p-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B66A]"
                >
                  <img
                    src={work.image}
                    srcSet={`${work.mobileImage} 440w, ${work.image} 640w, ${work.fullImage} 980w`}
                    sizes="(max-width: 639px) 235px, (max-width: 1023px) 420px, 460px"
                    alt={work.title}
                    referrerPolicy="no-referrer"
                    loading={idx < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="max-h-full w-auto max-w-full object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.8)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                  />
                </button>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Gold Navigation Controls */}
          <motion.button
            type="button"
            aria-label="Obra anterior"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            className="atelier-swiper-prev hidden sm:inline-flex items-center justify-center absolute left-0 top-[44%] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#100A06]/85 backdrop-blur-sm border border-[#B58A3B]/55 text-[#D8B66A] hover:bg-[#D8B66A] hover:text-[#100A06] hover:border-[#D8B66A] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>

          <motion.button
            type="button"
            aria-label="Próxima obra"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            className="atelier-swiper-next hidden sm:inline-flex items-center justify-center absolute right-0 top-[44%] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#100A06]/85 backdrop-blur-sm border border-[#B58A3B]/55 text-[#D8B66A] hover:bg-[#D8B66A] hover:text-[#100A06] hover:border-[#D8B66A] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
