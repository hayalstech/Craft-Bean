"use client";

import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';

export const CartSummary = () => {
  const { totalAmount } = useCart();
  const subtotal = (totalAmount / 100).toFixed(2);
  const shipping = totalAmount > 5000 ? 0 : 500; // Free over $50
  const total = (totalAmount / 100 + shipping / 100).toFixed(2);

  return (
    <div className="pt-6 border-t border-coffee-medium/20 space-y-4">
      <div className="flex justify-between text-coffee-dark font-medium">
        <span>Subtotal</span>
        <span className="font-mono">${subtotal}</span>
      </div>
      <div className="flex justify-between text-coffee-medium text-xs uppercase tracking-widest">
        <span>Shipping</span>
        <span className="font-mono">{shipping === 0 ? 'FREE' : `$${(shipping / 100).toFixed(2)}`}</span>
      </div>
      <p className="text-[10px] text-coffee-medium uppercase tracking-tighter">Shipping & taxes calculated at checkout</p>
      
      <div className="pt-4 flex justify-between items-center text-xl font-serif font-bold text-coffee-dark">
        <span>Total</span>
        <span className="font-mono">${total}</span>
      </div>

      <button 
        className="w-full h-14 bg-coffee-dark hover:bg-coffee-gold text-white text-lg font-bold tracking-widest transition-all shadow-xl"
        onClick={() => window.location.href = '/checkout'}
      >
        CHECKOUT
      </button>
    </div>
  );
};