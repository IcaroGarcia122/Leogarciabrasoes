import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { DiamondDivider } from './HeraldicOrnaments';
import {
  AnimatedHairlineArrow,
  CountUpMetric,
  SplitText,
} from './EditorialMotion';

interface HeroProps {
  onOpenConsultation: () => void;
}

const HERO_BG_DESKTOP = '/assets/optimized/hero-amber.webp';
const HERO_BG_MOBILE = '/assets/optimized/hero-amber-mobile.webp';

export function Hero({ onOpenConsultation }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.01, 1.06]);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative min-h-[820px] lg:min-h-[900px] flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden bg-[#100A06]"
    >
      {/* Full-bleed photographic background positioned to center Léo Garcia in the Hero */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 will-change-transform lg:-translate-x-[12%]"
      >
        <motion.img
          src={HERO_BG_DESKTOP}
          srcSet={`${HERO_BG_MOBILE} 960w, ${HERO_BG_DESKTOP} 1672w`}
          sizes="100vw"
          width={1672}
          height={941}
          fetchPriority="high"
          decoding="async"
          alt=""
          referrerPolicy="no-referrer"
          animate={{ scale: [1, 1.035, 1] }}
          transition={{ repeat: Infinity, duration: 20, ease: 'easeInOut' }}
          className="w-full h-full object-cover object-[78%_18%] lg:object-[76%_20%] will-change-transform"
        />
      </motion.div>

      {/* Breathing warm amber rim glow behind Hero headline */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.3, 0.55, 0.3], scale: [0.95, 1.05, 0.95] }}
        transition={{ repeat: Infinity, duration: 6.5, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-[20%] left-[6%] w-[440px] h-[440px] rounded-full bg-[#B58A3B]/14 blur-[120px] z-[1] will-change-transform"
      />

      {/* Seamless right-edge curtain blend on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[20%] z-[1]"
        style={{
          background:
            'linear-gradient(to left, #100A06 64%, rgba(16, 10, 6, 0.72) 84%, transparent 100%)',
        }}
      />

      {/* Measured left dark scrim for crisp text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(to right, #100A06 5%, rgba(16, 10, 6, 0.84) 22%, rgba(16, 10, 6, 0.46) 42%, transparent 65%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#100A06] via-transparent to-[#100A06]/65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[#100A06]/25 lg:bg-transparent"
      />

      <div className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 relative z-10">
        <div className="max-w-[580px] flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, scaleX: 0.35 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[260px] mb-7 origin-left"
          >
            <DiamondDivider className="w-full" />
          </motion.div>

          <SplitText
            as="h1"
            immediate
            text="Brasões de Família"
            highlightWords={['Família']}
            delay={0.08}
            className="font-display text-[#F2E8D4] font-medium tracking-[-0.01em] leading-[1.06] mb-6 drop-shadow-[0_6px_24px_rgba(0,0,0,0.85)]"
            style={{
              fontSize: 'clamp(3rem, 5.4vw, 4.75rem)',
              textWrap: 'balance',
            }}
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg sm:text-xl text-[#E5D4B2]/95 leading-[1.65] max-w-[44ch] mb-10 drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]"
          >
            Resgatamos histórias, origens e tradições familiares através de
            brasões exclusivos, feitos artesanalmente em couro.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <motion.button
              type="button"
              onClick={onOpenConsultation}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              className="group gold-shimmer-btn inline-flex items-center gap-3 pl-7 pr-4 py-3 rounded-full bg-gradient-to-r from-[#D8B66A] via-[#E5D4B2] to-[#B58A3B] text-[#100A06] font-semibold text-sm sm:text-base tracking-[0.01em] shadow-[0_14px_36px_rgba(216,182,106,0.3)] hover:shadow-[0_18px_42px_rgba(216,182,106,0.45)] cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2E8D4]"
            >
              <span>Solicitar meu brasão</span>
              <span className="w-8 h-8 rounded-full bg-[#100A06]/12 group-hover:bg-[#100A06]/20 inline-flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowDownRight className="w-4 h-4 -rotate-45 text-[#100A06]" />
              </span>
            </motion.button>

            <motion.a
              href="#trabalhos"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-[#D8B66A]/50 bg-[#100A06]/55 backdrop-blur-md text-[#F2E8D4] hover:border-[#D8B66A] hover:bg-[#21130B]/85 text-sm sm:text-base font-medium tracking-[0.01em] transition-colors duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B66A]"
            >
              <span>Conhecer os trabalhos</span>
              <AnimatedHairlineArrow className="text-[#D8B66A]" />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 pt-6 border-t border-[#B58A3B]/25 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs tracking-[0.06em] text-[#E5D4B2]/80"
          >
            <span>
              Mais de <strong className="text-[#D8B66A] font-medium"><CountUpMetric target={25} /> anos</strong> de ofício
            </span>
            <span aria-hidden="true" className="text-[#B58A3B]">·</span>
            <span>Técnica sem tintas</span>
            <span aria-hidden="true" className="text-[#B58A3B]">·</span>
            <span>Obras únicas emolduradas</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
