"use client";

import { Product } from '@/types';
import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/hooks/use-cart';
import * as analytics from '@/lib/analytics';
import { motion } from 'framer-motion';
import { OptimizedImage } from './OptimizedImage';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: { product: Product }) => {
  const { addItem } = useCart();
  const [isAdded, setIsAdded] = useState(false);
  
  // Safe access to price with fallbacks
  const priceAmount = product.variants?.[0]?.prices?.[0]?.amount ?? 0;
  const price = (priceAmount / 100).toFixed(2);
  const variantTitle = product.variants?.[0]?.title || '250g Bag';
  const tastingNotes = product.metadata?.tasting_notes || [];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const cartItem = {
      id: product.id,
      title: product.title,
      handle: product.handle,
      thumbnail: product.thumbnail,
      variantTitle: variantTitle,
      price: priceAmount,
    };

    addItem(cartItem);
    
    analytics.trackAddToCart({
      item_id: product.id,
      item_name: product.title,
      price: parseFloat(price),
      item_category: product.metadata?.origin,
      item_variant: variantTitle
    });
    
    // Visual feedback
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const handleProductClick = () => {
    analytics.trackViewItem({
      item_id: product.id,
      item_name: product.title,
      price: parseFloat(price),
      item_category: product.metadata?.origin,
      item_variant: variantTitle
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative bg-white border border-coffee-light rounded-sm overflow-hidden transition-all hover:shadow-xl"
    >
      {/* Image Gallery Mockup */}
      <Link 
        href={`/products/${product.handle}`} 
        onClick={handleProductClick}
        className="relative block aspect-[4/5] bg-coffee-light overflow-hidden"
      >
        <OptimizedImage
          src={product.thumbnail}
          alt={product.title}
          fill
          className="transition-transform duration-700 group-hover:scale-110"
        />
        {product.metadata.roast_level && (
          <span className="absolute top-3 left-3 bg-coffee-dark/80 text-coffee-light text-[10px] uppercase tracking-tighter px-2 py-1 backdrop-blur-sm z-10">
            {product.metadata.roast_level} Roast
          </span>
        )}
      </Link>

      <div className="p-4 space-y-2">
        <p className="text-xs text-coffee-medium font-semibold uppercase tracking-widest">
          {product.metadata.origin}
        </p>
        <h3 className="text-lg font-serif font-bold text-coffee-dark truncate">
          {product.title}
        </h3>
        <p className="text-[10px] text-coffee-medium uppercase tracking-tighter line-clamp-1">
          Notes: {tastingNotes.join(', ') || 'Rich flavor profile'}
        </p>
        
        <div className="flex items-center justify-between pt-4">
          <p className="text-coffee-dark font-medium font-mono text-lg">
            ${price}
          </p>
          <button 
            onClick={handleAddToCart}
            disabled={isAdded}
            className={`flex items-center justify-center gap-2 px-4 py-2 rounded-full transition-all uppercase text-[10px] font-bold tracking-widest ${
              isAdded 
                ? 'bg-green-600 text-white' 
                : 'bg-coffee-dark hover:bg-coffee-gold text-white'
            }`}
            aria-label={isAdded ? `${product.title} added to cart` : `Add ${product.title} to cart`}
          >
            <ShoppingCart className="h-4 w-4" />
            {isAdded ? 'Added!' : 'Quick Add'}
          </button>
        </div>
      </div>
    </motion.div>
  );
};