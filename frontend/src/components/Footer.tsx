import Link from 'next/link';
import { Mail, Instagram, Twitter, Facebook } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-coffee-dark text-coffee-light pt-16 pb-8 border-t border-coffee-medium/20">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* About Section */}
        <div className="space-y-4">
          <Link href="/" className="text-xl font-serif font-bold tracking-tight">
            CRAFT <span className="text-coffee-gold">&</span> BEAN
          </Link>
          <p className="text-sm text-coffee-medium leading-relaxed max-w-xs">
            Premium coffee roasters dedicated to the art of the perfect brew. Sourcing ethically, roasting small-batch.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold uppercase tracking-widest text-coffee-gold">Shop</h4>
          <ul className="space-y-2 text-sm text-coffee-medium">
            <li><Link href="/shop" className="hover:text-coffee-light transition-colors">All Coffees</Link></li>
            <li><Link href="/shop/single-origin" className="hover:text-coffee-light transition-colors">Single Origin</Link></li>
            <li><Link href="/shop/blends" className="hover:text-coffee-light transition-colors">Blends</Link></li>
            <li><Link href="/subscriptions" className="hover:text-coffee-light transition-colors">Subscriptions</Link></li>
          </ul>
        </div>

        {/* Information */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold uppercase tracking-widest text-coffee-gold">Info</h4>
          <ul className="space-y-2 text-sm text-coffee-medium">
            <li><Link href="/about" className="hover:text-coffee-light transition-colors">Our Story</Link></li>
            <li><Link href="/brew-guide" className="hover:text-coffee-light transition-colors">Brew Guide</Link></li>
            <li><Link href="/faq" className="hover:text-coffee-light transition-colors">FAQ</Link></li>
            <li><Link href="/shipping" className="hover:text-coffee-light transition-colors">Shipping & Returns</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold uppercase tracking-widest text-coffee-gold">Newsletter</h4>
          <p className="text-xs text-coffee-medium uppercase tracking-tighter">Get brewing tips and exclusive offers.</p>
          <form className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-coffee-dark border border-coffee-medium/30 px-3 py-2 text-sm w-full focus:outline-none focus:border-coffee-gold transition-colors"
            />
            <button className="bg-coffee-gold text-coffee-dark px-4 py-2 text-xs font-bold uppercase tracking-widest hover:bg-white transition-all">
              Join
            </button>
          </form>
          <div className="flex gap-4 pt-2">
            <Instagram className="h-5 w-5 text-coffee-medium hover:text-coffee-gold transition-colors cursor-pointer" />
            <Twitter className="h-5 w-5 text-coffee-medium hover:text-coffee-gold transition-colors cursor-pointer" />
            <Facebook className="h-5 w-5 text-coffee-medium hover:text-coffee-gold transition-colors cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="container mx-auto px-4 pt-8 border-t border-coffee-medium/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-coffee-medium uppercase tracking-widest">
        <p>© 2026 CRAFT & BEAN. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-4">
          <span>Stripe Secure Payments</span>
          <span>Next.js 14 + Medusa.js</span>
        </div>
      </div>
    </footer>
  );
};