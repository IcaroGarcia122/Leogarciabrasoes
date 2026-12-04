import React from 'react';
import { motion } from 'motion/react';
import { Globe, Instagram, Mail, MapPin } from 'lucide-react';
import { ATELIER_INFO } from '../data/atelier';
import { buildWhatsAppUrl, INSTAGRAM_URL } from '../data/works';
import { CrownedLionEmblem, WhatsAppGoldIcon } from './HeraldicOrnaments';
import { MonumentalFooterWord } from './EditorialMotion';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#090503] border-t border-[#B58A3B]/20 py-14 lg:py-16 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#B58A3B]/15">
          {/* Brand & Official Atelier Info */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-5 flex flex-col items-start"
          >
            <a href="#inicio" className="inline-flex items-center gap-3 group">
              <CrownedLionEmblem className="w-11 h-11 shrink-0 transition-transform duration-300 group-hover:scale-105" />
              <span className="font-display text-lg tracking-[0.06em] text-[#D8B66A] group-hover:text-[#F2E8D4] transition-colors">
                {ATELIER_INFO.brandName}
              </span>
            </a>
            <p className="mt-4 text-sm text-[#E5D4B2]/75 leading-relaxed max-w-[40ch]">
              Pesquisa heráldica de sobrenomes e execução artesanal de brasões
              familiares em couro por pirogravura sem tintas. Mais de 25 anos
              preservando histórias de linhagem.
            </p>
            <div className="mt-5 space-y-2 text-xs text-[#E5D4B2]/70">
              <p className="inline-flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#B58A3B] shrink-0" strokeWidth={1.6} />
                <span>{ATELIER_INFO.location}</span>
              </p>
              <p className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#B58A3B] shrink-0" strokeWidth={1.6} />
                <span>{ATELIER_INFO.serviceCoverage}</span>
              </p>
              {ATELIER_INFO.cnpj && (
                <p className="text-[#E5D4B2]/55 tabular-nums pt-0.5">
                  CNPJ: {ATELIER_INFO.cnpj}
                </p>
              )}
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-3"
          >
            <h4 className="font-display text-xs tracking-[0.2em] uppercase text-[#B58A3B] mb-4">
              Navegação
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#inicio"
                  className="text-[#E5D4B2]/80 hover:text-[#D8B66A] transition-colors"
                >
                  Início
                </a>
              </li>
              <li>
                <a
                  href="#trabalhos"
                  className="text-[#E5D4B2]/80 hover:text-[#D8B66A] transition-colors"
                >
                  Trabalhos
                </a>
              </li>
              <li>
                <a
                  href="#sobre"
                  className="text-[#E5D4B2]/80 hover:text-[#D8B66A] transition-colors"
                >
                  Sobre o Artista
                </a>
              </li>
              <li>
                <a
                  href="#depoimentos"
                  className="text-[#E5D4B2]/80 hover:text-[#D8B66A] transition-colors"
                >
                  Legados Entregues
                </a>
              </li>
              <li>
                <a
                  href="#duvidas"
                  className="text-[#E5D4B2]/80 hover:text-[#D8B66A] transition-colors"
                >
                  Dúvidas Frequentes
                </a>
              </li>
              <li>
                <a
                  href="#contato"
                  className="text-[#E5D4B2]/80 hover:text-[#D8B66A] transition-colors"
                >
                  Contato
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-4"
          >
            <h4 className="font-display text-xs tracking-[0.2em] uppercase text-[#B58A3B] mb-4">
              Atendimento & Redes
            </h4>
            <div className="flex flex-col gap-3.5 text-sm">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-[#E5D4B2]/85 hover:text-[#D8B66A] transition-colors w-fit"
              >
                <Instagram className="w-4 h-4 text-[#B58A3B]" strokeWidth={1.6} />
                <span>Instagram · {ATELIER_INFO.instagramHandle}</span>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-[#E5D4B2]/85 hover:text-[#D8B66A] transition-colors w-fit"
              >
                <WhatsAppGoldIcon className="w-4 h-4 text-[#B58A3B]" />
                <span>WhatsApp · {ATELIER_INFO.whatsappDisplay}</span>
              </a>

              <a
                href={`mailto:${ATELIER_INFO.email}`}
                className="inline-flex items-center gap-3 text-[#E5D4B2]/85 hover:text-[#D8B66A] transition-colors w-fit"
              >
                <Mail className="w-4 h-4 text-[#B58A3B]" strokeWidth={1.6} />
                <span>{ATELIER_INFO.email}</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Copyright Row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-20px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E5D4B2]/55"
        >
          <p>
            © {currentYear} {ATELIER_INFO.brandName}. Todos os direitos reservados.
          </p>
          <p className="italic">
            Arte Heráldica em Couro · Pirogravura Artesanal
          </p>
        </motion.div>
      </div>

      <MonumentalFooterWord text="LÉO GARCIA" />
    </footer>
  );
}
