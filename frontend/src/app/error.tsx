'use client';

import { useEffect } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow flex items-center justify-center bg-coffee-light/20">
        <div className="text-center space-y-6 max-w-md mx-auto px-4">
          <h1 className="text-6xl font-serif font-bold text-coffee-dark">Oops!</h1>
          <h2 className="text-xl text-coffee-medium">Something went wrong</h2>
          <p className="text-sm text-coffee-medium/80">
            {error.message || 'An unexpected error occurred. Please try again.'}
          </p>
          <button
            onClick={reset}
            className="bg-coffee-dark text-white px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-coffee-gold transition-all shadow-xl"
          >
            Try Again
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
