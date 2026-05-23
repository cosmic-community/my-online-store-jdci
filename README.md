# My Online Store

![App Preview](https://imgix.cosmicjs.com/33ce23b0-5686-11f1-a7c4-d7b9dfbca8c3-autopilot-photo-1438761681033-6461ffad8d80-1779526981987.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern e-commerce storefront built with Next.js 16 and Cosmic CMS.

## Features

- 🛍️ Product catalog with rich detail pages
- 🏷️ Category browsing
- 🎨 Product variants display
- ⭐ Customer reviews with star ratings
- 📦 Inventory status indicators
- ✨ Featured products section
- 📱 Fully responsive design

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a116cdef2c683f5f2b2de30&clone_repository=6a116e12f2c683f5f2b2de70)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for an online store with products (including images, pricing, description, and inventory status), product categories, and customer reviews.
>
> User instructions: An e-commerce store with products, categories, variants, and customer reviews"

### Code Generation Prompt

> Build a Next.js application for an online business called "My Online Store". The content is managed in Cosmic CMS with the following object types: categories, products, variants, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: An e-commerce store with products, categories, variants, and customer reviews

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Cosmic SDK

## Getting Started

### Prerequisites
- Bun (or Node.js 18+)
- A Cosmic account and bucket

### Installation
```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all products with category
const { objects: products } = await cosmic.objects
  .find({ type: 'products' })
  .depth(1)

// Fetch product by slug
const { object: product } = await cosmic.objects
  .findOne({ type: 'products', slug })
  .depth(1)
```

## Cosmic CMS Integration

This app uses these Cosmic object types:
- **categories** — Product categories
- **products** — Store products with images and pricing
- **variants** — Product variants connected to products
- **reviews** — Customer reviews connected to products

## Deployment Options

- **Vercel** — Recommended for Next.js
- **Netlify** — Alternative hosting

Set environment variables: `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`.
<!-- README_END -->