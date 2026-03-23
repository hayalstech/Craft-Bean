"use client";

import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/hooks/use-cart';
import * as analytics from '@/lib/analytics';

interface AddToCartButtonProps {
  product: {
    id: string;
    title: string;
    handle: string;
    thumbnail: string;
    variants: Array<{
      title: string;
      prices: Array<{
        amount: number;
        currency_code: string;
      }>;
    }>;
    metadata: {
      origin: string;
    };
  };
}

export const AddToCartButton = ({ product }: AddToCartButtonProps) => {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    const price = product.variants[0].prices[0].amount;
    
    addItem({
      id: product.id,
      title: product.title,
      handle: product.handle,
      thumbnail: product.thumbnail,
      variantTitle: product.variants[0].title || "250g Bag",
      price: price,
    });

    analytics.trackAddToCart({
      item_id: product.id,
      item_name: product.title,
      price: price / 100,
      item_category: product.metadata.origin,
      item_variant: product.variants[0].title
    });

    // Optional: Open cart drawer or show success state
    alert(`${product.title} added to cart!`);
  };

  return (
    <button 
      onClick={handleAddToCart}
      className="w-full h-16 bg-coffee-dark hover:bg-coffee-gold text-white text-xl font-bold tracking-widest transition-all shadow-2xl flex items-center justify-center gap-4 group"
    >
      <ShoppingCart className="h-6 w-6" />
      ADD TO CART
    </button>
  );
};