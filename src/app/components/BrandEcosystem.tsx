'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const brands = [
  {
    name: 'Aakash Power Engineering',
    code: 'APE',
    role: 'Core OEM',
    description: 'Core OEM manufacturing, HT/LV engineering, in-house R&D, and solar EPC. The manufacturing and engineering backbone of the group.',
    highlights: ['OEM Manufacturing', 'HT/LV Engineering', 'In-House R&D', 'Solar EPC'],
    accentColor: '#E8720A',
    accentRGB: '232,114,10',
  },
  {
    name: 'AAKSIS Connect',
    code: 'ACN',
    role: 'Distribution',
    description: 'Channel distribution and product logistics arm ensuring timely delivery of AakashPower products to partners and project sites across India.',
    highlights: ['Channel Distribution', 'Product Logistics', 'Partner Network', 'Pan-India Reach'],
    accentColor: '#2563EB',
    accentRGB: '37,99,235',
  },
  {
    name: 'AAKSIS NXT',
    code: 'ANX',
    role: 'Strategy & Consultancy',
    description: 'Strategic management, technical consultancy, and next-generation power solutions — driving innovation and policy advisory for the AAKSIS group.',
    highlights: ['Strategic Management', 'Technical Consultancy', 'Next-Gen Solutions', 'Policy Advisory'],
    accentColor: '#16A34A',
    accentRGB: '22,163,74',
  },
];

export default function BrandEcosystem() {
  const ref = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section className="section-pad relative overflow-hidden" style={{ background: '#FFFFFF' }} ref={ref}>
      {/* Grid lines */}
      <div className="absolute inset-0 grid-lines-bg pointer-events-none" />
      <div className="container-xl relative z-10">
        <div ref={headerRef} className="mb-16">
          <div className="overflow-hidden mb-4">
            <motion.p
              className="label-mono text-[#E8720A]"
              initial={{ y: '100%' }}
              animate={headerInView ? { y: '0%' } : {}}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              The AAKSIS Brand Ecosystem
            </motion.p>
          </div>
          <div className="section-headline text-foreground">
            <div className="overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '110%', skewY: 2 }}
                animate={headerInView ? { y: '0%', skewY: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                Three Pillars,
              </motion.span>
            </div>
            <div className="overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '110%', skewY: 2 }}
                animate={headerInView ? { y: '0%', skewY: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="text-gradient-gold">One Group.</span>
              </motion.span>
            </div>
          </div>
        </div>

        {/* Brand cards — asymmetric layout */}
        <div className="grid md:grid-cols-12 gap-px bg-[#E5E0D6] border border-[#E5E0D6]">
          {brands?.map((brand, i) => (
            <motion.div
              key={brand?.code}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden flex flex-col gap-6 p-8 lg:p-10 ${i === 0 ? 'md:col-span-5' : i === 1 ? 'md:col-span-4' : 'md:col-span-3'}`}
              style={{ background: '#FFFFFF' }}
            >
              {/* Hover glow */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500"
                style={{ background: `radial-gradient(ellipse at 50% 0%, rgba(${brand?.accentRGB},0.06) 0%, transparent 65%)` }}
              />

              {/* Top accent */}
              <motion.div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: brand?.accentColor, transformOrigin: 'left' }}
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: i * 0.12 + 0.4, duration: 0.8 }}
              />

              {/* Code + role */}
              <div className="flex items-center justify-between relative z-10">
                <div
                  className="w-12 h-12 flex items-center justify-center"
                  style={{ background: `rgba(${brand?.accentRGB},0.1)`, border: `1px solid rgba(${brand?.accentRGB},0.2)` }}
                >
                  <span className="font-black text-sm" style={{ color: brand?.accentColor, letterSpacing: '-0.02em' }}>
                    {brand?.code}
                  </span>
                </div>
                <span className="label-mono text-[#9A9184]" style={{ fontSize: '8px' }}>{brand?.role}</span>
              </div>

              <div className="relative z-10">
                <h3 className="text-lg font-black text-foreground tracking-tight mb-3 group-hover:text-[#E8720A] transition-colors duration-300" style={{ letterSpacing: '-0.02em' }}>
                  {brand?.name}
                </h3>
                <p className="text-[#7A7368] text-sm leading-relaxed">
                  {brand?.description}
                </p>
              </div>

              <ul className="space-y-2 mt-auto relative z-10">
                {brand?.highlights?.map((h, hi) => (
                  <motion.li
                    key={h}
                    className="flex items-center gap-2 text-xs text-[#7A7368]"
                    initial={{ opacity: 0, x: -8 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: i * 0.12 + 0.5 + hi * 0.06, duration: 0.4 }}
                  >
                    <span className="w-1 h-1 flex-shrink-0" style={{ background: brand?.accentColor }} />
                    {h}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}