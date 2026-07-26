'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

interface ProductImage {
  src: string;
  alt: string;
}

interface ProductSpec {
  label: string;
  value: string;
}

interface Product {
  id: string;
  name: string;
  shortName: string;
  code: string;
  tag: string;
  tagColor: string;
  description: string;
  specs: ProductSpec[];
  applications?: string;
  images: ProductImage[];
}

interface Props {
  product: Product & { colSpan: string };
  accent: { color: string; rgb: string };
  index: number;
}

export default function ProductCard({ product, accent, index }: Props) {
  const [imgIdx, setImgIdx] = useState(0);
  const images = product.images?.length ? product.images : [];
  const hasMultiple = images.length > 1;

  const next = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setImgIdx((i) => (i + 1) % images.length);
  };

  const prev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setImgIdx((i) => (i - 1 + images.length) % images.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`${product.colSpan} group flex flex-col relative overflow-hidden`}
      style={{ background: '#FFFFFF' }}
    >
      {/* Top accent line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px z-10"
        style={{ background: accent.color, transformOrigin: 'left' }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: index * 0.07 + 0.3, duration: 0.7 }}
      />

      {/* Hover fill */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 50% 100%, rgba(${accent.rgb},0.05) 0%, transparent 65%)` }}
      />

      {/* Image carousel */}
      <div
        className="relative overflow-hidden"
        style={{ aspectRatio: '4/3', background: '#F0EFEA' }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={imgIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            {images.length > 0 && (
              <Image
                src={images[imgIdx].src}
                alt={images[imgIdx].alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain p-4"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Tag + code badge */}
        <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
          <span
            className="label-mono px-2 py-1"
            style={{
              fontSize: '7px',
              color: accent.color,
              background: `rgba(${accent.rgb},0.12)`,
              border: `1px solid rgba(${accent.rgb},0.3)`,
            }}
          >
            {product.tag}
          </span>
          <span
            className="label-mono px-2 py-1"
            style={{ fontSize: '8px', color: '#7A7368', background: 'rgba(255,255,255,0.85)' }}
          >
            {product.code}
          </span>
        </div>

        {/* Carousel arrows — only if more than one image */}
        {hasMultiple && (
          <>
            <button
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: 'rgba(255,255,255,0.9)', border: '1px solid #E5E0D6' }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="2.5">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              onClick={next}
              aria-label="Next image"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: 'rgba(255,255,255,0.9)', border: '1px solid #E5E0D6' }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="2.5">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>

            {/* Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setImgIdx(i);
                  }}
                  aria-label={`Show image ${i + 1}`}
                  className="transition-all duration-250"
                  style={{
                    width: i === imgIdx ? 14 : 5,
                    height: 5,
                    background: i === imgIdx ? accent.color : 'rgba(26,26,26,0.25)',
                  }}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Content */}
      <div className="p-6 lg:p-8 flex flex-col gap-4 flex-1 relative z-10">
        <div>
          <h3
            className="text-lg font-black text-foreground tracking-tight leading-tight mb-2 group-hover:text-[#E8720A] transition-colors duration-300"
            style={{ letterSpacing: '-0.02em' }}
          >
            {product.name}
          </h3>
          <p className="text-[#7A7368] text-sm leading-relaxed">{product.description}</p>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-2 gap-2 mt-auto">
          {product.specs.map((spec) => (
            <div key={spec.label} className="p-3" style={{ background: '#FAFAF8', border: '1px solid #E5E0D6' }}>
              <p className="label-mono text-[#9A9184] mb-1" style={{ fontSize: '7px' }}>{spec.label}</p>
              <p className="font-bold text-foreground text-xs">{spec.value}</p>
            </div>
          ))}
        </div>

        {/* Applications, if present */}
        {product.applications && (
          <p className="text-xs text-[#7A7368]">
            <span className="font-semibold text-foreground">Applications: </span>
            {product.applications}
          </p>
        )}

        {/* CTA */}
        <Link
          href="/contact"
          className="label-mono flex items-center gap-2 mt-2 transition-colors duration-200"
          style={{ color: accent.color, fontSize: '9px' }}
        >
          Request Quotation →
        </Link>
      </div>
    </motion.div>
  );
}