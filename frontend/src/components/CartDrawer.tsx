"use client";

import { useCart } from '@/hooks/use-cart';
import { CartItem } from './CartItem';
import { CartSummary } from './CartSummary';
import { X } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer = ({ isOpen, onClose }: CartDrawerProps) => {
  const { items } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-sm transition-opacity">
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="relative w-screen max-w-md pointer-events-auto bg-coffee-light border-l border-coffee-medium/20 shadow-2xl flex flex-col transform transition-transform duration-300 translate-x-0">
          <div className="flex-1 flex flex-col p-8 overflow-y-auto">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-3xl font-serif font-bold text-coffee-dark uppercase tracking-widest">Your Cart</h2>
              <button 
                onClick={onClose}
                className="p-2 text-coffee-medium hover:text-coffee-dark transition-colors"
                aria-label="Close cart"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
                <p className="text-lg text-coffee-medium">Your cart is currently empty.</p>
                <button 
                  onClick={onClose}
                  className="bg-coffee-dark text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-coffee-gold transition-all"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="flex-1 flex flex-col space-y-6">
                <div className="flex-1 overflow-y-auto pr-2 space-y-6">
                  {items.map((item) => (
                    <CartItem key={`${item.id}-${item.variantTitle}`} item={item} />
                  ))}
                </div>
                <CartSummary />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};