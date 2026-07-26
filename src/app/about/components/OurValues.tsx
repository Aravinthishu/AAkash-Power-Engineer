'use client';

import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const values = [
  {
    num: '01',
    title: 'Direct Factory Model',
    description: 'No intermediaries. Every product is designed, manufactured, and supported by our own engineering team.',
    accentColor: '#E8720A',
    accentRGB: '232,114,10',
  },
  {
    num: '02',
    title: 'Technology First',
    description: 'We adopt cutting-edge technologies — SiC-MOSFET, LiFePO4 BESS, Class-A PQ analysers — before they become industry standard.',
    accentColor: '#2563EB',
    accentRGB: '37,99,235',
  },
  {
    num: '03',
    title: 'Full Lifecycle Ownership',
    description: "We don't just supply equipment. We design, install, commission, and maintain — owning every phase of the project.",
    accentColor: '#2563EB',
    accentRGB: '37,99,235',
  },
  {
    num: '04',
    title: 'Regulatory Compliance',
    description: 'All products and services comply with CEA, TNEB, IEC, IS, and IEEE standards. We handle DISCOM approvals end-to-end.',
    accentColor: '#E8720A',
    accentRGB: '232,114,10',
  },
];

export default function OurValues() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section className="section-pad" style={{ background: '#FFFFFF' }} ref={ref}>
      <div className="container-xl">
        <div className="mb-16">
          <div className="overflow-hidden mb-4">
            <motion.p
              className="label-mono text-[#E8720A]"
              initial={{ y: '100%' }}
              animate={isInView ? { y: '0%' } : {}}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              Our Values
            </motion.p>
          </div>
          <motion.h2
            className="section-headline text-foreground"
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            What drives us.
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {values?.map((v, i) => {
            const isHovered = hoveredIdx === i;
            return (
              <motion.div
                key={v?.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                whileHover={{ y: -6 }}
                className="p-8 relative overflow-hidden cursor-default"
                style={{
                  background: '#FAFAF8',
                  border: '1px solid #E5E0D6',
                  borderLeft: `3px solid ${v?.accentColor}`,
                  transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                  boxShadow: isHovered ? `0 20px 45px -20px rgba(${v?.accentRGB},0.35)` : 'none',
                }}
              >
                {/* Hover glow fill */}
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: `radial-gradient(ellipse at 0% 0%, rgba(${v?.accentRGB},0.08) 0%, transparent 60%)` }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.35 }}
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <span
                      className="label-mono transition-colors duration-300"
                      style={{ fontSize: '10px', color: isHovered ? v?.accentColor : '#9A9184' }}
                    >
                      {v?.num}
                    </span>
                    <motion.span
                      className="w-2 h-2 rounded-full"
                      style={{ background: v?.accentColor }}
                      animate={{ scale: isHovered ? [1, 1.4, 1] : 1, opacity: isHovered ? 1 : 0.4 }}
                      transition={{ duration: 0.8, repeat: isHovered ? Infinity : 0 }}
                    />
                  </div>
                  <h3 className="text-lg font-black text-foreground tracking-tight mb-3" style={{ letterSpacing: '-0.02em' }}>
                    {v?.title}
                  </h3>
                  <p className="text-[#7A7368] text-sm leading-relaxed">{v?.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}