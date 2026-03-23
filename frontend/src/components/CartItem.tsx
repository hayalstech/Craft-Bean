"use client";

import Image from 'next/image';
import { Minus, Plus, X } from 'lucide-react';
import { useCart } from '@/hooks/use-cart';

interface CartItemProps {
  item: {
    id: string;
    title: string;
    handle: string;
    thumbnail: string;
    variantTitle: string;
    price: number;
    quantity: number;
  };
}

export const CartItem = ({ item }: CartItemProps) => {
  const { updateQuantity, removeItem } = useCart();
  const price = (item.price / 100).toFixed(2);

  return (
    <div className="flex gap-4 py-4 border-b border-coffee-medium/10">
      <div className="relative aspect-square w-20 bg-coffee-light rounded-sm overflow-hidden">
        <Image src={item.thumbnail} alt={item.title} fill className="object-cover" />
      </div>
      
      <div className="flex-1 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="text-sm font-serif font-bold text-coffee-dark">{item.title}</h4>
            <p className="text-[10px] text-coffee-medium uppercase tracking-widest">{item.variantTitle}</p>
          </div>
          <button 
            onClick={() => removeItem(item.id, item.variantTitle)}
            className="text-coffee-medium hover:text-coffee-dark transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex justify-between items-end pt-2">
          <div className="flex items-center border border-coffee-medium/30 rounded-sm">
            <button 
              onClick={() => updateQuantity(item.id, item.variantTitle, item.quantity - 1)}
              className="p-1 hover:bg-coffee-light transition-colors"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="px-2 text-xs font-mono">{item.quantity}</span>
            <button 
              onClick={() => updateQuantity(item.id, item.variantTitle, item.quantity + 1)}
              className="p-1 hover:bg-coffee-light transition-colors"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
          <p className="text-sm font-mono text-coffee-dark">${price}</p>
        </div>
      </div>
    </div>
  );
};