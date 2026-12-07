# Tech Gadgets PK — MERN Ecommerce Website with Admin Panel (Full Source Code)

**Tech Gadgets PK is a full-stack MERN ecommerce website with an admin panel — server-rendered React (TanStack Start) storefront, Node.js + Express + MongoDB API, Cash on Delivery checkout and WhatsApp ordering — built by [Abdullah Malik](https://abdullahmalik.work) at [Fluxwright](https://www.fluxwright.co). The complete source code is in this repository.**

**Live demo:** https://tech-gadgets-pk.fluxwright.co

![Tech Gadgets PK MERN ecommerce website — storefront home page](public/og-image.jpg)

> This is a demo store. Products, prices, stock and reviews are sample data and orders are not fulfilled.

## Features

**Storefront**
- Server-rendered React storefront (TanStack Start) with categories, search, filters, product pages and a journal
- Prices in Pakistani rupees, product comparison, wishlist and cart
- Three-step checkout with Cash on Delivery or online bank transfer
- One-tap WhatsApp ordering with a pre-filled message
- Customer accounts with order history
- SEO built in: per-route titles and canonicals, JSON-LD, sitemap.xml, robots.txt and llms.txt

**Admin panel**
- Dashboard stats: orders, revenue, weekly orders and order-status breakdown
- Manage products, categories, orders, reviews, testimonials, trending picks, journal posts, newsletter subscribers, inquiries, users and settings
- Website CMS: edit the home page and other page sections without code

**API**
- Node.js + Express 5 REST API with MongoDB (Mongoose)
- JWT auth with separate customer and admin tokens
- Image uploads to Cloudinary (Multer), order emails with Nodemailer, Helmet and input validation

## How it works

1. `src/` is the TanStack Start storefront and admin. Pages render on the server and hydrate in the browser; data comes from the API through `src/lib/api.ts`.
2. `backend/` is the Express API with Mongoose models for products, categories, orders, users, reviews, CMS pages and settings. `npm run seed` fills it with a sample gadget catalogue and page content.
3. Admin routes (`/admin/*`) use the admin JWT; customers sign in at `/account`.
4. In production both parts run on Cloudflare Workers — the API inside a Durable Object that sleeps when idle. The Workers config lives on the `cloudflare-revamp` branch.

## Tech stack

| Layer | Tools |
| --- | --- |
| Storefront + admin | React 19, TanStack Start, TanStack Router and Query, TypeScript, Tailwind CSS 4, Radix UI, Framer Motion, Recharts |
| API | Node.js, Express 5, MongoDB (Mongoose), JWT, Multer + Cloudinary, Nodemailer, Helmet |
| Hosting | Cloudflare Workers |

## Getting started

```sh
git clone https://github.com/MalikAbdullahhh/sell-ecomerce-store.git
cd sell-ecomerce-store

# API
cd backend
cp .env.example .env      # set MONGODB_URI, JWT secrets, admin login, Cloudinary and SMTP values
npm install
npm run seed              # optional: sample catalogue and CMS content
npm run dev               # http://localhost:5000

# Storefront (new terminal, repo root)
cp .env.example .env      # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev
```

Open the store at the URL Vite prints, and the admin at `/myadminlogin` with the admin email and password from `backend/.env`.

## FAQ

**What is Tech Gadgets PK?**
A full-stack ecommerce website with an admin panel, built by Abdullah Malik at Fluxwright for a Pakistani tech gadgets shop. It is a working demo whose complete source code is public in this repository.

**Is it a MERN stack ecommerce project?**
Yes. It uses MongoDB, Express, React and Node.js, with TanStack Start adding server-side rendering on the React side. The API uses Mongoose, JWT authentication, Cloudinary for images and Nodemailer for emails.

**What does the admin panel include?**
A dashboard with order, revenue and status stats, plus management for products, categories, orders, reviews, testimonials, trending products, journal posts, newsletter subscribers, inquiries, users and settings. A Website module edits page content without code.

**How do customers pay?**
Checkout supports Cash on Delivery, the most common way to pay online in Pakistan, and online bank transfer. Customers can also send their order as a pre-filled WhatsApp message.

**Is it a real shop?**
No. Products, prices, stock and reviews are sample data and orders are not fulfilled. It is a starting point for a real gadgets business.

**Can I get an ecommerce website like this for my business?**
Yes. [Fluxwright](https://www.fluxwright.co) designs and builds custom ecommerce websites with admin dashboards for shops in Pakistan and abroad.

## Credits

Built by [Abdullah Malik](https://abdullahmalik.work) ([GitHub](https://github.com/MalikAbdullahhh) · [LinkedIn](https://www.linkedin.com/in/abdullahmalik7/)) at [Fluxwright](https://www.fluxwright.co). The project was started with [Lovable](https://lovable.dev) and is still connected to it.
