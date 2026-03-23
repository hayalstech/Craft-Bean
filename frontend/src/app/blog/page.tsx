import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { getBlogPosts } from '@/lib/sanity';
import { OptimizedImage } from '@/components/OptimizedImage';
import Link from 'next/link';

export default async function BlogPage() {
  const posts = await getBlogPosts();
  
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="bg-coffee-light/20 flex-grow py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h1 className="font-serif text-5xl md:text-6xl text-coffee-dark font-bold italic tracking-tight">The Coffee <span className="text-coffee-gold">Journal</span></h1>
            <p className="text-coffee-medium text-lg max-w-2xl mx-auto uppercase tracking-widest text-sm">Stories from the farm to your cup.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {posts.map((post) => (
              <Link href={`/blog/${post.slug}`} key={post.slug} className="group flex flex-col h-full bg-white border border-coffee-medium/10 overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="aspect-video relative overflow-hidden">
                  <OptimizedImage 
                    src={post.image} 
                    alt={post.title}
                    fill 
                    className="transition-transform duration-500 group-hover:scale-105" 
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow space-y-4">
                  <div className="flex justify-between items-center text-[10px] text-coffee-medium uppercase tracking-widest">
                    <span>{post.date}</span>
                    <span>By {post.author}</span>
                  </div>
                  <h2 className="text-2xl font-serif font-bold text-coffee-dark group-hover:text-coffee-gold transition-colors leading-tight">
                    {post.title}
                  </h2>
                  <p className="text-sm text-coffee-medium line-clamp-2">
                    {post.content[0].children[0].text}
                  </p>
                  <div className="pt-4 mt-auto">
                    <span className="text-xs font-bold uppercase tracking-widest text-coffee-dark border-b-2 border-coffee-gold pb-1 group-hover:border-coffee-dark transition-colors">Read Story →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}