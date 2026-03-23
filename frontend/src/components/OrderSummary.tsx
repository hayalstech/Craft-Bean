"use client";

import { useCart } from '@/hooks/use-cart';

export const OrderSummary = () => {
  const { items, totalAmount } = useCart();
  const subtotal = (totalAmount / 100).toFixed(2);
  const shipping = totalAmount > 5000 ? 0 : 500;
  const total = (totalAmount / 100 + shipping / 100).toFixed(2);

  return (
    <div className="bg-white p-8 border border-coffee-medium/10 rounded-sm space-y-6 h-fit sticky top-24">
      <h2 className="text-2xl font-serif font-bold text-coffee-dark uppercase tracking-widest">Order Summary</h2>
      
      <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
        {items.map((item) => (
          <div key={`${item.id}-${item.variantTitle}`} className="flex justify-between gap-4 text-sm">
            <div className="flex gap-3">
              <span className="text-coffee-medium font-mono">{item.quantity}x</span>
              <div>
                <p className="font-bold text-coffee-dark">{item.title}</p>
                <p className="text-[10px] text-coffee-medium uppercase">{item.variantTitle}</p>
              </div>
            </div>
            <p className="font-mono">${(item.price * item.quantity / 100).toFixed(2)}</p>
          </div>
        ))}
      </div>

      <div className="pt-6 border-t border-coffee-medium/10 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-coffee-medium uppercase tracking-widest">Subtotal</span>
          <span className="font-mono text-coffee-dark">${subtotal}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-coffee-medium uppercase tracking-widest">Shipping</span>
          <span className="font-mono text-coffee-dark">{shipping === 0 ? 'FREE' : `$${(shipping / 100).toFixed(2)}`}</span>
        </div>
        <div className="pt-4 flex justify-between items-center text-xl font-serif font-bold text-coffee-dark">
          <span>Total</span>
          <span className="font-mono text-coffee-gold">${total}</span>
        </div>
      </div>
    </div>
  );
};