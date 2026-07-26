'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';

export default function ServicesCta() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="relative overflow-hidden" ref={ref}>
      <motion.div
        className="py-20 relative"
        style={{ background: '#2563EB' }}
      >
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 55%)' }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="container-xl relative z-10 text-center max-w-2xl mx-auto">
          <motion.h2
            className="section-headline text-white mb-4"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Ready to start your project?
          </motion.h2>
          <motion.p
            className="text-white/75 text-base leading-relaxed mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            Our engineering team will assess your requirements and provide a detailed proposal — at no cost.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-[#2563EB] font-bold px-8 py-4 text-xs uppercase tracking-widest hover:bg-[#FAFAF8] transition-colors duration-200"
              style={{ clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))' }}
            >
              Request Free Consultation →
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}