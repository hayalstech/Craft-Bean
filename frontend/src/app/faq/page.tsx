import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FAQAccordion } from '@/components/FAQAccordion';
import Link from 'next/link';

export default function FAQPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow bg-white py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center space-y-8 mb-20">
            <h1 className="text-sm font-bold uppercase tracking-widest text-coffee-gold">Support</h1>
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-coffee-dark italic">Frequently Asked <span className="text-coffee-gold">Questions</span></h2>
            <p className="text-lg text-coffee-medium leading-relaxed max-w-2xl mx-auto">
              Everything you need to know about our roasting process, subscriptions, and brewing tips.
            </p>
          </div>

          <FAQAccordion />

          <div className="mt-20 p-12 bg-coffee-light/20 rounded-sm text-center space-y-6">
            <h3 className="text-2xl font-serif font-bold text-coffee-dark">Still Have Questions?</h3>
            <p className="text-coffee-medium">We're here to help you find the perfect roast.</p>
            <Link 
              href="/about" 
              className="inline-block bg-coffee-dark text-white px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-coffee-gold transition-all shadow-xl"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}