'use client';

import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import AppImage from '@/components/ui/AppImage';

const certDetails = [
{ label: 'Cert No.', value: 'INQ/AN-18854/125905/0225' },
{ label: 'Accreditation', value: 'UKAFC / Ocean Standard' },
{ label: 'Standard', value: 'ISO 9001:2015' },
{ label: 'Scope', value: 'OEM Manufacturing, Power Quality, Solar EPC, O&M' }];


const milestones = [
{ year: '2004', event: 'Founded in Thirumangalam, Madurai — power quality consultancy begins' },
{ year: '2010', event: 'OEM manufacturing facility established — first APF product line' },
{ year: '2017', event: 'Solar EPC division launched — turnkey BESS projects' },
{ year: '2022', event: 'ISO 9001:2015 certification awarded by UKAFC / Ocean Standard' },
{ year: '2025', event: 'SiC-MOSFET APF/ASVG range launched — THDi < 5% achieved' }];


export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-60px' });
  const headerInView = useInView(headerRef, { once: true, margin: '-60px' });
  const imageInView = useInView(imageRef, { once: true, margin: '-80px' });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const imageParallax = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <section id="about" className="section-pad relative overflow-hidden" style={{ background: '#FAFAF8' }} ref={sectionRef}>
      {/* Stripe background */}
      <div className="absolute inset-0 stripe-bg pointer-events-none opacity-100" />
      <div className="container-xl relative z-10">
        {/* Section label */}
        <div ref={headerRef} className="mb-16">
          <div className="overflow-hidden mb-4">
            <motion.p
              className="label-mono text-[#E8720A]"
              initial={{ y: '100%' }}
              animate={headerInView ? { y: '0%' } : {}}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
              
              About Us
            </motion.p>
          </div>
          <div className="section-headline text-foreground">
            <div className="overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '110%', skewY: 2 }}
                animate={headerInView ? { y: '0%', skewY: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}>
                
                38+ Years of
              </motion.span>
            </div>
            <div className="overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '110%', skewY: 2 }}
                animate={headerInView ? { y: '0%', skewY: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}>
                
                <span className="text-gradient-gold">Field Excellence.</span>
              </motion.span>
            </div>
          </div>
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: image + cert */}
          <div ref={imageRef} className="space-y-6">
            {/* Image */}
            <div className="relative overflow-hidden" style={{ border: '1px solid #E5E0D6' }}>
              {/* Wipe reveal */}
              <motion.div
                className="absolute inset-0 z-20 pointer-events-none"
                style={{ background: '#FAFAF8', transformOrigin: 'left' }}
                initial={{ scaleX: 1 }}
                animate={imageInView ? { scaleX: 0 } : {}}
                transition={{ duration: 1.2, delay: 0.2, ease: [0.77, 0, 0.175, 1] }} />
              
              <motion.div style={{ y: imageParallax }}>
                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_1577be26e-1784744069881.png"
                  alt="Aakash Power Engineering manufacturing facility with electrical equipment and solar infrastructure"
                  width={700}
                  height={460}
                  className="w-full object-cover"
                  style={{ aspectRatio: '3/2', filter: 'contrast(1.05) saturate(0.95)' }} />
                
              </motion.div>
              {/* Corner accents */}
              <span className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#E8720A]/60 z-30" />
              <span className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[#E8720A]/60 z-30" />
            </div>

            {/* ISO cert card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="border border-[#E5E0D6] p-6 relative"
              style={{ background: '#FFFFFF' }}>
              
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, #E8720A, transparent)' }} />
              <p className="label-mono text-[#E8720A] mb-4" style={{ fontSize: '9px' }}>ISO 9001:2015 Certification</p>
              <div className="grid grid-cols-2 gap-4">
                {certDetails?.map((c) =>
                <div key={c?.label}>
                    <p className="label-mono text-[#9A9184] mb-1" style={{ fontSize: '8px' }}>{c?.label}</p>
                    <p className="text-foreground text-xs font-semibold">{c?.value}</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right: text + milestones */}
          <div className="space-y-10">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="text-[#7A7368] text-base leading-relaxed">
              
              Aakash Power Engineering was founded in 2004 in Thirumangalam, Madurai with a singular focus:
              delivering precision power quality solutions and high-voltage infrastructure to Indian industry.
              Today, as an ISO 9001:2015 certified OEM manufacturer, we cover the complete engineering scope —
              in-house R&amp;D, OEM manufacturing, power quality auditing, solar EPC, and O&amp;M services.
            </motion.p>

            {/* Milestones — horizontal timeline */}
            <div>
              <p className="label-mono text-[#E8720A] mb-6" style={{ fontSize: '9px' }}>Timeline</p>
              <div className="space-y-0 border-t border-[#E5E0D6]">
                {milestones?.map((m, i) =>
                <motion.div
                  key={m?.year}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  className="border-b border-[#E5E0D6] py-4 grid grid-cols-12 gap-4 items-start group">
                  
                    <span className="col-span-2 label-mono text-[#E8720A] group-hover:text-[#2563EB] transition-colors" style={{ fontSize: '10px' }}>
                      {m?.year}
                    </span>
                    <p className="col-span-10 text-[#7A7368] text-sm group-hover:text-foreground transition-colors duration-300">
                      {m?.event}
                    </p>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

}