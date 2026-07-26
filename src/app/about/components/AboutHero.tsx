'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function AboutHero() {
  return (
    <section
      className="relative pt-36 pb-20 overflow-hidden"
      style={{ background: '#FFFFFF', borderBottom: '1px solid #E5E0D6' }}
    >
      <div className="absolute inset-0 grid-lines-bg pointer-events-none" />
      <div
        className="absolute right-0 bottom-0 select-none pointer-events-none"
        style={{
          fontSize: 'clamp(90px, 17vw, 260px)',
          fontWeight: 900,
          lineHeight: 0.85,
          color: 'rgba(26,26,26,0.03)',
          letterSpacing: '-0.06em',
        }}
      >
        LEGACY
      </div>
      <div
        className="absolute top-0 left-0 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(232,114,10,0.07) 0%, transparent 70%)', filter: 'blur(80px)' }}
      />
      <div className="container-xl relative z-10 max-w-4xl">
        <div className="overflow-hidden mb-5">
          <motion.p
            className="label-mono text-[#E8720A]"
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            Est. 2004
          </motion.p>
        </div>

        <div className="hero-headline text-foreground" style={{ fontSize: 'clamp(2.4rem, 6vw, 5.5rem)' }}>
          <div className="overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: '110%', skewY: 2 }}
              animate={{ y: '0%', skewY: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Two Decades of
            </motion.span>
          </div>
          <div className="overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: '110%', skewY: 2 }}
              animate={{ y: '0%', skewY: 0 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-gradient-gold">Power Engineering</span>
            </motion.span>
          </div>
          <div className="overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: '110%', skewY: 2 }}
              animate={{ y: '0%', skewY: 0 }}
              transition={{ duration: 0.85, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
            >
              Excellence.
            </motion.span>
          </div>
        </div>

        <motion.p
          className="text-[#7A7368] text-base leading-relaxed max-w-2xl mt-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
        >
          Founded in 2004 in Thirumangalam, Tamil Nadu — Aakash Power Engineering has grown from a regional
          electrical contractor to a nationally recognised OEM manufacturer and solar EPC company.
        </motion.p>
      </div>
    </section>
  );
}