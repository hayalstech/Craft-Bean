"use client";

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductGrid } from '@/components/ProductGrid';
import { getProducts, Product } from '@/lib/medusa';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="py-24 bg-coffee-light">
          <div className="container mx-auto px-4 text-center space-y-8">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm font-bold uppercase tracking-widest text-coffee-medium"
            >
              The Collection
            </motion.h1>
            <motion.h2 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-serif font-bold text-coffee-dark"
            >
              All <span className="italic">Coffees</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-coffee-medium max-w-2xl mx-auto leading-relaxed"
            >
              Discover our full range of small-batch roasted coffees, from single origin gems to masterfully crafted blends.
            </motion.p>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-coffee-gold">Our Selection</h3>
                <h4 className="text-4xl font-serif font-bold text-coffee-dark">Explore Our <span className="italic">Roasts</span></h4>
              </div>
            </div>
            
            <ProductGrid products={products} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}