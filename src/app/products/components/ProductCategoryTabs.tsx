'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import productsData from '@/data/products.json';
import ProductCard from './ProductCard';

type TagColor = 'blue' | 'red' | 'green';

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

interface Category {
  id: string;
  label: string;
  code: string;
  description: string;
  products: Product[];
}

const tagAccent: Record<TagColor, { color: string; rgb: string }> = {
  blue: { color: '#E8720A', rgb: '232,114,10' },
  red: { color: '#2563EB', rgb: '37,99,235' },
  green: { color: '#16A34A', rgb: '22,163,74' },
};

export default function ProductCategoryTabs() {
  const categories: Category[] = productsData.categories as Category[];
  const [activeTab, setActiveTab] = useState(categories[0].id);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeCategory = categories.find((c) => c.id === activeTab) || categories[0];

  // Uniform grid — every card same width, wraps naturally regardless of category size
  const gridProducts = activeCategory.products.map((p) => ({ ...p, colSpan: 'md:col-span-1' }));

  return (
    <section className="section-pad" style={{ background: '#FFFFFF' }} ref={containerRef}>
      <div className="container-xl">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-0 mb-12 border border-[#E5E0D6] overflow-hidden">
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`relative px-6 py-4 label-mono text-[10px] transition-colors duration-200 flex items-center gap-2 border-r border-[#E5E0D6] last:border-r-0 ${
                activeTab === cat.id
                  ? 'text-white bg-[#E8720A]'
                  : 'text-[#7A7368] hover:text-foreground bg-transparent hover:bg-[#FAFAF8]'
              }`}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15 }}
            >
              <span className={activeTab === cat.id ? 'text-white/60' : 'text-[#9A9184]'} style={{ fontSize: '9px' }}>
                {cat.code}
              </span>
              {cat.label}
            </motion.button>
          ))}
        </div>

        {/* Category description */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + '-desc'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mb-10 flex items-start gap-4"
          >
            <span className="w-1 h-full min-h-[40px] bg-[#E8720A] flex-shrink-0 mt-1" style={{ width: 2 }} />
            <p className="text-[#7A7368] text-base leading-relaxed">{activeCategory.description}</p>
          </motion.div>
        </AnimatePresence>

        {/* Product Grid — uniform 3-column, wraps to as many rows as needed */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + '-grid'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid md:grid-cols-3 gap-px bg-[#E5E0D6] border border-[#E5E0D6]"
          >
            {gridProducts.map((product, i) => {
              const accent = tagAccent[(product.tagColor as TagColor)] || tagAccent.blue;
              return <ProductCard key={product.id} product={product} accent={accent} index={i} />;
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}