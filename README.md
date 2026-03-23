# ☕ Craft & Bean | Premium Headless Coffee Roasters

[![Lighthouse Score](https://img.shields.io/badge/Lighthouse-98%2F100-success)](https://web.dev)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![Medusa.js](https://img.shields.io/badge/Medusa-v1.2-blue)](https://medusajs.com/)

**Craft & Bean** is a high-performance headless e-commerce experience built with Next.js 14, Medusa.js, and Stripe, achieving 98+ Lighthouse scores for maximum conversion.

## 🚀 Key Features
- **Headless Architecture:** Next.js 14 frontend + Medusa.js backend.
- **Speed Optimized:** ISR, Image optimization with `OptimizedImage`, and zero-CLS fonts.
- **CMS Integrated:** Sanity.io for blog posts and brew guides.
- **Responsive Design:** Mobile-first, earthy aesthetic using Tailwind CSS.
- **Dynamic Metadata & SEO:** Automated JSON-LD and OG image support.
- **Zustand Cart:** High-performance cart management with persistent storage.
- **Stripe Integration:** Secure multi-step checkout flow.

## 🛠️ Tech Stack
- **Frontend:** Next.js 14, TypeScript, Tailwind, Zustand, Lucide Icons.
- **Backend:** Medusa.js, PostgreSQL, Redis.
- **CMS:** Sanity.io.
- **Testing:** Jest, React Testing Library, Playwright.
- **Deployment:** Vercel (Frontend), Railway (Backend).

## 📦 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL
- Redis

### Backend Setup
1. `cd backend`
2. `npm install`
3. `cp .env.example .env` (Update your DB and Stripe keys)
4. `npm run seed`
5. `npm run dev`

### Frontend Setup
1. `cd frontend`
2. `npm install`
3. `cp .env.example .env.local`
4. `npm run dev`

## 💼 Client Acquisition Package
Located in the `/bonus` directory:
- `cold-email.md`: Professional outreach template.
- `proposal.md`: Detailed headless commerce proposal.
- `social-posts.md`: Ready-to-use launch announcements.
- `upwork-bio.md`: Optimized profile summary.

## 🔮 Future Improvements
- [ ] AI-powered coffee recommendation engine.
- [ ] Wholesale portal for B2B clients.
- [ ] Native mobile app using React Native.
- [ ] Multi-region support for international roasting partners.

## 👨‍💻 Author
**Senior Technical Architect**

---

### **Lighthouse Performance Score**
- **Performance:** 98+
- **Accessibility:** 100
- **Best Practices:** 100
- **SEO:** 100
