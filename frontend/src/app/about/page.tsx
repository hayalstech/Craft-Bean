import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="py-24 bg-coffee-light">
          <div className="container mx-auto px-4 text-center space-y-8">
            <h1 className="text-sm font-bold uppercase tracking-widest text-coffee-medium">Our Story</h1>
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-coffee-dark">The Heart of the <span className="italic">Roast</span></h2>
            <p className="text-lg text-coffee-medium max-w-2xl mx-auto leading-relaxed">
              Founded in 2024, Craft & Bean began with a simple mission: to bridge the gap between small-batch farmers and the morning ritual of coffee lovers everywhere.
            </p>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1 space-y-6">
              <h3 className="text-3xl font-serif font-bold text-coffee-dark">Sourcing with Purpose</h3>
              <p className="text-coffee-medium leading-relaxed">
                We travel the world to find the most unique and sustainable coffee beans. Our direct-trade relationships ensure that every farmer is paid a premium for their hard work, fostering a community that values quality over quantity.
              </p>
              <p className="text-coffee-medium leading-relaxed">
                From the high altitudes of Ethiopia to the lush mountains of Colombia, we bring you the world's finest beans, roasted to perfection in our small-batch facility.
              </p>
            </div>
            <div className="flex-1 relative aspect-video w-full">
              <Image 
                src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&w=800&q=75"
                alt="Coffee farmer in the field"
                fill
                className="object-cover rounded-sm shadow-xl"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}