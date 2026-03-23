import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function ShippingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow bg-white py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center space-y-8 mb-20">
            <h1 className="text-sm font-bold uppercase tracking-widest text-coffee-gold">Logistics</h1>
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-coffee-dark italic">Shipping & <span className="text-coffee-gold">Returns</span></h2>
            <p className="text-lg text-coffee-medium leading-relaxed max-w-2xl mx-auto">
              Our policies are designed to be as clear and fair as possible, reflecting our commitment to your satisfaction.
            </p>
          </div>

          <div className="space-y-16">
            <section className="space-y-6">
              <h3 className="text-3xl font-serif font-bold text-coffee-dark">Domestic Shipping</h3>
              <p className="text-coffee-medium leading-relaxed">
                We offer standard and expedited shipping options across the United States. All orders over $50 qualify for free standard shipping. 
                Orders are processed within 24-48 hours of roasting, which occurs every Tuesday and Thursday.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                <div className="p-8 border border-coffee-medium/10 bg-coffee-light/20 rounded-sm">
                  <h4 className="text-lg font-serif font-bold text-coffee-dark mb-4">Standard Shipping</h4>
                  <p className="text-sm text-coffee-medium">3-5 business days. Free over $50 or $5 flat rate.</p>
                </div>
                <div className="p-8 border border-coffee-medium/10 bg-coffee-light/20 rounded-sm">
                  <h4 className="text-lg font-serif font-bold text-coffee-dark mb-4">Expedited Shipping</h4>
                  <p className="text-sm text-coffee-medium">1-2 business days. $15 flat rate.</p>
                </div>
              </div>
            </section>

            <section className="space-y-6">
              <h3 className="text-3xl font-serif font-bold text-coffee-dark">International Shipping</h3>
              <p className="text-coffee-medium leading-relaxed">
                Currently, we only ship to Canada internationally. Shipping rates and delivery times vary by location and will be calculated at checkout.
              </p>
            </section>

            <section className="space-y-6">
              <h3 className="text-3xl font-serif font-bold text-coffee-dark">Returns & Exchanges</h3>
              <p className="text-coffee-medium leading-relaxed">
                Because coffee is a fresh product, we cannot accept returns once it has been opened. 
                However, if your order is incorrect or damaged during transit, please contact us within 7 days and we will send a replacement or issue a full refund.
              </p>
              <p className="text-coffee-medium leading-relaxed">
                For non-perishable items like brewing equipment, we offer a 30-day return policy for unused and unopened products.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}