'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import ContactForm from './ContactForm';

const contactDetails = [
  {
    label: 'Company',
    value: 'Aakash Power Engineering',
  },
  {
    label: 'Address',
    value: '68, Arumugam North Street 2, Thirumangalam, Madurai District, Tamil Nadu – 625706',
  },
  {
    label: 'Website',
    value: 'www.aaksispower.com',
  },
  {
    label: 'Business Hours',
    value: 'Monday – Saturday: 9:00 AM – 6:30 PM IST',
  },
];

const certBadges = [
  { label: 'ISO 9001:2015', sub: 'Certified' },
  { label: 'UKAFC', sub: 'Accredited' },
  { label: 'Est. 2004', sub: 'Thirumangalam' },
];

export default function ContactLayout() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="section-pad" style={{ background: '#FAFAF8' }} ref={ref}>
      <div className="container-xl">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Company Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:col-span-4 flex flex-col gap-6"
          >
            {/* Contact details */}
            <div className="p-6 space-y-5 relative" style={{ background: '#FFFFFF', border: '1px solid #E5E0D6' }}>
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, #E8720A, transparent)' }} />
              <p className="label-mono text-[#E8720A]" style={{ fontSize: '9px' }}>Company Information</p>
              {contactDetails?.map((d, i) => (
                <motion.div
                  key={d?.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="border-b border-[#E5E0D6] pb-4 last:border-0 last:pb-0"
                >
                  <p className="label-mono text-[#9A9184] mb-1" style={{ fontSize: '7px' }}>{d?.label}</p>
                  <p className="text-foreground text-sm font-medium leading-relaxed">{d?.value}</p>
                </motion.div>
              ))}
            </div>

            {/* Cert badges */}
            <div className="p-6 space-y-0 relative" style={{ background: '#FFFFFF', border: '1px solid #E5E0D6' }}>
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, #2563EB, transparent)' }} />
              <p className="label-mono text-[#E8720A] mb-4" style={{ fontSize: '9px' }}>Certifications</p>
              {certBadges?.map((b) => (
                <div key={b?.label} className="flex items-center justify-between py-3 border-b border-[#E5E0D6] last:border-0">
                  <p className="font-bold text-foreground text-sm">{b?.label}</p>
                  <span
                    className="label-mono px-2 py-1"
                    style={{ fontSize: '7px', color: '#E8720A', background: 'rgba(232,114,10,0.08)', border: '1px solid rgba(232,114,10,0.2)' }}
                  >
                    {b?.sub}
                  </span>
                </div>
              ))}
            </div>

            {/* Inquiry types */}
            <div className="p-6 relative" style={{ background: '#FFFFFF', border: '1px solid #E5E0D6' }}>
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, #16A34A, transparent)' }} />
              <p className="label-mono text-[#E8720A] mb-4" style={{ fontSize: '9px' }}>We Handle</p>
              <ul className="space-y-2">
                {[
                  'Turnkey Solar Projects (DCR/Non-DCR)',
                  'Hybrid BESS & Solar Inverters',
                  'Active Power Filters (APF/ASVG)',
                  'HT VCB / RMU / Switchgear',
                  'Isolation & K-Factor Transformers',
                  'Power Quality & Energy Audits',
                  'O&M Services',
                ]?.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-[#7A7368]">
                    <span className="w-1 h-1 bg-[#E8720A] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="lg:col-span-8"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}