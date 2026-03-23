import { ProductCard } from './ProductCard';

interface Product {
  id: string;
  title: string;
  handle: string;
  thumbnail: string;
  metadata: {
    origin: string;
    roast_level: string;
    tasting_notes: string[];
  };
  variants: Array<{
    prices: Array<{
      amount: number;
      currency_code: string;
    }>;
  }>;
}

export const ProductGrid = ({ products }: { products: Product[] }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export const ProductGridSkeleton = () => (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
    {[...Array(8)].map((_, i) => (
      <div key={i} className="space-y-4">
        <div className="aspect-[4/5] bg-coffee-light/50 animate-pulse rounded-sm" />
        <div className="h-4 w-1/3 bg-coffee-light/50 animate-pulse" />
        <div className="h-6 w-full bg-coffee-light/50 animate-pulse" />
      </div>
    ))}
  </div>
);