# ALTITUDE - Tall Women's E-commerce

ALTITUDE is a premium e-commerce front end for tall women. The idea is to sell clothing designed from the start for women around 173 cm and above, instead of treating tall sizing as an afterthought. The experience focuses on extended inseams, longer proportions, fit confidence, elegant styling, and a boutique fashion feeling.

This is a demo storefront built with Next.js, React, TypeScript, and custom CSS. It does not connect to a real payment provider or backend yet. Product, review, size, collection, and lookbook data are stored locally in TypeScript files.

## Core Idea

Most fashion stores use standard proportions and then add limited tall options. ALTITUDE flips that model: every product is presented as tall-first.

The project communicates that idea through:

- A premium editorial storefront for tall women's fashion.
- A size guide using centimeters for markets like Egypt.
- A size quiz that recommends a size based on height, build, and fit concerns.
- Product cards with stock indicators, wishlist actions, quick view, and add-to-cart behavior.
- Lookbook, collections, testimonials, and editorial sections that make the brand feel more complete.

## Main Features

- Product catalog with category filters and sorting.
- Search overlay for products, categories, and badges.
- Quick view modal with product details, sizes, reviews, and add-to-cart.
- Shopping cart drawer with subtotal, promo code, discount, and total.
- Wishlist drawer for saved products.
- Size quiz with centimeter-based height ranges.
- Size guide table with height, chest, waist, and inseam in centimeters.
- Light and dark theme toggle.
- Recently viewed product rail.
- Lookbook section for styled outfits.
- Collections grid.
- Outfit builder UI.
- Toast notifications for cart, wishlist, promo, and review actions.
- Responsive layout for desktop and mobile.

## User Experience Flow

1. The user lands on a branded hero section for ALTITUDE.
2. They can browse collections, search products, or jump to the shop.
3. In the shop, they filter by category or sort products.
4. They can open quick view to inspect a product, choose a size, and add it to cart.
5. They can save products to the wishlist.
6. They can use the size quiz or size guide to understand fit.
7. They can review cart totals, apply promo codes, and proceed toward checkout.

## Tech Stack

- Next.js 14 with the App Router.
- React 18.
- TypeScript.
- Custom CSS with CSS variables.
- ESLint with Next.js config.

## Project Structure

```text
tall-ecommerce/
├── public/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── drawers/
│   │   │   ├── Cart.tsx
│   │   │   ├── QuickView.tsx
│   │   │   └── Wishlist.tsx
│   │   ├── sections/
│   │   │   ├── Collections.tsx
│   │   │   ├── Lookbook.tsx
│   │   │   └── OutfitBuilder.tsx
│   │   ├── ui/
│   │   │   ├── Hero.tsx
│   │   │   ├── Nav.tsx
│   │   │   └── ProductCard.tsx
│   │   └── visuals/
│   │       ├── CollectionVisual.tsx
│   │       ├── IgVisual.tsx
│   │       ├── LookbookVisual.tsx
│   │       ├── ProductVisual.tsx
│   │       └── Stars.tsx
│   ├── data/
│   │   ├── constants.ts
│   │   ├── products.ts
│   │   └── reviews.ts
│   └── lib/
│       └── utils.ts
├── next.config.js
├── package.json
├── package-lock.json
├── README.md
└── tsconfig.json
```

## Important Files

`src/app/page.tsx`

The main client-side page. It owns most of the app state, including cart, wishlist, quick view, size quiz, theme, search, currency, reviews, and toast messages.

`src/app/globals.css`

Global styling for the whole storefront. It includes layout, theme variables, light mode, dark mode, animations, responsive styles, drawers, modals, product cards, and sections.

`src/data/products.ts`

The product catalog. Each product includes id, name, price, old price, badge, category, sizes, and stock by size.

`src/data/constants.ts`

Shared constants for promo codes, currencies, lookbook data, size quiz, centimeter size table, categories, sort options, Instagram posts, collections, and outfit builder product IDs.

`src/data/reviews.ts`

Review data used by product cards and quick view.

`src/lib/utils.ts`

Shared helper functions, such as average rating calculation and visual color values.

## Data Model

Products use this shape:

```ts
interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice: number | null;
  badge: string | null;
  category: string;
  sizes: string[];
  stock: Record<string, number>;
}
```

The size guide uses centimeters:

```ts
interface SizeTableRow {
  label: string;
  height: string;
  chest: string;
  waist: string;
  inseam: string;
}
```

## Current Size Guide

| Size | Height | Chest | Waist | Inseam |
| --- | --- | --- | --- | --- |
| XS | 173-178 cm | 81-84 cm | 61-64 cm | 89 cm |
| S | 173-183 cm | 86-89 cm | 66-69 cm | 91 cm |
| M | 178-185 cm | 91-94 cm | 71-74 cm | 93 cm |
| L | 180-188 cm | 97-102 cm | 76-81 cm | 94 cm |
| XL | 183-191 cm | 104-109 cm | 84-89 cm | 95 cm |
| 2X | 185-193 cm | 112-117 cm | 91-97 cm | 97 cm |

## State Management

This project currently uses React state inside `src/app/page.tsx`. There is no Redux, Zustand, database, or API layer.

Important state groups:

- Theme: dark or light mode.
- Cart: selected products, size, quantity, subtotal, discount, and total.
- Wishlist: saved products.
- Search: query and matching products.
- Quick view: selected product modal state.
- Size quiz: current step, selected answers, and result.
- Reviews: user-added reviews stored only in memory.
- Toasts: temporary feedback messages.

Because this is local state, cart, wishlist, reviews, and quiz answers reset when the page reloads.

## Running The Project

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

If PowerShell blocks `npm`, use:

```bat
npm.cmd run dev
```

Open the app:

```text
http://localhost:3000
```

## Production Build

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## Quality Checks

Run lint:

```bash
npm run lint
```

Run TypeScript checking:

```bat
.\node_modules\.bin\tsc.cmd --noEmit
```

## Known Limitations

- No real backend.
- No real checkout or payment integration.
- No user accounts.
- Cart and wishlist are not persisted to local storage.
- Product visuals are generated with CSS gradients, not real product photography.
- Outfit builder is partly scaffolded and can be expanded into a full interactive feature.
- Currency rates are static demo values.

## Suggested Future Improvements

- Add real product images.
- Save cart and wishlist to local storage.
- Add product detail pages.
- Add checkout flow.
- Add payment integration.
- Add admin product management.
- Add backend API and database.
- Add authentication.
- Add localized Arabic and English support for Egypt.
- Add EGP as the default currency for Egyptian users.
- Improve the outfit builder so users can select real products and add full outfits to cart.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Starts the local development server. |
| `npm run build` | Builds the app for production. |
| `npm run start` | Starts the production server after build. |
| `npm run lint` | Runs Next.js ESLint checks. |

## Project Status

The app currently builds and lints successfully after the recent fixes:

- TypeScript cart and product visual prop fixes.
- Working light mode toggle.
- Size guide converted to centimeters.

