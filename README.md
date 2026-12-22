# JS Interview Prep

A modern, responsive JavaScript Interview Questions & Practice Platform built with React, TypeScript, and Vite.

## Features

- Browse and search JavaScript interview questions with detailed explanations, code examples, and expected output
- Filter by difficulty (Easy / Medium / Hard) and category
- Take randomized multiple-choice quizzes with instant feedback
- Track completed questions, bookmarks, and quiz history (persisted in `localStorage`)

## Tech stack

React, TypeScript, Vite, React Router, Tailwind CSS, Lucide icons.

## Getting started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — type-check and build for production
- `npm run preview` — preview the production build
- `npm run lint` — run Oxlint

## Chaat Corner storefront (`/chaat-corner`)

A standalone Indian street-food restaurant storefront, rendered without the
main app's navbar/layout.

- Real printed menu (`src/data/menuData.ts`) with search, category filters,
  price sorting, and Half/Full size selection for Chinese Special items.
- Business details centralized in `src/config/restaurantConfig.ts` (phone,
  WhatsApp number, parcel charge, delivery platforms, franchise flag).
- Shopping cart (`src/context/CartContext.tsx`) persisted in `localStorage`,
  with a ₹5 parcel charge applied once per order.
- WhatsApp checkout (`src/utils/whatsappOrder.ts`) opens a pre-filled order
  message — the order is confirmed only once the restaurant replies.
- Gallery with a lightbox, an About/Highlights/Testimonials section (sample
  reviews are clearly labelled as such), and a Contact section with a
  click-to-call button, WhatsApp button, validated contact form, and a
  franchise enquiry form (also submitted via WhatsApp).
- Brand design tokens live in `src/components/chaat_corner/styles/variables.scss`
  (colours, typography, spacing, radius, shadows, transitions); the Menu,
  Cart, Gallery, and Contact sections are styled with SCSS Modules built on
  those tokens.
- Address, opening hours, and social media links were not supplied, so they
  are shown as honest placeholders rather than invented details — update
  them with the real information before launch.

Run `npm run dev` and open `http://localhost:5173/chaat-corner` (or
`npm run build && npm run preview` for a production build).


