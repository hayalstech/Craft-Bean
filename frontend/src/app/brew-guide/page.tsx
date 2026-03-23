import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { OptimizedImage } from '@/components/OptimizedImage';
import { BookOpen, Coffee, Wind, Droplets } from 'lucide-react';

const brewMethods = [
  {
    id: 'pour-over',
    title: 'V60 Pour Over',
    desc: 'The gold standard for single-origin beans. Highlights acidity and complex floral notes.',
    ratio: '1:16',
    time: '3:30 min',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&w=800&q=75',
    steps: [
      'Heat 400g of filtered water to 205°F.',
      'Grind 25g of coffee to a medium-fine consistency (like sea salt).',
      'Rinse the filter and pre-heat the brewer.',
      'Bloom the grounds with 50g of water for 45 seconds.',
      'Pour remaining water in slow, circular motions.'
    ]
  },
  {
    id: 'french-press',
    title: 'French Press',
    desc: 'A full-bodied, immersive brew. Perfect for deep blends and dark roasts.',
    ratio: '1:15',
    time: '4:00 min',
    image: 'https://images.unsplash.com/photo-1544190855-603eebfef769?auto=format&w=800&q=75',
    steps: [
      'Grind 30g of coffee coarsely (like kosher salt).',
      'Add grounds to the press and pour 450g of boiling water.',
      'Stir gently and let steep for 4 minutes.',
      'Slowly press the plunger down.',
      'Pour immediately to avoid over-extraction.'
    ]
  },
  {
    id: 'aeropress',
    title: 'AeroPress',
    desc: 'Versatile and travel-friendly. Produces a clean, concentrated cup.',
    ratio: '1:12',
    time: '2:00 min',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&w=800&q=75',
    steps: [
      'Grind 17g of coffee to a medium-fine consistency.',
      'Insert filter into the cap and rinse with hot water.',
      'Add coffee and 200g of water. Stir 10 times.',
      'Let steep for 1 minute, then plunge slowly for 30 seconds.'
    ]
  }
];

export default function BrewGuidePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow bg-white">
        {/* Hero Section */}
        <section className="bg-coffee-dark text-coffee-light py-24 border-b border-coffee-medium/20">
          <div className="container mx-auto px-4 text-center space-y-8">
            <h1 className="text-sm font-bold uppercase tracking-widest text-coffee-gold">Master the Craft</h1>
            <h2 className="text-5xl md:text-7xl font-serif font-bold italic">Brewing <span className="text-coffee-gold underline decoration-wavy">Fundamentals</span></h2>
            <p className="text-lg text-coffee-medium max-w-2xl mx-auto leading-relaxed">
              Unlock the full potential of your beans with our professional brew guides. Precision in every pour.
            </p>
          </div>
        </section>

        {/* Core Principles */}
        <section className="py-24 container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Coffee, title: 'Freshness', desc: 'Roast within 14 days' },
              { icon: Droplets, title: 'Water', desc: '98% of your cup' },
              { icon: Wind, title: 'Grind', desc: 'Uniformity is key' },
              { icon: BookOpen, title: 'Ratio', desc: 'Precision matters' }
            ].map((principle, i) => (
              <div key={i} className="text-center space-y-4">
                <principle.icon className="h-8 w-8 text-coffee-gold mx-auto" />
                <h3 className="font-serif font-bold text-xl text-coffee-dark">{principle.title}</h3>
                <p className="text-xs uppercase tracking-widest text-coffee-medium">{principle.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Guides */}
        <section className="py-24 bg-coffee-light/20">
          <div className="container mx-auto px-4 space-y-32">
            {brewMethods.map((method, index) => (
              <div key={method.id} className={`flex flex-col lg:flex-row gap-16 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="flex-1 relative aspect-square w-full shadow-2xl overflow-hidden rounded-sm">
                  <OptimizedImage 
                    src={method.image} 
                    alt={method.title} 
                    fill 
                    className="hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="flex-1 space-y-8">
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-coffee-gold">Guide {index + 1}</h3>
                    <h4 className="text-5xl font-serif font-bold text-coffee-dark italic">{method.title}</h4>
                    <p className="text-lg text-coffee-medium leading-relaxed">{method.desc}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-8 border-y border-coffee-medium/10 py-8">
                    <div>
                      <h5 className="text-[10px] font-bold uppercase tracking-widest text-coffee-medium mb-1">Brew Ratio</h5>
                      <p className="text-2xl font-mono font-bold text-coffee-dark">{method.ratio}</p>
                    </div>
                    <div>
                      <h5 className="text-[10px] font-bold uppercase tracking-widest text-coffee-medium mb-1">Total Time</h5>
                      <p className="text-2xl font-mono font-bold text-coffee-dark">{method.time}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h5 className="text-xs font-bold uppercase tracking-widest text-coffee-dark">Brewing Steps:</h5>
                    <ol className="space-y-4 text-coffee-medium">
                      {method.steps.map((step, i) => (
                        <li key={i} className="flex gap-4 items-start">
                          <span className="font-mono font-bold text-coffee-gold">0{i + 1}</span>
                          <span className="text-sm leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
