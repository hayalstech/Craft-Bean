import { Metadata } from 'next';
import { getProductByHandle } from '@/lib/medusa';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { OptimizedImage } from '@/components/OptimizedImage';
import { Check, Info } from 'lucide-react';
import Link from 'next/link';
import { AddToCartButton } from '@/components/AddToCartButton';

interface Props {
  params: { handle: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProductByHandle(params.handle);
  
  if (!product) return { title: 'Product Not Found' };

  return {
    title: `${product.title} | Craft & Bean Coffee`,
    description: product.description,
    openGraph: {
      images: [product.thumbnail],
      type: 'website',
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProductByHandle(params.handle);

  if (!product) return <div>Product not found</div>;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.title,
    "image": product.thumbnail,
    "description": product.description,
    "brand": {
      "@type": "Brand",
      "name": "Craft & Bean"
    },
    "offers": {
      "@type": "Offer",
      "price": product.variants[0].prices[0].amount / 100,
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock"
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      
      <main className="flex-grow bg-white py-24">
        <div className="container mx-auto px-4">
          <Link href="/shop" className="text-sm font-bold uppercase tracking-widest text-coffee-medium hover:text-coffee-gold transition-colors mb-12 inline-block">
            ← Back to All Coffee
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="relative aspect-square w-full bg-coffee-light/20 rounded-sm overflow-hidden shadow-2xl">
              <OptimizedImage 
                src={product.thumbnail} 
                alt={product.title} 
                fill 
                isPriority={true}
              />
            </div>

            <div className="space-y-10">
              <div className="space-y-4">
                <p className="text-sm font-bold uppercase tracking-widest text-coffee-gold">{product.metadata.origin}</p>
                <h1 className="text-5xl md:text-6xl font-serif font-bold text-coffee-dark italic leading-tight">{product.title}</h1>
                <p className="text-xl text-coffee-medium leading-relaxed max-w-xl">{product.subtitle}</p>
              </div>

              <div className="flex items-center gap-6">
                <p className="text-3xl font-mono font-bold text-coffee-dark">
                  ${(product.variants[0].prices[0].amount / 100).toFixed(2)}
                </p>
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-coffee-gold bg-coffee-light/30 px-3 py-1 rounded-full">
                  <Check className="h-3 w-3" />
                  In Stock
                </div>
              </div>

              <div className="space-y-6 pt-6 border-t border-coffee-medium/10">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-coffee-medium">Roast Level</h3>
                    <p className="text-lg font-serif font-bold text-coffee-dark">{product.metadata.roast_level}</p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-coffee-medium">Weight</h3>
                    <p className="text-lg font-serif font-bold text-coffee-dark">250g Bag</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-coffee-medium">Tasting Notes</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.metadata.tasting_notes.map((note, i) => (
                      <span key={i} className="bg-coffee-light/20 px-4 py-1 text-sm text-coffee-dark font-medium border border-coffee-medium/10">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-6">
                <AddToCartButton product={product as any} />
                <p className="text-[10px] text-coffee-medium text-center uppercase tracking-widest flex items-center justify-center gap-2">
                  <Info className="h-3 w-3" />
                  Free shipping on orders over $50
                </p>
              </div>
            </div>
          </div>

          <div className="mt-24 space-y-12 max-w-4xl mx-auto border-t border-coffee-medium/10 pt-24">
            <div className="space-y-6">
              <h2 className="text-3xl font-serif font-bold text-coffee-dark italic">About This <span className="text-coffee-gold">Roast</span></h2>
              <p className="text-lg text-coffee-medium leading-relaxed">{product.description}</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}