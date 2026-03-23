"use client";

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductGrid } from '@/components/ProductGrid';
import { getProducts, Product } from '@/lib/medusa';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-coffee-dark text-coffee-light">
          <Image
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&w=1600&q=75"
            alt="Premium coffee beans roasting"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="relative z-10 container mx-auto px-4 text-center space-y-8">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tighter max-w-5xl mx-auto leading-tight"
            >
              Small Batch <span className="text-coffee-gold italic">Roasting</span>, Big Coffee <span className="text-coffee-gold italic">Heart</span>.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl text-coffee-light/90 max-w-2xl mx-auto font-medium tracking-wide"
            >
              Ethically sourced, masterfully roasted, and delivered fresh to your door. Experience the craft of premium coffee.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
            >
              <Link 
                href="/shop" 
                className="bg-coffee-gold text-coffee-dark px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-white transition-all shadow-xl"
              >
                Shop All Coffee
              </Link>
              <Link 
                href="/subscriptions" 
                className="bg-transparent border-2 border-coffee-light text-coffee-light px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-coffee-light hover:text-coffee-dark transition-all"
              >
                Coffee Subscriptions
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="space-y-4">
                <h2 className="text-sm font-bold uppercase tracking-widest text-coffee-gold">The Collection</h2>
                <h3 className="text-4xl md:text-5xl font-serif font-bold text-coffee-dark">Our Seasonal <span className="italic">Favorites</span></h3>
              </div>
              <Link href="/shop" className="text-sm font-bold uppercase tracking-widest text-coffee-medium hover:text-coffee-gold transition-colors pb-2 border-b-2 border-coffee-light">
                View Entire Shop →
              </Link>
            </div>
            
            <ProductGrid products={products.slice(0, 4)} />
          </div>
        </section>

        {/* Brew Guide Promo */}
        <section className="py-24 bg-coffee-light">
          <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex-1 relative aspect-square w-full max-w-xl"
            >
              <Image 
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&w=800&q=75"
                alt="Coffee brewing process"
                fill
                className="object-cover rounded-sm shadow-2xl"
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex-1 space-y-8 text-center lg:text-left"
            >
              <h2 className="text-sm font-bold uppercase tracking-widest text-coffee-medium">Master Your Brew</h2>
              <h3 className="text-4xl md:text-6xl font-serif font-bold text-coffee-dark leading-tight">
                Better Coffee Starts with a <span className="text-coffee-medium italic">Better Method</span>.
              </h3>
              <p className="text-lg text-coffee-medium leading-relaxed">
                Whether you're a pour-over perfectionist or a morning espresso enthusiast, our brew guides help you extract every note of flavor from our beans.
              </p>
              <Link 
                href="/brew-guide" 
                className="inline-block bg-coffee-dark text-white px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-coffee-gold transition-all"
              >
                Explore Brew Guides
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Features / Value Prop */}
        <section className="py-24 bg-coffee-dark text-coffee-light border-y border-coffee-medium/20">
          <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
            {[
              { id: "01", title: "Direct Trade", desc: "We work directly with farmers to ensure fair pay and sustainable growing practices." },
              { id: "02", title: "Freshly Roasted", desc: "Small-batch roasted in Seattle and shipped within 48 hours for maximum freshness." },
              { id: "03", title: "Free Shipping", desc: "Enjoy free standard shipping on all orders over $50 or on any coffee subscription." }
            ].map((feature, i) => (
              <motion.div 
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="space-y-4"
              >
                <div className="h-12 w-12 bg-coffee-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-coffee-dark text-xl font-bold">{feature.id}</span>
                </div>
                <h4 className="text-lg font-serif font-bold uppercase tracking-widest text-coffee-gold">{feature.title}</h4>
                <p className="text-sm text-coffee-medium leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}