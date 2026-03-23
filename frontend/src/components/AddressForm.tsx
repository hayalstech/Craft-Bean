"use client";

export const AddressForm = () => {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h3 className="text-xl font-serif font-bold text-coffee-dark uppercase tracking-widest">Shipping Address</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input 
            type="text" 
            placeholder="First Name" 
            className="bg-white border border-coffee-medium/20 px-4 py-3 text-sm focus:outline-none focus:border-coffee-gold transition-colors w-full rounded-sm"
          />
          <input 
            type="text" 
            placeholder="Last Name" 
            className="bg-white border border-coffee-medium/20 px-4 py-3 text-sm focus:outline-none focus:border-coffee-gold transition-colors w-full rounded-sm"
          />
        </div>
        <input 
          type="text" 
          placeholder="Address Line 1" 
          className="bg-white border border-coffee-medium/20 px-4 py-3 text-sm focus:outline-none focus:border-coffee-gold transition-colors w-full rounded-sm"
        />
        <input 
          type="text" 
          placeholder="Apartment, suite, etc. (optional)" 
          className="bg-white border border-coffee-medium/20 px-4 py-3 text-sm focus:outline-none focus:border-coffee-gold transition-colors w-full rounded-sm"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input 
            type="text" 
            placeholder="City" 
            className="bg-white border border-coffee-medium/20 px-4 py-3 text-sm focus:outline-none focus:border-coffee-gold transition-colors w-full rounded-sm"
          />
          <input 
            type="text" 
            placeholder="State" 
            className="bg-white border border-coffee-medium/20 px-4 py-3 text-sm focus:outline-none focus:border-coffee-gold transition-colors w-full rounded-sm"
          />
          <input 
            type="text" 
            placeholder="Zip Code" 
            className="bg-white border border-coffee-medium/20 px-4 py-3 text-sm focus:outline-none focus:border-coffee-gold transition-colors w-full rounded-sm"
          />
        </div>
        <input 
          type="email" 
          placeholder="Email Address" 
          className="bg-white border border-coffee-medium/20 px-4 py-3 text-sm focus:outline-none focus:border-coffee-gold transition-colors w-full rounded-sm"
        />
        <input 
          type="tel" 
          placeholder="Phone Number" 
          className="bg-white border border-coffee-medium/20 px-4 py-3 text-sm focus:outline-none focus:border-coffee-gold transition-colors w-full rounded-sm"
        />
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-serif font-bold text-coffee-dark uppercase tracking-widest">Payment Method</h3>
        <div className="p-8 border border-coffee-medium/20 bg-white rounded-sm">
          <p className="text-sm text-coffee-medium mb-4">Secure payment processing via Stripe</p>
          <div className="h-12 border border-coffee-medium/10 bg-coffee-light/20 flex items-center px-4 rounded-sm">
            <span className="text-xs text-coffee-medium font-mono">Stripe Card Element Placeholder</span>
          </div>
        </div>
      </div>
    </div>
  );
};