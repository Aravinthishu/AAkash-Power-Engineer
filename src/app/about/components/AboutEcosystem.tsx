'use client';

import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const entities = [
  {
    code: 'APE',
    name: 'Aakash Power Engineering',
    tagline: 'OEM Manufacturing & Solar EPC',
    description: 'The manufacturing and project execution arm. Produces APF, ASVG, Solar Inverters, BESS, Switchgear, and Transformers. Executes turnkey solar and substation projects.',
    accentColor: '#E8720A',
    accentRGB: '232,114,10',
  },
  {
    code: 'ACN',
    name: 'AAKSIS Connect',
    tagline: 'Channel Distribution & Logistics',
    description: 'Manages channel partner relationships, product distribution, and supply chain logistics across Tamil Nadu and beyond.',
    accentColor: '#2563EB',
    accentRGB: '37,99,235',
  },
  {
    code: 'ANX',
    name: 'AAKSIS NXT',
    tagline: 'Consultancy & Next-Gen Solutions',
    description: 'Engineering consultancy for power quality, energy efficiency, and next-generation grid solutions. Provides feasibility studies, DPR preparation, and technology advisory.',
    accentColor: '#16A34A',
    accentRGB: '22,163,74',
  },
];

export default function AboutEcosystem() {
  const ref = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section className="section-pad relative overflow-hidden" style={{ background: '#F0EFEA' }} ref={ref}>
      <div className="absolute inset-0 grid-lines-bg pointer-events-none" />
      <div className="container-xl relative z-10">
        <div ref={headerRef} className="mb-16 max-w-2xl">
          <div className="overflow-hidden mb-4">
            <motion.p
              className="label-mono text-[#E8720A]"
              initial={{ y: '100%' }}
              animate={headerInView ? { y: '0%' } : {}}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              The AAKSIS Ecosystem
            </motion.p>
          </div>
          <motion.h2
            className="section-headline text-foreground mb-4"
            initial={{ opacity: 0, y: 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            Three Pillars, One Group.
          </motion.h2>
          <motion.p
            className="text-[#7A7368] text-sm leading-relaxed"
            initial={{ opacity: 0, y: 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Three specialised entities working together to deliver complete power engineering solutions.
          </motion.p>
        </div>

        {/* Entity cards */}
        <div className="grid md:grid-cols-3 gap-px bg-[#E5E0D6] border border-[#E5E0D6] mb-4">
          {entities?.map((e, i) => {
            const isHovered = hoveredIdx === i;
            return (
              <motion.div
                key={e?.code}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="p-8 relative overflow-hidden"
                style={{ background: '#FFFFFF' }}
              >
                <motion.div
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{ background: e?.accentColor, transformOrigin: 'left' }}
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ delay: i * 0.1 + 0.3, duration: 0.7 }}
                />
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: `radial-gradient(ellipse at 50% 0%, rgba(${e?.accentRGB},0.08) 0%, transparent 65%)` }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                />

                <motion.div
                  className="w-11 h-11 flex items-center justify-center mb-5 relative z-10"
                  style={{ background: `rgba(${e?.accentRGB},0.1)`, border: `1px solid rgba(${e?.accentRGB},0.25)` }}
                  animate={{ scale: isHovered ? 1.08 : 1, rotate: isHovered ? -4 : 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="font-black text-xs" style={{ color: e?.accentColor, letterSpacing: '-0.02em' }}>
                    {e?.code}
                  </span>
                </motion.div>

                <h3
                  className="text-lg font-black tracking-tight mb-1 relative z-10 transition-colors duration-300"
                  style={{ letterSpacing: '-0.02em', color: isHovered ? e?.accentColor : 'var(--foreground)' }}
                >
                  {e?.name}
                </h3>
                <p className="label-mono mb-4 relative z-10" style={{ color: e?.accentColor, fontSize: '8px' }}>{e?.tagline}</p>
                <p className="text-[#7A7368] text-sm leading-relaxed relative z-10">{e?.description}</p>

                <motion.div
                  className="absolute bottom-0 left-0 h-[2px]"
                  style={{ background: e?.accentColor }}
                  animate={{ width: isHovered ? '100%' : '0%' }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* ISO banner strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-6 p-8 relative overflow-hidden"
          style={{ background: '#2563EB' }}
        >
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(circle at 90% 50%, rgba(255,255,255,0.12) 0%, transparent 60%)' }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 relative z-10"
            style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)' }}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="font-black text-white text-sm">ISO</span>
          </motion.div>
          <div className="relative z-10">
            <h3 className="text-white font-black text-lg mb-1" style={{ letterSpacing: '-0.02em' }}>
              ISO 9001:2015 Certified
            </h3>
            <p className="text-white/70 text-sm mb-1">
              INQ/AN-18854/125905/0225 · Accredited by UKAFC / Ocean Standard
            </p>
            <p className="text-white/70 text-sm">
              Scope: Design, Manufacture, Supply, Installation &amp; Commissioning of Power Quality Equipment,
              Solar Systems &amp; HT/LT Switchgear
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}