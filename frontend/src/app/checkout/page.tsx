"use client";

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AddressForm } from '@/components/AddressForm';
import { OrderSummary } from '@/components/OrderSummary';
import Link from 'next/link';
import { useCart } from '@/hooks/use-cart';
import { useEffect } from 'react';
import * as analytics from '@/lib/analytics';

export default function CheckoutPage() {
  const { items, totalAmount } = useCart();

  useEffect(() => {
    if (items.length > 0) {
      analytics.trackBeginCheckout(
        items.map(item => ({
          item_id: item.id,
          item_name: item.title,
          price: item.price / 100,
          quantity: item.quantity
        })),
        totalAmount / 100
      );
    }
  }, [items, totalAmount]);

  const handlePlaceOrder = () => {
    analytics.trackPurchase(
      `T_${Math.floor(Math.random() * 1000000)}`,
      items.map(item => ({
        item_id: item.id,
        item_name: item.title,
        price: item.price / 100,
        quantity: item.quantity
      })),
      totalAmount / 100
    );
    // Proceed with payment logic...
    alert("Order placed successfully! Check your email for confirmation.");
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow bg-coffee-light/20 py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="space-y-4">
              <h1 className="text-sm font-bold uppercase tracking-widest text-coffee-gold">Secure Checkout</h1>
              <h2 className="text-5xl md:text-6xl font-serif font-bold text-coffee-dark italic">Complete Your <span className="text-coffee-gold">Brew Order</span></h2>
            </div>
            <Link href="/shop" className="text-sm font-bold uppercase tracking-widest text-coffee-medium hover:text-coffee-gold transition-colors pb-2 border-b-2 border-coffee-light">
              ← Return to Shop
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-12">
              <AddressForm />
              
              <button 
                onClick={handlePlaceOrder}
                className="w-full h-16 bg-coffee-dark hover:bg-coffee-gold text-white text-xl font-bold tracking-widest transition-all shadow-2xl flex items-center justify-center gap-4 group"
              >
                PLACE ORDER
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>

            <OrderSummary />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}