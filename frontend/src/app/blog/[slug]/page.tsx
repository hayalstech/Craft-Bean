import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { getBlogPostBySlug } from '@/lib/sanity';
import { getProductByHandle } from '@/lib/medusa';
import { ProductCard } from '@/components/ProductCard';
import { OptimizedImage } from '@/components/OptimizedImage';
import Link from 'next/link';

interface Props {
  params: { slug: string };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getBlogPostBySlug(params.slug);
  
  if (!post) return <div>Post not found</div>;

  // Fetch related products
  const relatedProducts = post.relatedProducts 
    ? await Promise.all(post.relatedProducts.map(handle => getProductByHandle(handle)))
    : [];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="bg-white flex-grow py-24">
        <article className="container mx-auto px-4 max-w-4xl">
          <Link href="/blog" className="text-sm font-bold uppercase tracking-widest text-coffee-medium hover:text-coffee-gold transition-colors mb-12 inline-block">
            ← Back to Journal
          </Link>
          
          <div className="text-center space-y-8 mb-20">
            <h1 className="text-sm font-bold uppercase tracking-widest text-coffee-gold">{post.date}</h1>
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-coffee-dark italic leading-tight">{post.title}</h2>
            <p className="text-lg text-coffee-medium uppercase tracking-widest text-sm italic">By {post.author}</p>
          </div>

          <div className="aspect-video relative overflow-hidden mb-16 rounded-sm shadow-2xl">
            <OptimizedImage 
              src={post.image} 
              alt={post.title}
              fill 
              isPriority={true}
            />
          </div>

          <div className="prose prose-lg prose-coffee mx-auto text-coffee-medium leading-relaxed max-w-2xl text-lg">
            {post.content.map((block: any, i: number) => (
              <p key={i} className="mb-6">{block.children[0].text}</p>
            ))}
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-32 pt-24 border-t border-coffee-medium/10">
              <div className="text-center mb-16">
                <h3 className="text-sm font-bold uppercase tracking-widest text-coffee-gold mb-4">Shop the Story</h3>
                <h4 className="text-4xl font-serif font-bold text-coffee-dark italic">Brew with these <span className="text-coffee-gold">Beans</span></h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
                {relatedProducts.map((product: any) => (
                  product && <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
}