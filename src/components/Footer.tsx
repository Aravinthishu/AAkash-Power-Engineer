'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const productLinks = [
  'Active Power Filters (APF)',
  'ASVG / SVG',
  'Solar Inverters & BESS',
  'HT VCB & RMU',
  'ACB & MCCB',
  'Transformers',
];

const companyLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
];

const ecosystemEntities = [
  { name: 'Aakash Power Engineering', tagline: 'OEM Manufacturing & Solar EPC' },
  { name: 'AAKSIS Connect', tagline: 'Channel Distribution & Logistics' },
  { name: 'AAKSIS NXT', tagline: 'Consultancy & Next-Gen Solutions' },
];

export default function Footer() {
  return (
    <footer className="bg-[#FAFAF8] border-t border-[#E5E0D6] relative overflow-hidden">
      {/* Top accent line */}
      <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, #E8720A 30%, #2563EB 70%, transparent)' }} />

      <div className="container-xl py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt="Aakash Power Engineering Logo"
                width={60}
                height={60}
                className="object-contain"
                priority
              />
              <div>
                {/* <p className="font-black text-2xl text-foreground tracking-tight" style={{ letterSpacing: '-0.03em' }}>
                  AAKASH<span className="text-gradient-gold"> POWER</span>
                </p> */}
                <p className="label-mono text-[#7A7368] mt-1" style={{ fontSize: '8px', letterSpacing: '0.3em' }}>
                  ENGINEERING · EST. 2004
                </p>
              </div>
            </div>
            <p className="text-[#7A7368] text-sm leading-relaxed max-w-xs">
              ISO 9001:2015 Certified OEM Manufacturer of Power Quality, Solar &amp; High-Voltage Electrical Equipment since 2004.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#E8720A" strokeWidth="2" className="mt-0.5 flex-shrink-0">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <p className="text-[#7A7368] text-sm leading-relaxed">
                  68, Arumugam North Street 2, Thirumangalam, Madurai District, Tamil Nadu - 625706
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#E8720A" strokeWidth="2" className="flex-shrink-0">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <p className="text-[#7A7368] text-sm">Mon - Sat: 9:00 AM - 6:30 PM IST</p>
              </div>
              <div className="flex items-center gap-2.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#E8720A" strokeWidth="2" className="flex-shrink-0">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <a href="http://www.aaksispower.com" target="_blank" rel="noopener noreferrer" className="text-[#7A7368] hover:text-[#E8720A] transition-colors text-sm">
                  www.aaksispower.com
                </a>
              </div>
            </div>
          </div>

          {/* Products */}
          <div className="md:col-span-3 md:col-start-5">
            <p className="label-mono text-[#E8720A] mb-6" style={{ fontSize: '9px' }}>Products</p>
            <ul className="space-y-3">
              {productLinks?.map((label) => (
                <li key={label}>
                  <Link
                    href="/products"
                    className="text-[#7A7368] hover:text-foreground transition-colors text-sm font-medium"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2 md:col-start-8">
            <p className="label-mono text-[#E8720A] mb-6" style={{ fontSize: '9px' }}>Company</p>
            <ul className="space-y-3">
              {companyLinks?.map((link) => (
                <li key={link?.href}>
                  <Link
                    href={link?.href}
                    className="text-[#7A7368] hover:text-foreground transition-colors text-sm font-medium"
                  >
                    {link?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Certification + Ecosystem */}
          <div className="md:col-span-3 md:col-start-10 space-y-8">
            <div>
              <p className="label-mono text-[#E8720A] mb-4" style={{ fontSize: '9px' }}>Certification</p>
              <div
                className="p-4 relative"
                style={{ background: '#FFFFFF', border: '1px solid #E5E0D6' }}
              >
                <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, #E8720A, transparent)' }} />
                <p className="font-bold text-foreground text-sm mb-1">ISO 9001:2015 Certified</p>
                <p className="text-[#7A7368] text-xs leading-relaxed">
                  Cert No: INQ/AN-18854/125905/0225
                </p>
                <p className="text-[#9A9184] text-xs leading-relaxed mt-0.5">
                  Accredited by UKAFC / Ocean Standard
                </p>
              </div>
            </div>

            <div>
              <p className="label-mono text-[#E8720A] mb-4" style={{ fontSize: '9px' }}>AAKSIS Ecosystem</p>
              <div className="space-y-3.5">
                {ecosystemEntities?.map((e) => (
                  <div key={e?.name}>
                    <p className="font-bold text-foreground text-sm">{e?.name}</p>
                    <p className="text-[#9A9184] text-xs mt-0.5">{e?.tagline}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-[#E5E0D6] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="label-mono text-[#9A9184]" style={{ fontSize: '9px' }}>
            © 2026 Aakash Power Engineering. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="label-mono text-[#9A9184]" style={{ fontSize: '9px' }}>
              Developed by
            </span>
            <a
              href="https://www.linkedin.com/in/aravinthan-sedhuraman-2407ba271"
              target="_blank"
              rel="noopener noreferrer"
              className="label-mono text-[#E8720A] hover:text-[#2563EB] transition-colors"
              style={{ fontSize: '9px', fontWeight: '600' }}
            >
              Aravinthan Sedhuraman
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}