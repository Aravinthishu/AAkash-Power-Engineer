'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import AppImage from '@/components/ui/AppImage';

const words = ['Power', 'Quality,', 'Renewable', 'Energy', '&', 'High-Voltage', 'Infrastructure.'];

function RevealWord({ word, delay, className = '' }: {word: string;delay: number;className?: string;}) {
  return (
    <span className="inline-block overflow-hidden mr-[0.2em]">
      <motion.span
        className={`inline-block ${className}`}
        initial={{ y: '105%', skewY: 3 }}
        animate={{ y: '0%', skewY: 0 }}
        transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}>
        
        {word}
      </motion.span>
    </span>);

}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start']
  });

  const yParallax = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const scaleImage = useTransform(scrollYProgress, [0, 0.6], [1, 1.06]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const yContent = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const springY = useSpring(yParallax, { stiffness: 90, damping: 25 });

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-end pb-16 pt-24 overflow-hidden"
      style={{ background: '#FAFAF8' }}>
      
      {/* Grid lines background */}
      <div className="absolute inset-0 grid-lines-bg opacity-100 pointer-events-none" />

      {/* Large decorative number */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 select-none pointer-events-none"
        style={{
          fontSize: 'clamp(200px, 30vw, 420px)',
          fontWeight: 900,
          lineHeight: 1,
          color: 'rgba(26,26,26,0.035)',
          letterSpacing: '-0.06em',
          right: '-2%'
        }}>
        
        2004
      </div>

      {/* Ambient glow — orange */}
      <motion.div
        className="absolute pointer-events-none"
        style={{ width: 700, height: 700, top: '10%', right: '15%' }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}>
        
        <div style={{
          width: '100%', height: '100%',
          background: 'radial-gradient(circle, rgba(232,114,10,0.08) 0%, transparent 65%)',
          filter: 'blur(80px)'
        }} />
      </motion.div>

      <motion.div
        className="container-xl relative z-20 w-full"
        style={{ y: yContent, opacity: opacityHero }}>
        
        {/* Top label row */}
        <motion.div
          className="flex items-center gap-6 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}>
          
          <span className="tag-mono tag-gold flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#E8720A] rounded-full animate-pulse" />
            ISO 9001:2015 Certified
          </span>
          <span className="tag-mono tag-green">Est. 2004</span>
          <div className="hidden md:block h-px flex-1 max-w-[120px]" style={{ background: 'linear-gradient(90deg, #E5E0D6, transparent)' }} />
        </motion.div>

        {/* Main headline — massive editorial */}
        <div className="hero-headline text-foreground mb-8">
          <div className="flex flex-wrap items-baseline">
            <RevealWord word="Driving" delay={0.15} />
            <RevealWord word="Power" delay={0.22} className="text-gradient-gold" />
            <RevealWord word="Quality," delay={0.29} />
          </div>
          <div className="flex flex-wrap items-baseline">
            <RevealWord word="Renewable" delay={0.36} />
            <RevealWord word="Energy" delay={0.43} />
          </div>
          <div className="flex flex-wrap items-baseline">
            <span className="inline-block overflow-hidden mr-[0.2em]">
              <motion.span
                className="inline-block text-gradient-red"
                initial={{ y: '105%', skewY: 3 }}
                animate={{ y: '0%', skewY: 0 }}
                transition={{ duration: 0.85, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                
                &amp; High-Voltage
              </motion.span>
            </span>
            <RevealWord word="Infrastructure." delay={0.57} />
          </div>
        </div>

        {/* Bottom row — split layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          {/* Left: sub + CTAs */}
          <div className="lg:col-span-5 space-y-8">
            <motion.p
              className="text-[#7A7368] text-base leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.6 }}>
              
              OEM Manufacturer · Power Quality Consultant · Solar EPC & O&M Solutions Provider.
              Direct-factory technology from Madurai, Tamil Nadu.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.88, duration: 0.6 }}>
              
              <Link href="/contact" className="btn-secondary magnetic-btn">
                Request Power Audit
              </Link>
              <Link href="/products" className="btn-outline magnetic-btn">
                View Products
              </Link>
            </motion.div>

            {/* Stats row */}
            <motion.div
              className="flex items-center gap-8 pt-6 border-t border-[#E5E0D6]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0, duration: 0.7 }}>
              
              {[
              { value: '38+', label: 'Years Excellence' },
              { value: 'OEM', label: 'Direct Factory' },
              { value: 'ISO', label: '9001:2015' }]?.
              map((s, i) =>
              <motion.div
                key={s?.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 + i * 0.1, duration: 0.5 }}>
                
                  <p className="font-black text-foreground" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', letterSpacing: '-0.04em', lineHeight: 1 }}>
                    {s?.value}
                  </p>
                  <p className="label-mono text-[#7A7368] mt-1" style={{ fontSize: '8px' }}>
                    {s?.label}
                  </p>
                </motion.div>
              )}
            </motion.div>
          </div>

          {/* Right: hero image */}
          <motion.div
            className="lg:col-span-7 relative"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}>
            
            <div className="hero-image-frame glow-gold relative overflow-hidden" style={{ borderRadius: 0 }}>
              {/* Wipe reveal */}
              <motion.div
                className="absolute inset-0 z-20 pointer-events-none"
                style={{ background: '#FAFAF8', transformOrigin: 'left' }}
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: 1.3, delay: 0.5, ease: [0.77, 0, 0.175, 1] }} />
              

              <motion.div style={{ scale: scaleImage }}>
                <motion.div style={{ y: springY }}>
                  <AppImage
                    src="https://img.rocket.new/generatedImages/rocket_gen_img_193015bd6-1775632484968.png"
                    alt="Industrial electrical substation with high-voltage transformers and switchgear in a dark facility"
                    width={900}
                    height={560}
                    priority
                    className="w-full object-cover"
                    style={{ aspectRatio: '16/9', filter: 'contrast(1.05) saturate(0.95)' }} />
                  
                </motion.div>
              </motion.div>

              {/* Overlay */}
              <div
                className="absolute inset-0 z-10 pointer-events-none"
                style={{ background: 'linear-gradient(to right, rgba(255,255,255,0.35) 0%, transparent 50%, rgba(255,255,255,0.1) 100%)' }} />
              

              {/* Corner accents */}
              <span className="absolute top-0 left-0 w-8 h-8 border-t border-l border-[#E8720A]/50 z-20" />
              <span className="absolute top-0 right-0 w-8 h-8 border-t border-r border-[#E8720A]/50 z-20" />
              <span className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-[#E8720A]/50 z-20" />
              <span className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-[#E8720A]/50 z-20" />
            </div>

            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-5 -left-5 bg-[#FFFFFF] border border-[#E5E0D6] p-4 hidden md:block z-30 shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.6 }}>
              
              <p className="label-mono text-[#E8720A]" style={{ fontSize: '8px' }}>Technology</p>
              <p className="font-black text-foreground text-lg" style={{ letterSpacing: '-0.03em' }}>SiC-MOSFET</p>
              <p className="label-mono text-[#7A7368]" style={{ fontSize: '8px' }}>THDi &lt; 5%</p>
            </motion.div>

            <motion.div
              className="absolute -top-5 -right-5 bg-[#FFFFFF] border border-[#E5E0D6] p-4 hidden md:flex items-center gap-3 z-30 shadow-lg"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.0, duration: 0.6 }}>
              
              <div className="w-8 h-8 flex items-center justify-center" style={{ background: 'rgba(232,114,10,0.1)', border: '1px solid rgba(232,114,10,0.2)' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E8720A" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <div>
                <p className="label-mono text-[#E8720A]" style={{ fontSize: '8px' }}>ISO 9001:2015</p>
                <p className="label-mono text-[#7A7368]" style={{ fontSize: '7px' }}>UKAFC Accredited</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-8 flex items-center gap-3 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.6 }}
        style={{ opacity: opacityHero }}>
        
        <motion.div
          className="w-px h-10"
          style={{ background: 'linear-gradient(to bottom, #E8720A, transparent)' }}
          animate={{ scaleY: [0, 1, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }} />
        
        <span className="label-mono text-[#7A7368]" style={{ fontSize: '8px', writingMode: 'vertical-rl' }}>Scroll</span>
      </motion.div>
    </section>);

}