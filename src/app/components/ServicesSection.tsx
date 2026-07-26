'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const services = [
  {
    id: 'solar-epc',
    num: '01',
    title: 'Turnkey Solar & Hybrid BESS Projects',
    tagline: 'DCR & Non-DCR',
    description: 'End-to-end grid-tied and hybrid solar EPC with full DCR and Non-DCR compliance. Integrated BESS design, supply, installation, and commissioning for industrial and commercial clients.',
    highlights: ['Grid-Tied Solar EPC', 'DCR & Non-DCR Compliance', 'BESS Integration', 'Turnkey Commissioning'],
    accentColor: '#E8720A',
    accentRGB: '232,114,10',
  },
  {
    id: 'om-services',
    num: '02',
    title: 'Operations & Maintenance (O&M)',
    tagline: 'Solar & Power Quality',
    description: 'Comprehensive O&M contracts covering solar plants and power quality systems. Preventive maintenance, thermography, inverter diagnostics, relay calibration, and continuous performance monitoring.',
    highlights: ['Preventive & Corrective Maintenance', 'Thermography Surveys', 'Inverter Diagnostics', 'Relay Calibration'],
    accentColor: '#2563EB',
    accentRGB: '37,99,235',
  },
  {
    id: 'pq-audit',
    num: '03',
    title: 'Power Quality Audits & Diagnostics',
    tagline: 'Class-A Analyzers',
    description: 'Comprehensive power quality auditing using Class-A analyzers. THDv/THDi measurement, power factor analysis, neutral current diagnostics, and full CEA/TNEB/IEEE compliance reporting.',
    highlights: ['Class-A PQ Analyzers', 'THDv / THDi Analysis', 'CEA / TNEB / IEEE Reports', 'Neutral Current Diagnostics'],
    accentColor: '#16A34A',
    accentRGB: '22,163,74',
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-60px' });
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const lineScale = useTransform(scrollYProgress, [0.1, 0.5], [0, 1]);

  return (
    <section
      id="services"
      className="section-pad relative overflow-hidden"
      style={{ background: '#FFFFFF' }}
    >
      {/* Animated top line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, #E8720A, #2563EB, transparent)',
          scaleX: lineScale,
          transformOrigin: 'left',
        }}
      />
      <div className="container-xl relative z-10" ref={sectionRef}>
        {/* Header */}
        <div ref={headerRef} className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <div className="overflow-hidden mb-4">
                <motion.p
                  className="label-mono text-[#E8720A]"
                  initial={{ y: '100%' }}
                  animate={headerInView ? { y: '0%' } : {}}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  Engineering Services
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
                    Three Core
                  </motion.span>
                </div>
                <div className="overflow-hidden">
                  <motion.span
                    className="block"
                    initial={{ y: '110%', skewY: 2 }}
                    animate={headerInView ? { y: '0%', skewY: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span className="text-gradient-gold">Service</span> Pillars.
                  </motion.span>
                </div>
              </div>
            </div>
            <motion.p
              className="text-[#7A7368] text-sm leading-relaxed max-w-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              From turnkey solar EPC to power quality diagnostics — complete lifecycle engineering support for industrial facilities.
            </motion.p>
          </div>
        </div>

        {/* Service rows — editorial list style */}
        <div className="space-y-0 border-t border-[#E5E0D6]">
          {services?.map((svc, i) => (
            <motion.div
              key={svc?.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="border-b border-[#E5E0D6] group relative overflow-hidden"
            >
              {/* Hover fill */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at 0% 50%, rgba(${svc?.accentRGB},0.05) 0%, transparent 60%)` }}
              />

              <div className="py-10 grid grid-cols-12 gap-6 items-start relative z-10">
                {/* Number */}
                <div className="col-span-1">
                  <span className="label-mono text-[#9A9184] group-hover:text-[#E8720A] transition-colors duration-300" style={{ fontSize: '11px' }}>
                    {svc?.num}
                  </span>
                </div>

                {/* Title + tagline */}
                <div className="col-span-12 md:col-span-4">
                  <p className="label-mono mb-2" style={{ color: svc?.accentColor, fontSize: '8px' }}>{svc?.tagline}</p>
                  <h3 className="text-xl font-black text-foreground tracking-tight leading-tight group-hover:text-[#E8720A] transition-colors duration-300" style={{ letterSpacing: '-0.02em' }}>
                    {svc?.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="col-span-12 md:col-span-4">
                  <p className="text-[#7A7368] text-sm leading-relaxed">{svc?.description}</p>
                </div>

                {/* Highlights + CTA */}
                <div className="col-span-12 md:col-span-3 flex flex-col gap-4">
                  <ul className="space-y-1.5">
                    {svc?.highlights?.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs text-[#7A7368]">
                        <span className="w-1 h-1 flex-shrink-0" style={{ background: svc?.accentColor }} />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="label-mono flex items-center gap-2 transition-colors duration-200 mt-2"
                    style={{ color: svc?.accentColor, fontSize: '9px' }}
                  >
                    Request Service
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >→</motion.span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}