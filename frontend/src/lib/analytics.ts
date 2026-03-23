// src/lib/analytics.ts

type GTagEvent = {
  action: string;
  category?: string;
  label?: string;
  value?: number;
  [key: string]: any;
};

export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID;

// https://developers.google.com/analytics/devguides/collection/gtagjs/pages
export const pageview = (url: string) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('config', GA_TRACKING_ID, {
      page_path: url,
    });
  }
};

// https://developers.google.com/analytics/devguides/collection/gtagjs/events
export const event = ({ action, category, label, value, ...rest }: GTagEvent) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
      ...rest,
    });
  }
};

// E-commerce specific events
export const trackViewItem = (item: any) => {
  event({
    action: 'view_item',
    items: [item]
  });
};

export const trackAddToCart = (item: any) => {
  event({
    action: 'add_to_cart',
    items: [item]
  });
};

export const trackBeginCheckout = (items: any[], value: number) => {
  event({
    action: 'begin_checkout',
    value,
    currency: 'USD',
    items
  });
};

export const trackPurchase = (transactionId: string, items: any[], value: number) => {
  event({
    action: 'purchase',
    transaction_id: transactionId,
    value,
    currency: 'USD',
    items
  });
};