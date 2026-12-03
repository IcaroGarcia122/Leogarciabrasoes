import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useTransform,
} from 'motion/react';
import { CrownedLionEmblem, WhatsAppGoldIcon } from './HeraldicOrnaments';
import { buildWhatsAppUrl } from '../data/works';

interface SplitTextProps {
  text: string;
  highlightWords?: string[];
  className?: string;
  style?: React.CSSProperties;
  as?: 'h1' | 'h2' | 'h3';
  delay?: number;
  immediate?: boolean;
}

/**
 * Word-by-word masked curtain reveal inspired by micheleanadao.com.br (.split).
 * Each word rises cleanly from below an overflow-hidden mask, with optional
 * animated gold underline sweeps on highlighted words.
 */
export function SplitText({
  text,
  highlightWords = [],
  className = '',
  style,
  as: Tag = 'h2',
  delay = 0,
  immediate = false,
}: SplitTextProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const inView = useInView(headingRef, { once: true, amount: 0.08 });
  const shouldShow = immediate || inView;

  const words = text.split(' ');
  const normalizedHighlights = highlightWords.map((w) =>
    w.toLowerCase().replace(/[.,;:!?]/g, '')
  );

  return (
    <Tag ref={headingRef} className={className} style={style}>
      {words.map((word, index) => {
        const cleanWord = word.toLowerCase().replace(/[.,;:!?]/g, '');
        const isHighlighted = normalizedHighlights.includes(cleanWord);
        const wordDelay = delay + index * 0.055;

        return (
          <React.Fragment key={`${word}-${index}`}>
            <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
              <motion.span
                initial={{ y: '112%', opacity: 0.25 }}
                animate={
                  shouldShow
                    ? { y: '0%', opacity: 1 }
                    : { y: '112%', opacity: 0.25 }
                }
                transition={{
                  duration: 0.85,
                  delay: shouldShow ? wordDelay : 0,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative inline-block will-change-transform"
              >
                <span className={isHighlighted ? 'text-[#D8B66A]' : undefined}>
                  {word}
                </span>
                {isHighlighted && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={shouldShow ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{
                      duration: 0.75,
                      delay: shouldShow ? wordDelay + 0.32 : 0,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="absolute left-0 right-0 bottom-[0.04em] h-[2px] origin-left bg-gradient-to-r from-[#D8B66A] via-[#F2E8D4] to-[#B58A3B] will-change-transform"
                  />
                )}
              </motion.span>
            </span>
            {index < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}

interface ClipRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Editorial clip-path curtain unveil (.img-reveal) with subtle inner scale settle.
 */
export function ClipReveal({
  children,
  className = '',
  delay = 0.08,
}: ClipRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapperRef, { once: true, amount: 0.08 });

  return (
    <motion.div
      ref={wrapperRef}
      initial={{
        clipPath: 'inset(10% 7% 10% 7%)',
        opacity: 0.4,
      }}
      animate={
        inView
          ? {
              clipPath: 'inset(0% 0% 0% 0%)',
              opacity: 1,
            }
          : {
              clipPath: 'inset(10% 7% 10% 7%)',
              opacity: 0.4,
            }
      }
      transition={{
        duration: 1.05,
        delay: inView ? delay : 0,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ scale: 1.12 }}
        animate={inView ? { scale: 1 } : { scale: 1.12 }}
        transition={{
          duration: 1.45,
          delay: inView ? delay : 0,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

interface CountUpMetricProps {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

/**
 * Smooth viewport-triggered counter matching micheleanadao.com.br stats reveal.
 */
export function CountUpMetric({
  target,
  prefix = '',
  suffix = '',
  duration = 1400,
}: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value.toLocaleString('pt-BR')}
      {suffix}
    </span>
  );
}

/**
 * Circular rotating SVG crest seal inspired by .spin / .hero__spin.
 */
export function RotatingAtelierSeal({
  className = '',
  label = 'LÉO GARCIA BRASÕES · PIROGRAVURA EM COURO · ',
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={`atelier-spin-badge relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#100A06]/90 backdrop-blur-md border border-[#B58A3B]/45 flex items-center justify-center shadow-[0_20px_48px_rgba(0,0,0,0.75)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 200 200"
        className="atelier-spin-svg absolute inset-0 w-full h-full p-1.5 text-[#D8B66A]"
      >
        <defs>
          <path
            id="atelier-seal-circle"
            d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="14.5"
          fontWeight="600"
          letterSpacing="0.08em"
          className="font-display uppercase"
        >
          <textPath href="#atelier-seal-circle" textLength="455" lengthAdjust="spacing">
            {label}
          </textPath>
        </text>
      </svg>

      <div className="relative z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#170E09] border border-[#B58A3B]/35 flex items-center justify-center transition-transform duration-500 group-hover:-rotate-6">
        <CrownedLionEmblem className="w-7 h-7 sm:w-8 sm:h-8" />
      </div>
    </div>
  );
}

const RIBBON_TOPICS = [
  'Pesquisa Heráldica',
  'Pirogravura Pura',
  'Couro Legítimo',
  'Sem Uso de Tintas',
  'Brasões de Família',
  'Obras Assinadas',
  'Mais de 25 Anos de Ofício',
  'Legado Através de Gerações',
];

/**
 * Editorial marquee ribbon separating Hero and About sections (.ribbon).
 */
export function AtelierMarqueeRibbon() {
  return (
    <div
      aria-hidden="true"
      className="atelier-marquee relative py-4 sm:py-5 bg-[#170E09] border-t border-b border-[#B58A3B]/25 overflow-hidden select-none"
    >
      <div className="atelier-marquee-track items-center gap-8 sm:gap-12">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-8 sm:gap-12 shrink-0 pr-8 sm:pr-12">
            {RIBBON_TOPICS.map((topic) => (
              <React.Fragment key={`${dup}-${topic}`}>
                <span className="font-display text-xs sm:text-[13px] tracking-[0.22em] uppercase text-[#E5D4B2]/85 whitespace-nowrap">
                  {topic}
                </span>
                <span className="w-1.5 h-1.5 rotate-45 bg-[#D8B66A]/75 shrink-0" />
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Architectural extending hairline arrow on hover (.arrow).
 */
export function AnimatedHairlineArrow({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-block w-6 group-hover:w-10 h-[1.5px] bg-current transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] align-middle ${className}`}
    >
      <span className="absolute right-0 top-1/2 -translate-y-1/2 rotate-45 w-[6px] h-[6px] border-t-[1.5px] border-r-[1.5px] border-current" />
    </span>
  );
}

/**
 * Monumental staggered letter-by-letter masked reveal at the bottom of the footer (.footer__word).
 */
export function MonumentalFooterWord({ text = 'LÉO GARCIA' }: { text?: string }) {
  const letters = Array.from(text);

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden pt-10 pb-2 select-none max-w-[1280px] mx-auto px-5 sm:px-8"
    >
      <p className="font-display font-semibold uppercase tracking-[-0.03em] leading-[0.88] text-[clamp(3.2rem,14.5vw,12.5rem)] text-[#D8B66A]/14 whitespace-nowrap flex justify-between">
        {letters.map((char, idx) => (
          <motion.span
            key={`${char}-${idx}`}
            initial={{ y: '108%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{
              duration: 1.0,
              delay: idx * 0.045,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:-rotate-3 hover:text-[#D8B66A]/45 will-change-transform"
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </p>
    </div>
  );
}


interface ScrollLitTextProps {
  text: string;
  className?: string;
}

/**
 * Scroll-scrubbed word-by-word illumination inspired by [data-fill] / .fw
 * on micheleanadao.com.br: words brighten progressively as you scroll past.
 */
export function ScrollLitText({ text, className = '' }: ScrollLitTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const words = text.split(' ');
  const [litCount, setLitCount] = useState(words.length);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setLitCount(words.length);
      return;
    }

    let rafId = 0;
    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh * 0.86 - rect.top) / (rect.height + vh * 0.34);
      const clamped = Math.min(1, Math.max(0, raw));
      setLitCount(Math.round(clamped * words.length));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [words.length]);

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span
            className={`inline-block transition-opacity duration-300 ease-out ${
              idx < litCount ? 'opacity-100 text-[#F2E8D4]' : 'opacity-25 text-[#E5D4B2]'
            }`}
          >
            {word}
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </p>
  );
}

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Scroll-linked inner image parallax matching [data-parallax-img] on micheleanadao.com.br.
 */
export function ParallaxImage({ src, alt, className = '' }: ParallaxImageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <div ref={wrapperRef} className="relative w-full h-full overflow-hidden">
      <motion.img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        style={{ y, scale: 1.14 }}
        className={`w-full h-full object-cover will-change-transform ${className}`}
      />
    </div>
  );
}

/**
 * Smooth inertial mouse-wheel scroll matching micheleanadao.com.br.
 * Keyboard, scrollbar drag, touch, and anchor jumps stay native.
 */
export function useSmoothWheelScroll(disabled = false) {
  useEffect(() => {
    if (disabled || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !finePointer) return;

    let target = window.scrollY;
    let current = window.scrollY;
    let raf = 0;
    let lastTime = 0;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const step = (now: number) => {
      const dt = Math.min(now - (lastTime || now), 50) || 16.7;
      lastTime = now;
      current += (target - current) * (1 - Math.pow(1 - 0.085, dt / 16.7));

      if (Math.abs(target - current) < 0.45) {
        current = target;
        raf = 0;
        lastTime = 0;
      } else {
        raf = requestAnimationFrame(step);
      }

      window.scrollTo({ top: current, behavior: 'instant' as ScrollBehavior });
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || document.body.style.overflow === 'hidden') return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if ((e.target as HTMLElement | null)?.closest('.swiper')) return;

      e.preventDefault();
      const delta =
        e.deltaMode === 1
          ? e.deltaY * 40
          : e.deltaMode === 2
          ? e.deltaY * window.innerHeight
          : e.deltaY;

      if (!raf) {
        current = window.scrollY;
        target = window.scrollY;
      }
      target = Math.min(maxScroll(), Math.max(0, target + delta));
      if (!raf) raf = requestAnimationFrame(step);
    };

    const onScrollSync = () => {
      if (!raf) {
        current = window.scrollY;
        target = window.scrollY;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScrollSync, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScrollSync);
    };
  }, [disabled]);
}

/**
 * Floating WhatsApp quick-action trigger that reveals smoothly after scrolling past the Hero (.wa-float).
 */
export function FloatingWhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 620);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com o ateliê pelo WhatsApp"
      className={`fixed right-5 bottom-5 z-40 inline-flex items-center justify-center w-14 h-14 rounded-full border border-[#D8B66A]/75 bg-[#170E09]/95 backdrop-blur-md text-[#D8B66A] shadow-[0_14px_34px_rgba(0,0,0,0.8)] hover:bg-[#D8B66A] hover:text-[#100A06] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2E8D4] ${
        visible
          ? 'translate-y-0 opacity-100 scale-100'
          : 'translate-y-24 opacity-0 scale-90 pointer-events-none'
      }`}
    >
      <WhatsAppGoldIcon className="w-6 h-6" />
    </a>
  );
}
