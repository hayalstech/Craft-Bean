// src/lib/sanity.ts
export interface BlogPost {
  title: string;
  slug: string;
  author: string;
  date: string;
  image: string;
  content: any[];
  relatedProducts?: string[];
}

const mockPosts: BlogPost[] = [
  {
    title: "Brewing the Perfect Pour Over at Home",
    slug: "brewing-the-perfect-pour-over",
    author: "Alex Rivers",
    date: "March 15, 2026",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&w=800&q=75",
    content: [
      { _type: 'block', children: [{ _type: 'span', text: 'The secret to a great pour over is precision. From water temperature to grind size, every detail matters...' }] }
    ],
    relatedProducts: ['ethiopian-yirgacheffe']
  },
  {
    title: "Understanding Coffee Roast Levels",
    slug: "understanding-coffee-roast-levels",
    author: "Sam Bean",
    date: "March 10, 2026",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&w=800&q=75",
    content: [
      { _type: 'block', children: [{ _type: 'span', text: 'Light, medium, or dark? Discover how roasting transforms the green bean into the flavors you love.' }] }
    ],
    relatedProducts: ['house-espresso-blend', 'sumatra-mandheling']
  },
  {
    title: "How We Source Our Ethiopian Yirgacheffe",
    slug: "sourcing-ethiopian-yirgacheffe",
    author: "Alex Rivers",
    date: "March 05, 2026",
    image: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&w=800&q=75",
    content: [
      { _type: 'block', children: [{ _type: 'span', text: 'Direct trade is more than a buzzword for us. It is about sustainable relationships with farmers in the Gedeo zone.' }] }
    ],
    relatedProducts: ['ethiopian-yirgacheffe']
  }
];

export const getBlogPosts = async (): Promise<BlogPost[]> => {
  // In a real app, this would use the Sanity client:
  // return await client.fetch(`*[_type == "blogPost"] | order(publishedAt desc)`);
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockPosts;
};

export const getBlogPostBySlug = async (slug: string): Promise<BlogPost | undefined> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockPosts.find(post => post.slug === slug);
};