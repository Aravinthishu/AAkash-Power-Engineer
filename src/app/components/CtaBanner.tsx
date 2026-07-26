'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';

export default function CtaBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      className="relative overflow-hidden"
      style={{ background: '#FDF6ED', borderTop: '1px solid #E5E0D6' }}
      ref={ref}
    >
      {/* Orange accent top line */}
      <motion.div
        className="absolute top-0 left-0 h-px"
        style={{ background: 'linear-gradient(90deg, #E8720A, #2563EB)', transformOrigin: 'left' }}
        initial={{ width: '0%' }}
        animate={isInView ? { width: '100%' } : {}}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      />
      {/* Large decorative text */}
      <div
        className="absolute inset-0 flex items-center justify-center select-none pointer-events-none overflow-hidden"
        style={{
          fontSize: 'clamp(80px, 15vw, 200px)',
          fontWeight: 900,
          color: 'rgba(232,114,10,0.04)',
          letterSpacing: '-0.06em',
          lineHeight: 1,
        }}
      >
        AUDIT
      </div>
      <div className="container-xl relative z-10 py-24 lg:py-32">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: headline */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden mb-4">
              <motion.p
                className="label-mono text-[#E8720A]"
                initial={{ y: '100%' }}
                animate={isInView ? { y: '0%' } : {}}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                Ready to Upgrade Your Power Infrastructure?
              </motion.p>
            </div>

            <div className="section-headline text-foreground">
              <div className="overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '110%', skewY: 2 }}
                  animate={isInView ? { y: '0%', skewY: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  Get a Free
                </motion.span>
              </div>
              <div className="overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '110%', skewY: 2 }}
                  animate={isInView ? { y: '0%', skewY: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="text-gradient-gold">Power Quality</span>
                </motion.span>
              </div>
              <div className="overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '110%', skewY: 2 }}
                  animate={isInView ? { y: '0%', skewY: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
                >
                  or Solar Audit.
                </motion.span>
              </div>
            </div>
          </div>

          {/* Right: description + CTAs */}
          <div className="lg:col-span-5 space-y-8">
            <motion.p
              className="text-[#7A7368] text-base leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Our ISO 9001:2015 certified engineering team is ready to assess your facility and recommend the right
              APF, ASVG, BESS, or switchgear solution — at no cost.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <Link href="/contact" className="btn-secondary magnetic-btn">
                Request Free Audit
              </Link>
              <Link href="/contact" className="btn-outline magnetic-btn">
                Contact Team →
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              className="grid grid-cols-2 gap-3 pt-4 border-t border-[#E5E0D6]"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.65, duration: 0.6 }}
            >
              {['ISO 9001:2015 Certified', 'UKAFC Accredited', 'Est. 2004', 'Direct OEM Factory']?.map((t, i) => (
                <motion.div
                  key={t}
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.7 + i * 0.07, duration: 0.4 }}
                >
                  <span className="w-1 h-1 bg-[#E8720A] flex-shrink-0" />
                  <span className="label-mono text-[#7A7368]" style={{ fontSize: '8px' }}>{t}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}