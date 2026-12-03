import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { CrownedLionEmblem, WhatsAppGoldIcon } from './HeraldicOrnaments';

interface HeaderProps {
  onOpenConsultation: () => void;
}

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Trabalhos', href: '#trabalhos' },
  { label: 'Sobre o Artista', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
];

export function Header({ onOpenConsultation }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (!mobileMenuOpen) {
        setHidden(y > lastY && y > 460);
      } else {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: hidden ? '-100%' : '0%', opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 will-change-transform ${
        scrolled
          ? 'bg-[#100A06]/95 backdrop-blur-md border-b border-[#B58A3B]/25 shadow-[0_12px_32px_rgba(0,0,0,0.6)]'
          : 'bg-gradient-to-b from-[#100A06]/90 via-[#100A06]/60 to-transparent border-b border-[#B58A3B]/10'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Crowned Lion + Single-line Brand Wordmark */}
        <a
          href="#inicio"
          className="flex items-center gap-3 shrink-0 group focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D8B66A] rounded-sm"
        >
          <CrownedLionEmblem className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <span className="font-display text-base sm:text-lg tracking-[0.06em] text-[#D8B66A] group-hover:text-[#F2E8D4] transition-colors whitespace-nowrap shrink-0">
            Léo Garcia Brasões
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm tracking-[0.04em] text-[#E5D4B2]/85 hover:text-[#F2E8D4] transition-colors duration-200 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-[#D8B66A] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Outlined Gold Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenConsultation}
            className="hidden sm:inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-[#B58A3B]/80 text-[#D8B66A] hover:bg-[#B58A3B]/15 hover:border-[#D8B66A] hover:text-[#F2E8D4] text-sm tracking-[0.03em] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B66A]"
          >
            <WhatsAppGoldIcon className="w-4 h-4 shrink-0" />
            <span>Fale Conosco</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#E5D4B2] hover:text-[#D8B66A] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#100A06]/98 border-t border-[#B58A3B]/25 px-6 py-6"
          >
            <nav className="flex flex-col gap-4" aria-label="Menu móvel">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, delay: idx * 0.04 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 text-base font-display tracking-[0.06em] text-[#E5D4B2] hover:text-[#D8B66A] border-b border-[#B58A3B]/10 transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="mt-2 inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full border border-[#B58A3B] text-[#D8B66A] hover:bg-[#B58A3B]/15 text-sm tracking-[0.04em] cursor-pointer"
              >
                <WhatsAppGoldIcon className="w-4 h-4" />
                <span>Fale Conosco</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
