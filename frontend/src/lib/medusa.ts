export interface Product {
  id: string;
  title: string;
  handle: string;
  subtitle: string;
  description: string;
  thumbnail: string;
  metadata: {
    origin: string;
    roast_level: string;
    tasting_notes: string[];
  };
  variants: Array<{
    title: string;
    prices: Array<{
      amount: number;
      currency_code: string;
    }>;
  }>;
}

export const products: Product[] = [
  {
    id: "prod_01",
    title: "Ethiopian Yirgacheffe",
    handle: "ethiopian-yirgacheffe",
    subtitle: "High-altitude heirloom beans with distinct floral clarity.",
    description: "A light-bodied coffee with vibrant acidity and a tea-like finish.",
    thumbnail: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&w=800&q=75",
    metadata: {
      origin: "Yirgacheffe, Ethiopia",
      roast_level: "Light",
      tasting_notes: ["Floral", "Lemon", "Honey"]
    },
    variants: [
      {
        title: "250g Bag",
        prices: [{ amount: 2200, currency_code: "usd" }]
      }
    ]
  },
  {
    id: "prod_02",
    title: "Colombian Supremo",
    handle: "colombian-supremo",
    subtitle: "A classic medium roast with a smooth, balanced profile.",
    description: "Notes of caramel and toasted nuts with a crisp apple acidity.",
    thumbnail: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&w=800&q=75",
    metadata: {
      origin: "Colombia",
      roast_level: "Medium",
      tasting_notes: ["Caramel", "Nutty", "Apple"]
    },
    variants: [
      {
        title: "250g Bag",
        prices: [{ amount: 1800, currency_code: "usd" }]
      }
    ]
  },
  {
    id: "prod_03",
    title: "Sumatra Mandheling",
    handle: "sumatra-mandheling",
    subtitle: "A heavy-bodied dark roast with low acidity.",
    description: "Rich, earthy flavors with hints of cedar and baking spices.",
    thumbnail: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&w=800&q=75",
    metadata: {
      origin: "Indonesia",
      roast_level: "Dark",
      tasting_notes: ["Earthy", "Spicy", "Cedar"]
    },
    variants: [
      {
        title: "250g Bag",
        prices: [{ amount: 2000, currency_code: "usd" }]
      }
    ]
  },
  {
    id: "prod_04",
    title: "House Espresso Blend",
    handle: "house-espresso-blend",
    subtitle: "Our signature blend designed for the perfect shot.",
    description: "Full-bodied with a thick crema, featuring notes of dark chocolate and mixed berries.",
    thumbnail: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&w=800&q=75",
    metadata: {
      origin: "Multi-Region",
      roast_level: "Med-Dark",
      tasting_notes: ["Chocolate", "Molasses", "Berries"]
    },
    variants: [
      {
        title: "250g Bag",
        prices: [{ amount: 1900, currency_code: "usd" }]
      }
    ]
  },
  {
    id: "prod_05",
    title: "Decaf Swiss Water",
    handle: "decaf-swiss-water",
    subtitle: "All the flavor, none of the caffeine.",
    description: "Chemical-free decaffeination that preserves the coffee's natural malt and cocoa notes.",
    thumbnail: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&w=800&q=75",
    metadata: {
      origin: "Central America",
      roast_level: "Medium",
      tasting_notes: ["Malt", "Cocoa", "Smooth"]
    },
    variants: [
      {
        title: "250g Bag",
        prices: [{ amount: 2100, currency_code: "usd" }]
      }
    ]
  },
  {
    id: "prod_06",
    title: "Costa Rica Geisha",
    handle: "costa-rica-geisha",
    subtitle: "The champagne of coffees.",
    description: "Rare and exclusive Geisha variety with complex floral aromatics and a clean, silky finish.",
    thumbnail: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&w=800&q=75",
    metadata: {
      origin: "Tarrazú, Costa Rica",
      roast_level: "Light",
      tasting_notes: ["Jasmine", "Bergamot", "Peach"]
    },
    variants: [
      {
        title: "250g Bag",
        prices: [{ amount: 4500, currency_code: "usd" }]
      }
    ]
  }
];

export const getProducts = async (): Promise<Product[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return products;
};

export const getProductByHandle = async (handle: string): Promise<Product | undefined> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return products.find(p => p.handle === handle);
};