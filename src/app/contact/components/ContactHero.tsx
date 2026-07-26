'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function ContactHero() {
  return (
    <section
      className="relative pt-36 pb-16 overflow-hidden"
      style={{ background: '#FFFFFF', borderBottom: '1px solid #E5E0D6' }}
    >
      {/* Grid lines */}
      <div className="absolute inset-0 grid-lines-bg pointer-events-none" />
      {/* Decorative text */}
      <div
        className="absolute right-0 bottom-0 select-none pointer-events-none"
        style={{
          fontSize: 'clamp(80px, 16vw, 240px)',
          fontWeight: 900,
          lineHeight: 0.85,
          color: 'rgba(26,26,26,0.03)',
          letterSpacing: '-0.06em',
        }}
      >
        CONTACT
      </div>
      <div className="container-xl relative z-10">
        <div className="overflow-hidden mb-5">
          <motion.p
            className="label-mono text-[#E8720A]"
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            Get In Touch
          </motion.p>
        </div>

        <div className="hero-headline text-foreground" style={{ fontSize: 'clamp(2.2rem, 5.5vw, 5rem)' }}>
          <div className="overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: '110%', skewY: 2 }}
              animate={{ y: '0%', skewY: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Contact Our
            </motion.span>
          </div>
          <div className="overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: '110%', skewY: 2 }}
              animate={{ y: '0%', skewY: 0 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-gradient-gold">Engineering</span> Team.
            </motion.span>
          </div>
        </div>

        <motion.p
          className="text-[#7A7368] text-base leading-relaxed max-w-xl mt-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Submit your inquiry below — whether it&apos;s a power quality audit, solar project, or switchgear procurement.
          Our team responds within 24 hours, Monday to Saturday.
        </motion.p>
      </div>
    </section>
  );
}