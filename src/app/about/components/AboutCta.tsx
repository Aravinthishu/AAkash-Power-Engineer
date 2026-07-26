'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';

export default function AboutCta() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="section-pad relative overflow-hidden" style={{ background: '#FFFFFF' }} ref={ref}>
      <div className="container-xl relative z-10 text-center max-w-2xl mx-auto">
        <motion.h2
          className="section-headline text-foreground mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Work with a <span className="text-gradient-gold">20-year</span> OEM partner.
        </motion.h2>
        <motion.p
          className="text-[#7A7368] text-base leading-relaxed mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          Direct factory access. No intermediaries. Engineering-first approach.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Link href="/contact" className="btn-secondary magnetic-btn">
            Get in Touch →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}