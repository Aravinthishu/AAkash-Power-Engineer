'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';

export default function ProductsCta() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="section-pad-sm border-t border-[#E5E0D6] relative overflow-hidden" style={{ background: '#F0EFEA' }} ref={ref}>
      {/* Orange accent top */}
      <motion.div
        className="absolute top-0 left-0 h-px"
        style={{ background: 'linear-gradient(90deg, #E8720A, #2563EB)', transformOrigin: 'left' }}
        initial={{ width: '0%' }}
        animate={isInView ? { width: '60%' } : {}}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      />
      <div className="container-xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
        >
          <div>
            <p className="label-mono text-[#E8720A] mb-2" style={{ fontSize: '9px' }}>OEM Direct Inquiry</p>
            <h2 className="text-2xl font-black text-foreground tracking-tight" style={{ letterSpacing: '-0.03em' }}>
              Need a custom specification or bulk quote?
            </h2>
            <p className="text-[#7A7368] text-sm mt-2 max-w-lg">
              Our engineering team will review your site requirements and provide a tailored technical proposal within 24 hours.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <Link href="/contact" className="btn-secondary">
              Request Technical Proposal
            </Link>
            <Link href="/contact" className="btn-outline">
              Contact Team →
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}