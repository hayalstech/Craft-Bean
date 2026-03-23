// sanity/schemas/blogPost.js
export default {
  name: 'blogPost',
  title: 'Blog Post',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' } },
    { name: 'author', title: 'Author', type: 'string' },
    { name: 'publishedAt', title: 'Published at', type: 'datetime' },
    { name: 'featuredImage', title: 'Featured Image', type: 'image', options: { hotspot: true } },
    { name: 'content', title: 'Content', type: 'array', of: [{ type: 'block' }] },
    { 
      name: 'relatedProducts', 
      title: 'Related Products (Medusa Handles)', 
      type: 'array', 
      of: [{ type: 'string' }],
      description: 'Add Medusa product handles to show product cards'
    }
  ]
}