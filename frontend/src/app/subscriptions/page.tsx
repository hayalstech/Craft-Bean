import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { OptimizedImage } from '@/components/OptimizedImage';
import { Calendar, Package, CreditCard, Bell } from 'lucide-react';
import Link from 'next/link';

export default function SubscriptionsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow bg-white">
        {/* Subscription Hero */}
        <section className="bg-coffee-dark text-coffee-light py-24 border-b border-coffee-medium/20">
          <div className="container mx-auto px-4 text-center space-y-8">
            <h1 className="text-sm font-bold uppercase tracking-widest text-coffee-gold">The Ritual</h1>
            <h2 className="text-5xl md:text-8xl font-serif font-bold italic leading-tight">Never Run Out of <span className="text-coffee-gold underline decoration-wavy">Fresh Beans</span></h2>
            <p className="text-lg text-coffee-medium max-w-2xl mx-auto leading-relaxed">
              Save 15% on every bag and get exclusive access to our seasonal micro-lots. Fully customizable.
            </p>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-24 container mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { icon: Calendar, title: 'Flexible Delivery', desc: 'Monthly or bi-weekly shipments' },
            { icon: Package, title: 'Exclusive Roasts', desc: 'Subscriber-only micro-lots' },
            { icon: CreditCard, title: 'Save 15%', desc: 'Always cheaper than single orders' },
            { icon: Bell, title: 'Full Control', desc: 'Pause or cancel at any time' }
          ].map((benefit, i) => (
            <div key={i} className="text-center space-y-4">
              <benefit.icon className="h-8 w-8 text-coffee-gold mx-auto" />
              <h3 className="font-serif font-bold text-xl text-coffee-dark">{benefit.title}</h3>
              <p className="text-sm text-coffee-medium leading-relaxed uppercase tracking-widest text-[10px]">{benefit.desc}</p>
            </div>
          ))}
        </section>

        {/* Subscription Tiers */}
        <section className="py-24 bg-coffee-light/20">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-3 gap-12">
              {[
                {
                  title: 'The Explorer',
                  price: '$22',
                  desc: 'One 250g bag of single-origin coffee per month. Perfect for the solo sipper.',
                  features: ['1 x 250g Bag', 'Monthly Shipment', 'Detailed Origin Info', 'Free Shipping']
                },
                {
                  title: 'The Daily Brew',
                  price: '$38',
                  desc: 'Two bags of our house blends or single origins. Our most popular option.',
                  features: ['2 x 250g Bags', 'Bi-weekly Shipment', 'Save 15% included', 'Priority Roasting']
                },
                {
                  title: 'The Roaster\'s Choice',
                  price: '$52',
                  desc: 'Three bags of our most exclusive and experimental micro-lots.',
                  features: ['3 x 250g Bags', 'Monthly Shipment', 'Limited Edition Access', 'VIP Brew Consultation']
                }
              ].map((tier, i) => (
                <div key={i} className="bg-white p-12 border border-coffee-medium/10 rounded-sm space-y-8 flex flex-col hover:shadow-2xl transition-all hover:-translate-y-2">
                  <div className="space-y-4">
                    <h3 className="text-3xl font-serif font-bold text-coffee-dark italic">{tier.title}</h3>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-mono font-bold text-coffee-gold">{tier.price}</span>
                      <span className="text-xs uppercase tracking-widest text-coffee-medium">/ month</span>
                    </div>
                    <p className="text-sm text-coffee-medium leading-relaxed">{tier.desc}</p>
                  </div>

                  <ul className="space-y-4 flex-grow">
                    {tier.features.map((feature, j) => (
                      <li key={j} className="flex gap-4 items-center text-sm text-coffee-medium border-b border-coffee-medium/5 pb-4">
                        <span className="h-2 w-2 bg-coffee-gold rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button className="w-full bg-coffee-dark text-white py-4 text-xs font-bold uppercase tracking-widest hover:bg-coffee-gold transition-all shadow-xl">
                    Subscribe Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ CTA */}
        <section className="py-32 text-center container mx-auto px-4 space-y-12">
          <h3 className="text-4xl md:text-6xl font-serif font-bold text-coffee-dark italic">Have <span className="text-coffee-gold">Questions?</span></h3>
          <p className="text-lg text-coffee-medium max-w-2xl mx-auto leading-relaxed">
            Visit our FAQ for more details on our subscription management, billing cycles, and cancellation policies.
          </p>
          <Link 
            href="/faq" 
            className="inline-block bg-coffee-gold text-coffee-dark px-12 py-5 text-sm font-bold uppercase tracking-widest hover:bg-white transition-all shadow-xl"
          >
            Visit FAQ Center
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
