# NexCart

### Customer-facing e-commerce storefront

NexCart is a responsive React storefront for discovering products, managing a shopping cart, saving items to a wishlist, and completing an authenticated checkout flow. It connects to a customer-facing API for catalogue, authentication, cart, review, wishlist, profile, and order operations.

<p>
  <a href="https://github.com/Basel-Amr/luxora-ecommerce"><img src="https://img.shields.io/badge/repository-GitHub-181717?logo=github" alt="GitHub repository" /></a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=20232A" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
</p>

> This repository contains the NexCart frontend. A running API configured through `VITE_API_BASE_URL` is required for catalogue and customer features.

## Contents

- [Overview](#overview)
- [Features](#features)
- [Screenshots and media](#screenshots-and-media)
- [Technology](#technology)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Project structure](#project-structure)
- [Architecture and implementation](#architecture-and-implementation)
- [Customer workflow](#customer-workflow)
- [Testing and validation](#testing-and-validation)
- [Future improvements](#future-improvements)
- [Author](#author)
- [License](#license)

## Overview

NexCart provides a modern shopping experience across a public storefront and authenticated customer area. Visitors can browse products and product details, search and filter the catalogue, read reviews, and access support information. Signed-in customers can manage their cart and wishlist, maintain their profile, save delivery addresses locally, place orders, review order history, and download an order receipt.

The UI uses a dark-first visual theme with responsive layouts, loading states, empty states, error recovery, toast feedback, and reusable product, cart, checkout, order, profile, and information components.

## Features

### Storefront

- Homepage with hero content, categories, featured products, “how it works,” benefits, and newsletter UI.
- Paginated product catalogue with search, category, brand, price-range, tag, and sort parameters supported by the API layer.
- Product detail pages with image gallery, stock-aware purchase actions, sharing options, ratings, and customer reviews.
- Responsive navigation, mobile menu, dark/light theme switching, and a not-found route.
- FAQ, contact, shipping, and returns information pages.

### Customer account

- Registration with email OTP verification.
- Login, logout, current-user restoration, and password reset through OTP.
- Protected account routes for profile, wishlist, orders, and order details.
- Profile updates for username, phone, and avatar.
- Wishlist add, remove, clear, refresh, and optimistic UI behavior.
- Order filtering, pagination, detail views, and cancellation for eligible orders.

### Cart and checkout

- Server-backed cart with quantity updates, item removal, clear-cart, coupon apply/remove, and save-for-later wishlist actions.
- Checkout progress layout with saved delivery addresses and a local address manager.
- Supported order payment values: cash, Stripe, PayPal, and Paymob.
- Card fields, saved-card metadata, and PayPal/Paymob panels are explicitly presented as demo experiences. The current frontend does not process a real provider transaction.
- Order confirmation with receipt details and downloadable PDF receipt generation.

## Screenshots and media

No application screenshots or demo video are currently present in the repository. The only visual asset found is the NexCart logo:

![NexCart logo](public/logo/NexCart-logo.png)

Adding real desktop, mobile, and checkout screenshots would make the repository easier to evaluate visually. No external or fabricated image links are used here.

## Technology

### Core

- **React 19** with JSX and React Hooks
- **Vite 8** for development and production builds
- **JavaScript** with ES modules
- **Tailwind CSS 4** through `@tailwindcss/vite`
- CSS files for theme, authentication, shop, product, toast, and utility styles

### Supporting libraries

- **React Router DOM** for nested layouts, public/protected routes, and navigation
- **Axios** for the API client and JWT bearer-token interceptor
- **React Hook Form** for form handling
- **React Toastify** for user notifications
- **Lucide React**, **React Icons**, and **Font Awesome** for icons
- **jsPDF** and **jsPDF AutoTable** for receipt generation
- **Recharts** is included as a project dependency for charting needs
- **ESLint** with React Hooks and React Refresh rules

## Getting started

### Prerequisites

- Node.js 20.19+ or a compatible newer Node.js release
- npm
- Access to the NexCart customer API base URL

### Installation

```bash
git clone https://github.com/Basel-Amr/nexcart-storefront.git
cd nextcart-storefront
npm install
```

Create a local environment file as described below, then start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

### Production build

```bash
npm run build
npm run preview
```

## Environment variables

Create `.env.local` in the project root:

```env
VITE_API_BASE_URL=https://your-api.example.com
```

`VITE_API_BASE_URL` is required. The Axios client trims trailing slashes, uses a 15-second timeout, sends JSON headers, and attaches the JWT stored under `nexcart-auth-token` to authenticated requests.

The product sharing utility also supports an optional `VITE_PUBLIC_APP_URL` value when share links must use a public origin different from the current browser origin:

```env
VITE_PUBLIC_APP_URL=https://your-storefront.example.com
```

Do not commit `.env.local` or expose API keys in source control.

## Project structure

```text
.
├── public/
│   └── logo/                  # NexCart brand asset
├── src/
│   ├── api/                   # Axios client and customer API services
│   ├── components/            # Reusable UI grouped by feature
│   ├── constants/             # Store messages and information content
│   ├── context/               # Auth, cart, wishlist, theme, and UI contexts
│   ├── data/                  # Navigation and profile data
│   ├── hooks/                 # Product, order, review, cart, auth, and wishlist hooks
│   ├── layouts/               # Main storefront and purchase-flow layouts
│   ├── pages/                 # Storefront, auth, account, purchase, and info pages
│   ├── routes/                # Route paths and public/protected route guards
│   ├── services/              # Local delivery-address persistence
│   ├── styles/                # Global, theme, page, and component styles
│   ├── utils/                 # Cart, order, sharing, storage, and receipt helpers
│   ├── App.jsx                # Application shell and toast container
│   └── main.jsx               # React entry point and provider composition
├── .env.example               # API environment variable template
├── eslint.config.js           # ESLint flat configuration
├── index.html                 # Vite HTML entry and metadata
├── package.json               # Scripts and dependencies
└── vite.config.js             # Vite, React Compiler, Babel, and Tailwind plugins
```

## Architecture and implementation

### Provider composition

`main.jsx` composes the application with `ThemeProvider`, `BrowserRouter`, `AuthProvider`, `CartProvider`, `WishlistProvider`, and `FlyingProductProvider`. This keeps session state and cross-page commerce state available to the relevant routes without introducing a separate global state library.

### Routing

`AppRoutes.jsx` separates:

- Public storefront and information pages.
- Guest-only authentication pages through `PublicRoute`.
- Authenticated account and purchase pages through `ProtectedRoute`.
- Shared `MainLayout` and `PurchaseFlowLayout` wrappers.

### API and persistence

- API modules under `src/api/` are focused by domain and return `response.data`.
- Axios adds the JWT bearer token from browser `localStorage` to protected requests.
- Cart, wishlist, products, reviews, users, and orders are synchronized with the backend.
- Delivery addresses and saved-card metadata are stored locally in the browser; they are not exposed as backend address operations.
- Components own user-facing error messages and toast notifications while the API layer preserves Axios response details.

### Checkout and receipts

Checkout validates the selected address and payment state before calling `POST /orders`. Cash orders can proceed directly; card, PayPal, and Paymob experiences require the corresponding demo UI state. After a successful order, the confirmation page can reload order details and `generateOrderReceipt.js` creates an A4 PDF using jsPDF and AutoTable.

## Customer workflow

1. Browse the homepage or open the shop catalogue.
2. Search, filter, sort, and open a product detail page.
3. Sign in or register with the OTP flow to use customer actions.
4. Add products to the server-backed cart or wishlist.
5. Review quantities and coupons in the cart.
6. Select or save a delivery address and choose a payment experience.
7. Place the order through the configured API.
8. Review the confirmation, order history, order details, and downloadable receipt.

## Testing and validation

The repository does not currently contain automated test files or a test script. Available quality commands are:

```bash
npm run lint
npm run build
```

These commands validate ESLint rules and the Vite production bundle. They do not replace end-to-end verification against a running API.

## Future improvements

- Add automated unit, integration, and end-to-end coverage.
- Connect real payment-provider authorization and payment-status flows.
- Add a deployment configuration and a published live demo.
- Move delivery addresses and saved payment metadata to secure backend services where appropriate.
- Add stronger accessibility testing and keyboard-flow coverage.
- Add product comparison, richer filtering, and improved search suggestions.
- Add error monitoring and clearer offline/network recovery behavior.

## Author

**Basel Amr** — Frontend / Full Stack Developer, Cairo, Egypt

- [GitHub](https://github.com/Basel-Amr)
- [LinkedIn](https://www.linkedin.com/in/baselamrbarakat)
- [HackerRank](https://www.hackerrank.com/profile/BaselAmr1998)
- [Kaggle](https://www.kaggle.com/baselamr1998)

## License

No license has been specified for this project yet.
