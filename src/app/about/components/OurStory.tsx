'use client';

import React, { useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const milestones = [
  { year: '2004', event: 'Founded in Thirumangalam, Madurai — electrical contracting & panel manufacturing', detail: 'Started as a two-person electrical contracting outfit serving local textile mills.' },
  { year: '2010', event: 'Expanded into Active Power Filter (APF) OEM manufacturing', detail: 'Built our first in-house APF production line to serve growing industrial harmonic-mitigation demand.' },
  { year: '2015', event: 'Launched Solar EPC division — first grid-tied rooftop installations', detail: 'Commissioned our first utility-scale rooftop solar projects across Madurai district.' },
  { year: '2019', event: 'Introduced BESS (Battery Energy Storage) product line', detail: 'Added LiFePO4-based storage systems to support hybrid solar deployments.' },
  { year: '2022', event: 'SiC-MOSFET technology adopted in APF product range', detail: 'Upgraded our core APF/ASVG line to SiC-MOSFET switching, cutting THDi below 5%.' },
  { year: '2025', event: 'ISO 9001:2015 Certification achieved (UKAFC Accredited)', detail: 'Formalised two decades of quality practice under a certified management system.' },
];

export default function OurStory() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-60px' });
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.75', 'end 0.4'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section className="section-pad" style={{ background: '#FAFAF8' }} ref={sectionRef}>
      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Our Story text */}
          <div>
            <div className="overflow-hidden mb-4">
              <motion.p
                className="label-mono text-[#E8720A]"
                initial={{ y: '100%' }}
                animate={isInView ? { y: '0%' } : {}}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                Our Story
              </motion.p>
            </div>
            <motion.h2
              className="section-headline text-foreground mb-8"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              Two decades, one factory.
            </motion.h2>

            <motion.div
              className="space-y-5 sticky top-32"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <p className="text-[#7A7368] text-base leading-relaxed">
                Aakash Power Engineering was established in 2004 with a singular mission: to bring
                factory-direct, high-quality electrical equipment and engineering services to Indian industry —
                without the cost and quality compromises of intermediary distribution.
              </p>
              <p className="text-[#7A7368] text-base leading-relaxed">
                Over two decades, we have built in-house manufacturing capabilities for Active Power Filters,
                Static Var Generators, Solar Inverters, Battery Energy Storage Systems, HT Switchgear, and
                Transformers — all from our facility in Thirumangalam, Madurai District.
              </p>
              <p className="text-[#7A7368] text-base leading-relaxed">
                In 2025, we achieved ISO 9001:2015 certification (Cert No: INQ/AN-18854/125905/0225, accredited
                by UKAFC / Ocean Standard), formalising the quality management systems we have practised since
                inception.
              </p>
              <p className="label-mono text-[#9A9184] pt-2" style={{ fontSize: '8px' }}>
                Scroll to trace the timeline →
              </p>
            </motion.div>
          </div>

          {/* Right: Vertical scroll-linked timeline */}
          <div ref={timelineRef} className="relative pl-10">
            {/* Track line */}
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-[#E5E0D6]" />
            {/* Animated fill line */}
            <motion.div
              className="absolute left-[7px] top-2 w-px origin-top"
              style={{
                height: lineHeight,
                background: 'linear-gradient(to bottom, #E8720A, #2563EB)',
              }}
            />

            <div className="space-y-10">
              {milestones?.map((m, i) => {
                const isActive = activeIdx === i;
                return (
                  <motion.div
                    key={m?.year}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    onMouseEnter={() => setActiveIdx(i)}
                    onMouseLeave={() => setActiveIdx(null)}
                    className="relative cursor-pointer group"
                  >
                    {/* Dot */}
                    <motion.span
                      className="absolute -left-10 top-1 rounded-full"
                      style={{
                        width: 15,
                        height: 15,
                        background: isActive ? '#E8720A' : '#FAFAF8',
                        border: `2px solid ${isActive ? '#E8720A' : '#E5E0D6'}`,
                      }}
                      animate={{ scale: isActive ? 1.15 : 1 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {isActive && (
                        <motion.span
                          className="absolute inset-0 rounded-full"
                          style={{ border: '1.5px solid #E8720A' }}
                          initial={{ scale: 1, opacity: 0.7 }}
                          animate={{ scale: 2.2, opacity: 0 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'easeOut' }}
                        />
                      )}
                    </motion.span>

                    <div
                      className="p-5 -ml-2 transition-colors duration-300"
                      style={{
                        background: isActive ? '#FFFFFF' : 'transparent',
                        border: `1px solid ${isActive ? '#E5E0D6' : 'transparent'}`,
                      }}
                    >
                      <span
                        className="label-mono transition-colors duration-300"
                        style={{ fontSize: '11px', color: isActive ? '#E8720A' : '#9A9184' }}
                      >
                        {m?.year}
                      </span>
                      <p className="text-foreground text-sm font-semibold mt-1.5 leading-snug group-hover:text-[#1A1A1A] transition-colors">
                        {m?.event}
                      </p>

                      <motion.div
                        initial={false}
                        animate={{
                          height: isActive ? 'auto' : 0,
                          opacity: isActive ? 1 : 0,
                          marginTop: isActive ? 8 : 0,
                        }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="text-[#7A7368] text-xs leading-relaxed">{m?.detail}</p>
                      </motion.div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}