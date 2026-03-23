"use client";

import Link from 'next/link';
import { ShoppingCart, Menu, Search, X } from 'lucide-react';
import { useCart } from '@/hooks/use-cart';
import { useState } from 'react';
import { CartDrawer } from './CartDrawer';

export const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { items } = useCart();
  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-coffee-dark text-coffee-light border-b border-coffee-medium/20">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-coffee-light hover:text-coffee-gold transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          {/* Logo */}
          <Link href="/" className="text-2xl font-serif font-bold tracking-tight">
            CRAFT <span className="text-coffee-gold">&</span> BEAN
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium uppercase tracking-widest">
            <Link href="/shop" className="hover:text-coffee-gold transition-colors">Shop</Link>
            <Link href="/brew-guide" className="hover:text-coffee-gold transition-colors">Brew Guide</Link>
            <Link href="/subscriptions" className="hover:text-coffee-gold transition-colors">Subscriptions</Link>
            <Link href="/about" className="hover:text-coffee-gold transition-colors">About</Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="hidden md:flex text-coffee-light hover:text-coffee-gold transition-colors">
              <Search className="h-5 w-5" />
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative text-coffee-light hover:text-coffee-gold transition-colors"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center bg-coffee-gold text-coffee-dark border-2 border-coffee-dark rounded-full text-[10px] font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Content */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-coffee-dark/95 border-t border-coffee-medium/20 py-4 absolute w-full left-0 top-20 shadow-xl">
            <nav className="flex flex-col items-center gap-4 text-sm font-medium uppercase tracking-widest">
              <Link href="/shop" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-coffee-gold py-2 w-full text-center">Shop</Link>
              <Link href="/brew-guide" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-coffee-gold py-2 w-full text-center">Brew Guide</Link>
              <Link href="/subscriptions" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-coffee-gold py-2 w-full text-center">Subscriptions</Link>
              <Link href="/about" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-coffee-gold py-2 w-full text-center">About</Link>
            </nav>
          </div>
        )}
      </header>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};