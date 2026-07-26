'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: '38+', label: 'Years of Field Excellence', sub: 'Est. 2004, Madurai' },
  { value: '4', label: 'OEM Product Categories', sub: 'APF · Solar · HT/LV · Transformers' },
  { value: 'ISO', label: '9001:2015 Certified', sub: 'UKAFC / Ocean Standard' },
  { value: '100%', label: 'Direct Factory Model', sub: 'No middlemen, Tier-1 quality' },
];

export default function StatsStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} className="relative border-y border-[#E5E0D6] overflow-hidden" style={{ background: '#F0EFEA' }}>
      {/* Marquee ticker above */}
      <div className="border-b border-[#E5E0D6] py-2 overflow-hidden">
        <div className="marquee-track">
          {Array(6)?.fill(null)?.map((_, i) => (
            <span key={i} className="label-mono text-[#9A9184] flex items-center gap-6 whitespace-nowrap" style={{ fontSize: '9px' }}>
              <span className="text-[#E8720A]">◆</span>
              AAKASH POWER ENGINEERING
              <span className="text-[#E8720A]">◆</span>
              ISO 9001:2015 CERTIFIED
              <span className="text-[#E8720A]">◆</span>
              OEM MANUFACTURER
              <span className="text-[#E8720A]">◆</span>
              MADURAI, TAMIL NADU
              <span className="text-[#E8720A]">◆</span>
              SiC-MOSFET TECHNOLOGY
              <span className="text-[#E8720A]">◆</span>
              TURNKEY SOLAR EPC
            </span>
          ))}
        </div>
      </div>
      {/* Stats grid */}
      <div className="container-xl">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#E5E0D6]">
          {stats?.map((s, i) => (
            <motion.div
              key={s?.label}
              className="py-10 px-8 relative group"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Hover accent */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(232,114,10,0.06) 0%, transparent 70%)' }}
              />
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-px"
                style={{ background: '#E8720A', transformOrigin: 'left' }}
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ delay: i * 0.1 + 0.4, duration: 0.7 }}
              />

              <p className="stat-number text-gradient-gold" style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)' }}>
                {s?.value}
              </p>
              <p className="text-foreground font-semibold text-sm mt-2 leading-tight">{s?.label}</p>
              <p className="label-mono text-[#7A7368] mt-1" style={{ fontSize: '8px' }}>{s?.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}