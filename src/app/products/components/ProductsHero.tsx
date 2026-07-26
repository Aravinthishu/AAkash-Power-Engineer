'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function ProductsHero() {
  return (
    <section
      className="relative pt-36 pb-20 overflow-hidden"
      style={{ background: '#FFFFFF', borderBottom: '1px solid #E5E0D6' }}
    >
      {/* Grid lines */}
      <div className="absolute inset-0 grid-lines-bg pointer-events-none" />
      {/* Decorative large text */}
      <div
        className="absolute right-0 bottom-0 select-none pointer-events-none"
        style={{
          fontSize: 'clamp(100px, 18vw, 280px)',
          fontWeight: 900,
          lineHeight: 0.85,
          color: 'rgba(26,26,26,0.03)',
          letterSpacing: '-0.06em',
        }}
      >
        OEM
      </div>
      {/* Orange glow */}
      <div
        className="absolute top-0 left-0 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(232,114,10,0.08) 0%, transparent 70%)', filter: 'blur(80px)' }}
      />
      <div className="container-xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl"
        >
          <div className="overflow-hidden mb-5">
            <motion.p
              className="label-mono text-[#E8720A]"
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              OEM Product Catalogue
            </motion.p>
          </div>

          <div className="hero-headline text-foreground">
            <div className="overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '110%', skewY: 2 }}
                animate={{ y: '0%', skewY: 0 }}
                transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                Precision-Engineered
              </motion.span>
            </div>
            <div className="overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '110%', skewY: 2 }}
                animate={{ y: '0%', skewY: 0 }}
                transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="text-gradient-gold">Power Products</span>
              </motion.span>
            </div>
            <div className="overflow-hidden">
              <motion.span
                className="block text-gradient-red"
                initial={{ y: '110%', skewY: 2 }}
                animate={{ y: '0%', skewY: 0 }}
                transition={{ duration: 0.85, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
              >
                Since 2004.
              </motion.span>
            </div>
          </div>

          <motion.p
            className="text-[#7A7368] text-base leading-relaxed max-w-2xl mt-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
          >
            Four categories, twelve product lines — all designed, manufactured, and quality-tested in-house at our
            ISO 9001:2015 certified OEM facility in Thirumangalam, Madurai.
          </motion.p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="mt-12 pt-8 border-t border-[#E5E0D6] grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { v: '4', l: 'Product Categories' },
            { v: '12+', l: 'OEM Product Lines' },
            { v: 'SiC-MOSFET', l: 'Core Technology' },
            { v: 'THDi < 5%', l: 'APF Performance' },
          ]?.map((s, i) => (
            <motion.div
              key={s?.l}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.08, duration: 0.5 }}
            >
              <p className="font-black text-foreground text-2xl text-gradient-gold" style={{ letterSpacing: '-0.04em' }}>{s?.v}</p>
              <p className="label-mono text-[#7A7368] mt-1" style={{ fontSize: '8px' }}>{s?.l}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}