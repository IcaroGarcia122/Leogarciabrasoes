import React from 'react';
import { motion } from 'motion/react';

const EMBERS = [
  { id: 1, left: '8%', top: '82%', size: 3, duration: 14, delay: 0, drift: 22 },
  { id: 2, left: '18%', top: '76%', size: 2, duration: 17, delay: 2.2, drift: -18 },
  { id: 3, left: '29%', top: '88%', size: 3.5, duration: 15, delay: 4.5, drift: 26 },
  { id: 4, left: '41%', top: '72%', size: 2.5, duration: 19, delay: 1.4, drift: -24 },
  { id: 5, left: '53%', top: '85%', size: 3, duration: 16, delay: 3.6, drift: 16 },
  { id: 6, left: '64%', top: '79%', size: 2, duration: 18, delay: 0.8, drift: -20 },
  { id: 7, left: '74%', top: '90%', size: 3.5, duration: 14.5, delay: 5.1, drift: 20 },
  { id: 8, left: '83%', top: '74%', size: 2.5, duration: 16.5, delay: 2.9, drift: -16 },
  { id: 9, left: '92%', top: '86%', size: 3, duration: 15.5, delay: 1.9, drift: 14 },
  { id: 10, left: '12%', top: '44%', size: 2, duration: 20, delay: 6.2, drift: 18 },
  { id: 11, left: '48%', top: '52%', size: 2.5, duration: 18.5, delay: 3.1, drift: -15 },
  { id: 12, left: '87%', top: '48%', size: 2, duration: 17.5, delay: 4.2, drift: -22 },
];

export function AtelierEmbers() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
    >
      {EMBERS.map((ember) => (
        <motion.span
          key={ember.id}
          initial={{ opacity: 0, y: 0, x: 0, scale: 0.8 }}
          animate={{
            opacity: [0, 0.55, 0.35, 0.65, 0],
            y: [-10, -180, -340],
            x: [0, ember.drift, ember.drift * 0.4],
            scale: [0.8, 1.2, 0.9],
          }}
          transition={{
            repeat: Infinity,
            duration: ember.duration,
            delay: ember.delay,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full bg-[#D8B66A] shadow-[0_0_8px_rgba(216,182,106,0.75)] will-change-transform"
          style={{
            left: ember.left,
            top: ember.top,
            width: `${ember.size}px`,
            height: `${ember.size}px`,
          }}
        />
      ))}
    </div>
  );
}
