'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const pathname = usePathname();

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY;
    setScrolled(scrollY > 40);
    const docHeight = document.documentElement?.scrollHeight - window.innerHeight;
    setScrollProgress(docHeight > 0 ? scrollY / docHeight : 0);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Scroll progress bar */}
      <div
        className="fixed top-0 left-0 h-px z-[9997]"
        style={{
          background: 'linear-gradient(90deg, #E8720A, #2563EB)',
          width: `${scrollProgress * 100}%`,
          transition: 'width 0.1s linear',
        }}
      />
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled
            ? 'bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E5E0D6]'
            : 'bg-transparent'
        }`}
        style={{ marginTop: '1px' }}
      >
        <div className="container-xl">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group magnetic-btn">
              <Image
                src="/images/logo.png"
                alt="Aakash Power Engineering Logo"
                width={50}
                height={50}
                className="object-contain"
                priority
              />
              <div className="flex flex-col leading-none">
                <span className="label-mono text-[#7A7368]" style={{ fontSize: '7px', letterSpacing: '0.3em' }}>
                  ENGINEERING · EST. 2004
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-10">
              {navLinks?.map((link, i) => {
                const isActive = pathname === link?.href;
                return (
                  <motion.div
                    key={link?.href}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
                  >
                    <Link
                      href={link?.href}
                      className={`label-mono text-[10px] transition-colors duration-200 relative group magnetic-btn ${
                        isActive ? 'text-[#E8720A]' : 'text-[#7A7368] hover:text-foreground'
                      }`}
                    >
                      {link?.label}
                      <span
                        className={`absolute -bottom-1 left-0 h-px bg-[#E8720A] transition-all duration-300 ${
                          isActive ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35, duration: 0.5 }}
              >
                <Link href="/contact" className="btn-secondary magnetic-btn" style={{ padding: '9px 20px', fontSize: '10px' }}>
                  Request Audit
                </Link>
              </motion.div>
            </div>

            {/* Hamburger */}
            <button
              className="lg:hidden flex flex-col gap-[5px] p-2 z-50"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              <motion.span
                className="block h-px bg-foreground"
                style={{ width: 22 }}
                animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.22 }}
              />
              <motion.span
                className="block h-px bg-foreground"
                style={{ width: 22 }}
                animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.18 }}
              />
              <motion.span
                className="block h-px bg-foreground"
                style={{ width: 22 }}
                animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.22 }}
              />
            </button>
          </div>
        </div>
      </header>
      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#FFFFFF] flex flex-col items-start justify-center px-8"
          >
            {/* Decorative number */}
            <div className="absolute top-8 right-8 label-mono text-[#F0EFEA]" style={{ fontSize: '80px', fontWeight: 900, lineHeight: 1 }}>
              MENU
            </div>
            <nav className="flex flex-col items-start gap-2 w-full">
              {navLinks?.map((link, i) => (
                <motion.div
                  key={link?.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: i * 0.06, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full border-b border-[#E5E0D6] py-5 flex items-center justify-between group"
                >
                  <Link
                    href={link?.href}
                    className="text-4xl font-black tracking-tight text-foreground hover:text-[#E8720A] transition-colors"
                    style={{ letterSpacing: '-0.03em' }}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link?.label}
                  </Link>
                  <span className="label-mono text-[#E5E0D6] group-hover:text-[#E8720A] transition-colors" style={{ fontSize: '10px' }}>
                    0{i + 1}
                  </span>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="mt-10"
            >
              <Link href="/contact" className="btn-secondary" onClick={() => setMenuOpen(false)}>
                Request Audit
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}