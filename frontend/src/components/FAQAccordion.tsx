"use client";


import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem = ({ question, answer }: FAQItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-coffee-medium/10">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-6 text-left hover:text-coffee-gold transition-colors"
      >
        <h4 className="text-lg font-serif font-bold text-coffee-dark">{question}</h4>
        {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
      </button>
      {isOpen && (
        <div className="pb-8 text-coffee-medium leading-relaxed max-w-2xl">
          {answer}
        </div>
      )}
    </div>
  );
};

export const FAQAccordion = () => {
  const faqData = [
    {
      question: "When was my coffee roasted?",
      answer: "We roast in small batches every Tuesday and Thursday. Your beans are shipped within 48 hours of roasting to ensure maximum freshness."
    },
    {
      question: "Do you offer subscriptions?",
      answer: "Yes! You can save 15% by subscribing to monthly deliveries of your favorite beans. You can cancel or pause your subscription at any time."
    },
    {
      question: "How should I store my coffee?",
      answer: "For best results, store your beans in an airtight container in a cool, dark place. Avoid the freezer, as moisture can damage the flavor."
    },
    {
      question: "Where do you ship?",
      answer: "We currently ship across the United States and Canada. International shipping is coming soon!"
    }
  ];

  return (
    <div className="space-y-4">
      {faqData.map((item, index) => (
        <FAQItem key={index} question={item.question} answer={item.answer} />
      ))}
    </div>
  );
};