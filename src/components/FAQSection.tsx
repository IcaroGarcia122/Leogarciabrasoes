import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/atelier';
import { buildWhatsAppUrl } from '../data/works';
import { WhatsAppGoldIcon } from './HeraldicOrnaments';
import { SplitText } from './EditorialMotion';

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      className="relative py-24 lg:py-32 bg-[#140C07] border-t border-[#B58A3B]/20 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-xs tracking-[0.24em] uppercase text-[#B58A3B] mb-3"
            >
              Dúvidas Frequentes
            </motion.p>

            <SplitText
              as="h2"
              text="Esclarecimentos sobre sua encomenda"
              highlightWords={['encomenda']}
              delay={0.08}
              className="font-display text-[#F2E8D4] font-medium leading-[1.18] tracking-[0.02em] mb-6"
              style={{
                fontSize: 'clamp(1.9rem, 3vw, 2.75rem)',
                textWrap: 'balance',
              }}
            />

            <div className="h-px w-20 bg-gradient-to-r from-[#D8B66A] to-transparent mb-6" />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="text-base text-[#E5D4B2]/85 leading-[1.75] max-w-[44ch] mb-8"
            >
              Reunimos as perguntas mais comuns sobre a pesquisa de sobrenomes,
              técnica em pirogravura sem tintas e entrega segura da sua obra.
            </motion.p>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#B58A3B]/65 text-[#D8B66A] hover:bg-[#B58A3B]/15 hover:border-[#D8B66A] hover:text-[#F2E8D4] text-sm font-display tracking-[0.06em] transition-all duration-200 whitespace-nowrap"
            >
              <WhatsAppGoldIcon className="w-4 h-4 shrink-0" />
              <span>Tirar outra dúvida no WhatsApp</span>
            </a>
          </div>

          {/* Right Accordion List */}
          <div className="lg:col-span-7 divide-y divide-[#B58A3B]/25 border-t border-b border-[#B58A3B]/25">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D8B66A]"
                  >
                    <span
                      className={`font-display text-base sm:text-lg tracking-[0.02em] transition-colors duration-200 ${
                        isOpen
                          ? 'text-[#D8B66A]'
                          : 'text-[#F2E8D4] group-hover:text-[#D8B66A]'
                      }`}
                    >
                      {item.question}
                    </span>

                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="w-8 h-8 rounded-full border border-[#B58A3B]/45 text-[#D8B66A] inline-flex items-center justify-center shrink-0 group-hover:border-[#D8B66A] transition-colors"
                      aria-hidden="true"
                    >
                      <Plus className="w-4 h-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-10 text-sm sm:text-base text-[#E5D4B2]/85 leading-[1.78]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
