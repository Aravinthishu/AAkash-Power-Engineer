'use client';

import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const services = [
  {
    num: '01',
    tag: 'Solar EPC',
    title: 'Turnkey Solar & Hybrid BESS Projects',
    description: 'Complete design, supply, installation, testing, and commissioning of grid-tied and hybrid solar power plants. We handle everything from site survey to DISCOM synchronisation — DCR and Non-DCR compliant.',
    colLeft: [
      'Site survey, shadow analysis & yield estimation',
      'DCR & Non-DCR module procurement',
      'DISCOM synchronisation & net metering',
      'Government scheme compliance (PM-KUSUM, RESCO, CAPEX)',
    ],
    colRight: [
      'Grid-tied, off-grid & hybrid solar plant design',
      'Civil, structural & electrical installation',
      'BESS integration — LiFePO4, solar, grid & DG sync',
    ],
    badge: 'Turnkey project from survey to commissioning',
    accentColor: '#E8720A',
    accentRGB: '232,114,10',
  },
  {
    num: '02',
    tag: 'O&M',
    title: 'Operations & Maintenance Services',
    description: 'Comprehensive O&M contracts for solar power plants, substations, and active power quality installations. Preventive, corrective, and performance-monitoring services under one contract.',
    colLeft: [
      'Thermography, panel cleaning & inverter diagnostics',
      'Breakdown support & emergency response',
      'Annual Maintenance Contracts (AMC)',
      'APF / ASVG preventive maintenance & firmware updates',
    ],
    colRight: [
      'Relay calibration, testing & protection coordination',
      'Real-time remote telemetry & yield tracking',
      'Substation O&M — HT VCB, RMU, transformer maintenance',
    ],
    badge: 'AMC contracts with SLA-backed response times',
    accentColor: '#2563EB',
    accentRGB: '37,99,235',
  },
  {
    num: '03',
    tag: 'Power Quality Audit',
    title: 'Power Quality Audits & Diagnostics',
    description: 'On-site Class-A power quality measurements with full regulatory compliance reporting. Identify harmonics, power factor issues, neutral current, and transient spikes before they damage equipment or attract utility penalties.',
    colLeft: [
      'Class-A PQ analyser measurements (IEC 61000-4-30)',
      'Power factor, neutral current & unbalance analysis',
      'CEA, TNEB & IEEE 519 compliance reporting',
      'Pre & post-APF installation verification',
    ],
    colRight: [
      'THDv / THDi analysis up to 50th harmonic',
      'Transient & sag/swell event capture',
      'Actionable remediation recommendations',
    ],
    badge: 'Detailed PQ audit report with compliance status',
    accentColor: '#16A34A',
    accentRGB: '22,163,74',
  },
  {
    num: '04',
    tag: 'Substation Erection',
    title: 'HT/LT Substation Erection & Commissioning',
    description: 'Complete erection, testing, and commissioning of HT/LT substations — from civil foundation to energisation. Our team handles 11 kV and 33 kV substations for industrial and commercial clients.',
    colLeft: [
      '11 kV & 33 kV substation design & erection',
      'Protection relay setting & coordination',
      'DISCOM approval & energisation support',
      'Earth mat design & installation',
    ],
    colRight: [
      'HT VCB, RMU, transformer installation',
      'HT/LT cable laying, termination & testing',
      'LT panel, ACB & MCCB installation',
    ],
    badge: 'Turnkey substation from design to energisation',
    accentColor: '#E8720A',
    accentRGB: '232,114,10',
  },
];

function ServiceRow({ svc, index }: { svc: typeof services[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden"
      style={{
        background: '#FFFFFF',
        border: '1px solid #E5E0D6',
        borderLeft: `2px solid ${svc.accentColor}`,
      }}
    >
      {/* Hover fill */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 0% 0%, rgba(${svc.accentRGB},0.06) 0%, transparent 60%)` }}
        initial={{ opacity: 0 }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* Giant number watermark */}
      <motion.span
        className="absolute -top-2 left-6 select-none pointer-events-none font-black"
        style={{ fontSize: '110px', lineHeight: 1, color: `rgba(${svc.accentRGB},0.06)`, letterSpacing: '-0.06em' }}
        animate={{ color: hovered ? `rgba(${svc.accentRGB},0.12)` : `rgba(${svc.accentRGB},0.06)` }}
        transition={{ duration: 0.4 }}
      >
        {svc.num}
      </motion.span>

      <div className="relative z-10 p-8 lg:p-10">
        <motion.span
          className="label-mono inline-block px-2.5 py-1 mb-4"
          style={{
            fontSize: '8px',
            color: svc.accentColor,
            background: `rgba(${svc.accentRGB},0.08)`,
            border: `1px solid rgba(${svc.accentRGB},0.25)`,
          }}
        >
          {svc.tag}
        </motion.span>

        <h3
          className="text-2xl font-black tracking-tight mb-3 transition-colors duration-300"
          style={{ letterSpacing: '-0.03em', color: hovered ? svc.accentColor : 'var(--foreground)' }}
        >
          {svc.title}
        </h3>

        <p className="text-[#7A7368] text-sm leading-relaxed max-w-3xl mb-7">{svc.description}</p>

        <div className="grid md:grid-cols-2 gap-x-8 gap-y-2.5 mb-7">
          {[...svc.colLeft, ...svc.colRight].map((item, i) => (
            <motion.div
              key={item}
              className="flex items-start gap-2.5 text-sm text-[#7A7368]"
              initial={{ opacity: 0, x: -10 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.04, duration: 0.4 }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5"
                style={{ background: svc.accentColor }}
              />
              <span>{item}</span>
            </motion.div>
          ))}
        </div>

        <div
          className="inline-flex items-center gap-2 px-4 py-2.5"
          style={{
            background: `rgba(${svc.accentRGB},0.06)`,
            border: `1px solid rgba(${svc.accentRGB},0.2)`,
          }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={svc.accentColor} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span className="label-mono" style={{ fontSize: '9px', color: svc.accentColor }}>{svc.badge}</span>
        </div>
      </div>

      {/* Bottom progress bar on hover */}
      <motion.div
        className="absolute bottom-0 left-0 h-[2px]"
        style={{ background: svc.accentColor }}
        animate={{ width: hovered ? '100%' : '0%' }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />
    </motion.div>
  );
}

export default function ServiceDetail() {
  return (
    <section className="section-pad" style={{ background: '#FAFAF8' }}>
      <div className="container-xl">
        <div className="space-y-6">
          {services.map((svc, i) => (
            <ServiceRow key={svc.num} svc={svc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}