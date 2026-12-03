import React from 'react';
import { motion } from 'motion/react';
import { Feather, Gem, Crown, BookOpen } from 'lucide-react';

const DIFFERENTIALS = [
  {
    title: 'Arte em couro',
    description: 'Trabalhos artesanais realizados sem tintas.',
    icon: Feather,
  },
  {
    title: 'Exclusividade',
    description: 'Cada detalhe feito para sua família.',
    icon: Gem,
  },
  {
    title: 'Herança',
    description: 'Um símbolo que atravessa gerações.',
    icon: Crown,
  },
  {
    title: 'Pesquisa heráldica',
    description: 'Resgate histórico da origem familiar.',
    icon: BookOpen,
  },
];

export function Differentials() {
  return (
    <section
      aria-label="Diferenciais do ateliê"
      className="relative py-20 lg:py-24 bg-[#170E09] border-t border-b border-[#B58A3B]/20 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#B58A3B]/30">
          {DIFFERENTIALS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="group flex flex-col items-center text-center px-6 py-8 lg:py-4 transition-transform duration-300"
              >
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 4.2,
                    delay: idx * 0.55,
                    ease: 'easeInOut',
                  }}
                  className="mb-5 text-[#D8B66A] transition-transform duration-300 group-hover:scale-110 will-change-transform"
                >
                  <Icon className="w-8 h-8" strokeWidth={1.35} />
                </motion.div>

                <h3 className="font-display text-base sm:text-lg tracking-[0.06em] text-[#F2E8D4] group-hover:text-[#D8B66A] transition-colors mb-2">
                  {item.title}
                </h3>

                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-[#B58A3B]/50 mb-2.5 transition-all duration-300 group-hover:w-14 group-hover:bg-[#D8B66A]"
                />

                <p className="text-sm text-[#E5D4B2]/80 leading-relaxed max-w-[24ch]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
