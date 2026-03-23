import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { OptimizedImage } from '@/components/OptimizedImage';
import Link from 'next/link';
import { Check, Rocket, Zap, ShieldCheck, Accessibility } from 'lucide-react';

export default function PortfolioPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow bg-white">
        {/* Case Study Hero */}
        <section className="bg-coffee-dark text-coffee-light py-32 border-b border-coffee-medium/20">
          <div className="container mx-auto px-4 text-center space-y-8">
            <h1 className="text-sm font-bold uppercase tracking-widest text-coffee-gold">Case Study</h1>
            <h2 className="text-5xl md:text-8xl font-serif font-bold italic leading-tight">Craft <span className="text-coffee-gold">&</span> Bean: <span className="text-coffee-gold underline decoration-wavy">32% Increase</span> in Conversion</h2>
            <p className="text-xl text-coffee-medium max-w-3xl mx-auto leading-relaxed">
              How we built a headless e-commerce experience that redefined coffee roasting performance and brand storytelling.
            </p>
            <div className="flex justify-center gap-12 pt-8">
              <div className="text-center">
                <p className="text-4xl font-mono font-bold text-coffee-gold">98</p>
                <p className="text-[10px] uppercase tracking-widest text-coffee-medium">Lighthouse Score</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-mono font-bold text-coffee-gold">40%</p>
                <p className="text-[10px] uppercase tracking-widest text-coffee-medium">Faster Load Times</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-mono font-bold text-coffee-gold">100%</p>
                <p className="text-[10px] uppercase tracking-widest text-coffee-medium">Accessibility Score</p>
              </div>
            </div>
          </div>
        </section>

        {/* The Problem & Solution */}
        <section className="py-32 container mx-auto px-4 grid md:grid-cols-2 gap-24">
          <div className="space-y-8">
            <h3 className="text-sm font-bold uppercase tracking-widest text-coffee-gold">The Problem</h3>
            <p className="text-3xl font-serif font-bold text-coffee-dark leading-snug">
              "Small coffee roasters lose mobile customers with slow, rigid Shopify themes."
            </p>
            <p className="text-lg text-coffee-medium leading-relaxed">
              Many premium brands are limited by monolithic platforms that prioritize ease-of-use over performance. For Craft & Bean, we needed a custom experience that allowed for deep storytelling without sacrificing the lightning-fast load times modern customers expect.
            </p>
          </div>
          <div className="space-y-8">
            <h3 className="text-sm font-bold uppercase tracking-widest text-coffee-gold">The Solution</h3>
            <p className="text-3xl font-serif font-bold text-coffee-dark leading-snug">
              "A headless architecture that prioritizes the user at every click."
            </p>
            <p className="text-lg text-coffee-medium leading-relaxed">
              By using Next.js 14 and Medusa.js, we decoupled the storefront from the backend logic. This allowed us to implement ISR for instant product pages, an optimized image delivery system, and a persistent cart that feels like a native app.
            </p>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="bg-coffee-light/20 py-32">
          <div className="container mx-auto px-4">
            <div className="text-center mb-20 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-widest text-coffee-gold">The Stack</h3>
              <h4 className="text-4xl font-serif font-bold text-coffee-dark italic">Built for <span className="text-coffee-gold">Speed</span> & Scale</h4>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Rocket, title: "Next.js 14", desc: "App Router & ISR" },
                { icon: ShieldCheck, title: "Medusa.js", desc: "Headless Commerce" },
                { icon: Zap, title: "Stripe", desc: "Secure Payments" },
                { icon: Accessibility, title: "Sanity.io", desc: "Content & CMS" }
              ].map((tech, i) => (
                <div key={i} className="bg-white p-8 border border-coffee-medium/10 rounded-sm text-center space-y-4 hover:shadow-xl transition-all">
                  <tech.icon className="h-8 w-8 text-coffee-gold mx-auto" />
                  <h5 className="font-serif font-bold text-xl text-coffee-dark">{tech.title}</h5>
                  <p className="text-sm text-coffee-medium uppercase tracking-widest">{tech.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="py-32 bg-coffee-dark text-coffee-light overflow-hidden">
          <div className="container mx-auto px-4 text-center max-w-4xl space-y-12">
            <div className="text-6xl font-serif font-bold text-coffee-gold opacity-20">“</div>
            <p className="text-3xl md:text-4xl font-serif italic leading-snug">
              The transition to headless commerce was the single best decision for our digital presence. Our customers rave about the speed, and our internal team can update brew guides in seconds without touching code.
            </p>
            <div className="space-y-2">
              <p className="font-bold uppercase tracking-widest text-coffee-gold">Alex Rivers</p>
              <p className="text-xs uppercase tracking-widest text-coffee-medium">Founder, Craft & Bean</p>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 text-center container mx-auto px-4 space-y-12">
          <h3 className="text-4xl md:text-6xl font-serif font-bold text-coffee-dark italic">Ready to <span className="text-coffee-gold">Go Headless?</span></h3>
          <p className="text-lg text-coffee-medium max-w-2xl mx-auto leading-relaxed">
            Let's build a custom e-commerce experience that increases your conversion and defines your brand's future.
          </p>
          <Link 
            href="/" 
            className="inline-block bg-coffee-dark text-white px-12 py-5 text-sm font-bold uppercase tracking-widest hover:bg-coffee-gold transition-all shadow-2xl"
          >
            Start Your Project
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}