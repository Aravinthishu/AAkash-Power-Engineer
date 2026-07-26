import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductsHero from '@/app/products/components/ProductsHero';
import ProductCategoryTabs from '@/app/products/components/ProductCategoryTabs';
import ProductsCta from '@/app/products/components/ProductsCta';

export default function ProductsPage() {
  return (
    <main className="bg-background min-h-screen">
      <Header />
      <ProductsHero />
      <ProductCategoryTabs />
      <ProductsCta />
      <Footer />
    </main>
  );
}