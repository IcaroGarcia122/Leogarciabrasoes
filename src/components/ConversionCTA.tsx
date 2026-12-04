import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { buildWhatsAppUrl } from '../data/works';
import {
  BaroqueCornerOrnament,
  CrownedLionEmblem,
  WhatsAppGoldIcon,
} from './HeraldicOrnaments';
import { SplitText } from './EditorialMotion';

interface ConversionCTAProps {
  onOpenConsultation: () => void;
}

export function ConversionCTA({ onOpenConsultation }: ConversionCTAProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [pointer, setPointer] = useState({ x: 50, y: 50, active: false });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.09]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y, active: true });
  };

  return (
    <section
      id="contato"
      ref={sectionRef}
      className="relative py-16 sm:py-24 lg:py-32 bg-[#0D0704] overflow-hidden"
    >
      {/* Brighter warm amber studio background (without the artist) with subtle parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="/assets/optimized/cta-atelier-fundo.webp"
          alt=""
          width={1040}
          height={941}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center opacity-80 brightness-[0.95] contrast-[1.05]"
        />
      </motion.div>

      {/* Subtle atmospheric scrims preserving clarity of the coats of arms and text contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[#0B0604]/32"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#170E09]/85 via-transparent to-[#090503]/90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_65%_60%_at_50%_50%,transparent_25%,rgba(8,4,2,0.72)_100%)]"
      />

      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setPointer((p) => ({ ...p, active: false }))}
          className="relative px-5 py-12 sm:px-14 sm:py-20 lg:py-24 border border-[#B58A3B]/55 bg-gradient-to-b from-[#170E09] via-[#100A06] to-[#140C07] shadow-[0_32px_90px_rgba(0,0,0,0.88)] text-center overflow-hidden"
        >
          {/* Interactive Cursor Ambient Spotlight (micheleanadao-inspired) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              opacity: pointer.active ? 1 : 0,
              background: `radial-gradient(420px circle at ${pointer.x}% ${pointer.y}%, rgba(216, 182, 106, 0.12), transparent 65%)`,
            }}
          />

          {/* Inner hairline gold border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 sm:inset-2.5 border border-[#B58A3B]/25"
          />

          {/* Baroque Filigree Corner Ornaments */}
          <BaroqueCornerOrnament position="top-left" />
          <BaroqueCornerOrnament position="top-right" />
          <BaroqueCornerOrnament position="bottom-left" />
          <BaroqueCornerOrnament position="bottom-right" />

          <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.86 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative mb-7"
            >
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [0.35, 0.75, 0.35], scale: [0.92, 1.08, 0.92] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                className="pointer-events-none absolute -inset-3 rounded-full bg-[#B58A3B]/20 blur-xl"
              />
              <CrownedLionEmblem className="relative w-16 h-16" />
            </motion.div>

            <SplitText
              as="h2"
              text="Sua história merece ser eternizada."
              highlightWords={['eternizada.']}
              delay={0.14}
              className="font-display text-[#F2E8D4] font-medium tracking-[0.02em] leading-[1.18] mb-4 sm:mb-5"
              style={{
                fontSize: 'clamp(1.75rem, 3.6vw, 3.15rem)',
                textWrap: 'balance',
              }}
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-lg text-[#E5D4B2]/90 leading-[1.7] max-w-[48ch] mb-8 sm:mb-10"
            >
              Transforme o legado da sua família em uma obra de arte exclusiva,
              feita para atravessar gerações.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center gap-4 w-full sm:w-auto"
            >
              <div className="relative w-full sm:w-auto max-w-full">
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.04, 1], opacity: [0.45, 0, 0.45] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -inset-1 sm:-inset-1.5 rounded-full border border-[#D8B66A]/60"
                />
                <motion.a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="relative gold-shimmer-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 sm:gap-3.5 px-5 sm:px-8 py-3.5 sm:py-4 rounded-full border border-[#D8B66A] bg-[#21130B] hover:bg-[#B58A3B] text-[#D8B66A] hover:text-[#100A06] font-display font-medium text-[13px] sm:text-base tracking-[0.04em] sm:tracking-[0.06em] shadow-[0_14px_40px_rgba(181,138,59,0.28)] whitespace-normal sm:whitespace-nowrap text-center leading-snug focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2E8D4]"
                >
                  <WhatsAppGoldIcon className="w-5 h-5 shrink-0" />
                  <span>Solicitar meu brasão pelo WhatsApp</span>
                </motion.a>
              </div>

              <button
                type="button"
                onClick={onOpenConsultation}
                className="px-2 text-xs sm:text-sm text-[#E5D4B2]/80 hover:text-[#D8B66A] underline underline-offset-4 decoration-[#B58A3B]/55 transition-colors cursor-pointer py-1 text-center leading-relaxed"
              >
                Ou informar o sobrenome da sua família antes de iniciar
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
