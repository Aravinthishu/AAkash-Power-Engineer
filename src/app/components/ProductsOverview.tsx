'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const categories = [
  {
    id: 'power-quality',
    code: '01',
    title: 'Active Power Quality',
    subtitle: 'Harmonic Mitigation',
    description: 'SiC-MOSFET Active Power Filters (APF/AHF) and Advanced Static Var Generators (ASVG) achieving THDi < 5% and unity power factor.',
    products: ['APF / AHF', 'ASVG / SVG', 'Hybrid APF+ASVG Panels'],
    accentColor: '#E8720A',
    accentRGB: '232,114,10',
    size: 'large',
  },
  {
    id: 'solar-bess',
    code: '02',
    title: 'Solar & BESS',
    subtitle: 'PV Infrastructure',
    description: 'On-grid & hybrid inverters, LiFePO4 battery energy storage systems, and IP65 PV combiner boxes for turnkey solar projects.',
    products: ['On-Grid Inverters', 'Hybrid Inverters', 'BESS / LiFePO4', 'PV Combiner Boxes'],
    accentColor: '#16A34A',
    accentRGB: '22,163,74',
    size: 'small',
  },
  {
    id: 'switchgear',
    code: '03',
    title: 'HT/LV Switchgear',
    subtitle: 'High-Voltage Systems',
    description: 'HT Vacuum Circuit Breakers (VCB), Ring Main Units (RMU), and industrial-grade ACB/MCCB for substations and distribution panels.',
    products: ['HT VCB Panels', 'HT RMU Units', 'ACB / MCCB'],
    accentColor: '#2563EB',
    accentRGB: '37,99,235',
    size: 'small',
  },
  {
    id: 'transformers',
    code: '04',
    title: 'Specialized Transformers',
    subtitle: 'Industrial Grade',
    description: 'Hermetically shielded isolation transformers for IT/medical and K-Factor rated distribution transformers for non-linear loads.',
    products: ['Isolation Transformers', 'K-Factor Transformers'],
    accentColor: '#E8720A',
    accentRGB: '232,114,10',
    size: 'large',
  },
];

export default function ProductsOverview() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  return (
    <section id="products" className="section-pad relative overflow-hidden" style={{ background: '#FAFAF8' }}>
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: bgY }}
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: 900,
            height: 500,
            background: 'radial-gradient(ellipse, rgba(232,114,10,0.05) 0%, transparent 65%)',
            filter: 'blur(80px)',
          }}
        />
      </motion.div>
      <div className="container-xl relative z-10" ref={sectionRef}>
        {/* Header */}
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="overflow-hidden mb-4">
              <motion.p
                className="label-mono text-[#E8720A]"
                initial={{ y: '100%' }}
                animate={headerInView ? { y: '0%' } : {}}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                OEM Product Lines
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
                  Four Core
                </motion.span>
              </div>
              <div className="overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '110%', skewY: 2 }}
                  animate={headerInView ? { y: '0%', skewY: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="text-gradient-gold">Product</span> Categories.
                </motion.span>
              </div>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="flex flex-col gap-3"
          >
            <p className="text-[#7A7368] text-sm leading-relaxed max-w-sm">
              Direct-factory OEM products engineered for precision power quality, solar infrastructure, and high-voltage distribution.
            </p>
            <Link href="/products" className="btn-outline magnetic-btn self-start" style={{ padding: '10px 20px', fontSize: '10px' }}>
              View All Products →
            </Link>
          </motion.div>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-px bg-[#E5E0D6] border border-[#E5E0D6]">
          {categories?.map((cat, i) => (
            <motion.div
              key={cat?.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden ${cat?.size === 'large' ? 'md:col-span-7' : 'md:col-span-5'}`}
              style={{ background: '#FFFFFF', minHeight: 280 }}
            >
              {/* Hover fill */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at 50% 100%, rgba(${cat?.accentRGB},0.06) 0%, transparent 65%)` }}
              />

              {/* Top accent */}
              <motion.div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: cat?.accentColor, transformOrigin: 'left' }}
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ delay: i * 0.1 + 0.4, duration: 0.8 }}
              />

              <Link href="/products" className="flex flex-col justify-between h-full p-8 lg:p-10 gap-6">
                {/* Top */}
                <div className="flex items-start justify-between">
                  <span className="label-mono text-[#9A9184] group-hover:text-[#E8720A] transition-colors duration-300" style={{ fontSize: '11px' }}>
                    {cat?.code}
                  </span>
                  <motion.div
                    className="w-2 h-2"
                    style={{ background: cat?.accentColor }}
                    animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4 }}
                  />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <p className="label-mono mb-3" style={{ color: cat?.accentColor, fontSize: '8px' }}>
                    {cat?.subtitle}
                  </p>
                  <h3 className="text-2xl font-black text-foreground tracking-tight mb-3 group-hover:text-[#E8720A] transition-colors duration-300" style={{ letterSpacing: '-0.03em' }}>
                    {cat?.title}
                  </h3>
                  <p className="text-[#7A7368] text-sm leading-relaxed">
                    {cat?.description}
                  </p>
                </div>

                {/* Products + arrow */}
                <div className="flex items-end justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {cat?.products?.map((p) => (
                      <span
                        key={p}
                        className="label-mono px-2 py-1"
                        style={{
                          fontSize: '7px',
                          color: cat?.accentColor,
                          background: `rgba(${cat?.accentRGB},0.08)`,
                          border: `1px solid rgba(${cat?.accentRGB},0.2)`,
                        }}
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                  <span className="label-mono text-[#9A9184] group-hover:text-[#E8720A] transition-colors flex-shrink-0" style={{ fontSize: '11px' }}>
                    →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}