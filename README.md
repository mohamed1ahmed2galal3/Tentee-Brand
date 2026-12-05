# tentee

A bilingual (English / Arabic) streetwear e-commerce storefront built with **React** and **Vite** for the **tentee®** clothing brand. Designed as a zero-backend static Single-Page Application (SPA), it showcases seasonal drops, supports full LTR/RTL switching, persists the shopping cart in `localStorage`, and submits orders directly via pre-filled WhatsApp messages.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [Technologies Used](#technologies-used)
- [Project Architecture](#project-architecture)
- [Folder Structure](#folder-structure)
- [Installation and Setup](#installation-and-setup)
- [Configuration & Environment Variables](#configuration--environment-variables)
- [Running the Project](#running-the-project)
- [External Integrations (WhatsApp Checkout)](#external-integrations-whatsapp-checkout)
- [Client-Side Data & Persistence](#client-side-data--persistence)
- [Authentication and Authorization](#authentication-and-authorization)
- [Testing](#testing)
- [Error Handling](#error-handling)
- [Future Improvements](#future-improvements)

---

## Project Overview

**tentee** is a lightweight storefront application tailored for small-batch streetwear drops (currently configured for **Drop 001** featuring two crewneck sweatshirts).

Instead of requiring a dedicated backend server, database, or payment gateway, the application:
- Serves a static catalog defined in `src/data/products.js`.
- Automatically discovers product and lookbook media files placed in `public/`.
- Stores user preferences and cart items locally in the browser.
- Formats validated customer orders into structured, localized WhatsApp deep links (`https://wa.me/...`) so customers can confirm orders directly with the store owner.

---

## Key Features

- **Bilingual Localization (EN / AR) with Automatic RTL/LTR Switching**:
  - Full English (`ltr`) and Arabic (`rtl`) translations managed in `src/i18n.js`.
  - Dynamically updates `document.documentElement.lang` and `document.documentElement.dir`, and switches typography (`Barlow Condensed` / `DM Sans` / `JetBrains Mono` for English; `Cairo` for Arabic).
- **Hero Showcase & Lookbook**:
  - Full-viewport hero section featuring an autoplay, muted, looping background video (`public/video/hero.mp4`) and a featured lookbook card (`public/images/hero/lookbook.*`).
- **Interactive Drop Catalog & Filtering**:
  - Filterable product grid (`All pieces`, `Signature`, `Graphic`) with live product counts and responsive cards linking to individual product detail pages.
- **Product Detail Page (PDP)**:
  - Multi-image gallery supporting up to 8 images per product with arrow navigation, slide counter, and clickable thumbnails.
  - Size selector driven by `SIZES` in `src/config.js`, with support for marking specific sizes as sold out (`soldOut`).
  - Interactive **Size Guide** modal displaying `public/images/size-chart.png` (when present), dismissible via backdrop click, close button, or `Escape`.
  - Quantity selector (clamped from `1` to `10` per add-to-cart action).
- **Slide-Over Cart Drawer & WhatsApp Checkout**:
  - Persistent cart supporting item addition, quantity adjustments (up to `20` per line), and item removal.
  - Delivery details form (Full name and Full address) with inline validation.
  - One-click generation of a formatted, localized WhatsApp order message.
- **Automatic Media Discovery & Placeholders**:
  - `SmartImage.jsx` probes `jpg`, `jpeg`, `webp`, and `png` extensions at runtime and displays dimension-labeled placeholders if assets are missing.
- **Demo Newsletter Signup**:
  - Client-side email subscription form in the landing page footer area (explicitly marked in the UI as demo-only; no email is transmitted or stored).

---

## Technologies Used

| Category | Technology | Version / Details | Source |
| :--- | :--- | :--- | :--- |
| **UI Library** | React | `^18.3.1` | `package.json` |
| **DOM Renderer** | React DOM | `^18.3.1` | `package.json` |
| **Routing** | React Router DOM | `^6.26.2` (`HashRouter`) | `package.json`, `src/main.jsx` |
| **Build Tool** | Vite | `^5.4.8` (`base: "./"`) | `package.json`, `vite.config.js` |
| **Vite Plugin** | `@vitejs/plugin-react` | `^4.3.1` | `package.json` |
| **Styling** | Custom CSS | CSS Custom Properties, CSS Grid/Flexbox, Logical Properties (`src/styles.css`) | `src/styles.css` |
| **Typography** | Google Fonts | `Barlow Condensed`, `Outfit`, `DM Sans`, `JetBrains Mono`, `Cairo` | `index.html` |

---

## Project Architecture

The application is structured as a client-side React SPA using `HashRouter` and relative asset paths (`base: "./"` in `vite.config.js`), allowing the compiled `dist/` bundle to be deployed on any static host or subdirectory without server-side rewrite rules.

### Component & State Flow

1. **Bootstrap (`src/main.jsx`)**:
   - Wraps `<App />` in `React.StrictMode`, `HashRouter`, and `AppProvider`, and loads global styles from `src/styles.css`.
2. **Routing & Scroll Management (`src/App.jsx`)**:
   - `/` renders `<Home />` (`Hero`, `Marquee`, `Drop`, `Mindset`, `Newsletter`).
   - `/product/:slug` renders `<ProductPage />`.
   - `*` (fallback) renders `<Home />`.
   - `ScrollManager` smoothly scrolls to section IDs passed via navigation `state.scrollTo` (e.g., `#drop`, `#universe`), or resets scroll to `(0, 0)` on route changes.
   - `Header`, `Footer`, and `CartDrawer` persist across all routes.
3. **Global Context (`src/context/AppContext.jsx`)**:
   - Centralizes `lang`, `t` (active translation dictionary), `items`, `lines` (cart items joined with catalog metadata), `count`, `total`, `cartOpen`, currency formatting (`money`), cart mutations (`addItem`, `setQty`, `removeItem`), and `buildWhatsAppUrl`.
4. **Asset Resolution (`src/components/SmartImage.jsx`)**:
   - `probe(path)` tests extensions `["jpg", "jpeg", "webp", "png"]` using `new Image()` against `import.meta.env.BASE_URL` and caches resolved promises in an in-memory `Map`.
   - `useProductImages(slug, max)` probes `images/products/<slug>/1` through `max` in parallel.

---

## Folder Structure

```text
Tentee/
├── index.html                           # HTML entry point & Google Fonts links
├── package.json                         # Project metadata, scripts, and dependencies
├── package-lock.json                    # Locked npm dependency tree
├── vite.config.js                       # Vite config with React plugin and base: "./"
├── .gitignore                           # Git ignore rules
├── css-to-append-at-end-of-styles.css   # Standalone copy of size-guide modal CSS (already included in src/styles.css)
├── README.md                            # Project documentation
├── public/                              # Static assets copied as-is to dist/
│   ├── images/
│   │   ├── size-chart.png               # Size guide chart displayed in PDP modal
│   │   ├── hero/
│   │   │   └── lookbook.jpg             # Hero lookbook card image (1800 × 1000)
│   │   └── products/
│   │       ├── signature/
│   │       │   └── 1.jpeg ... 6.jpeg    # Signature Crew product gallery images
│   │       └── unseen/
│   │           └── 1.jpeg ... 6.jpeg    # Unseen Crew product gallery images
│   └── video/
│       └── hero.mp4                     # Hero background video (muted autoplay loop)
└── src/
    ├── main.jsx                         # React root, HashRouter, and AppProvider setup
    ├── App.jsx                          # Route definitions, layout shell, and ScrollManager
    ├── config.js                        # Storefront constants (WhatsApp number, currency, sizes)
    ├── i18n.js                          # English (en) & Arabic (ar) UI strings and WA templates
    ├── styles.css                       # Complete application stylesheet (dark/pink theme + RTL)
    ├── context/
    │   └── AppContext.jsx               # Global state for language, cart, and WhatsApp URL builder
    ├── data/
    │   └── products.js                  # Product catalog array and getProduct(slug) helper
    ├── components/
    │   ├── Header.jsx                   # Sticky announcement bar, nav links, lang & cart toggles
    │   ├── Footer.jsx                   # Brand mark, copyright, and back-to-top link
    │   ├── CartDrawer.jsx               # Slide-over cart, Qty control, delivery form & WA checkout
    │   └── SmartImage.jsx               # Runtime image extension prober, Frame, and Photo components
    └── pages/
        ├── Home.jsx                     # Landing page (Hero, Marquee, Drop, Mindset, Newsletter)
        └── ProductPage.jsx              # Product gallery, size/qty selectors, size guide modal
```

---

## Installation and Setup

### Prerequisites

- **Node.js** (v18+ recommended for Vite 5) and **npm**.

### Setup Steps

1. Clone or download the repository:
   ```bash
   git clone <repository-url>
   cd Tentee
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

---

## Configuration & Environment Variables

### Environment Variables

This project **does not use environment variables** (`.env` is listed in `.gitignore` as part of standard project hygiene, and no `import.meta.env.VITE_*` variables are referenced in the source code).

### Storefront Configuration

All site, catalog, and copy settings are edited directly in `src/`:

1. **WhatsApp, Currency, and Sizes (`src/config.js`)**:
   ```js
   // International format, digits only (no "+" and no leading "0")
   export const WHATSAPP_NUMBER = "20XXXXXXXXXX";

   export const CURRENCY = { en: "EGP", ar: "ج.م" };
   export const SIZES = ["S", "M", "L", "XL", "XXL"];
   ```

2. **Products (`src/data/products.js`)**:
   - Edit `products` to add/update items, pricing (`price`), out-of-stock sizes (`soldOut: ["XXL"]`), filter category (`"signature"` or `"graphic"`), color swatch hex (`swatch`), and localized descriptions (`details.en` / `details.ar`).

3. **Translations (`src/i18n.js`)**:
   - Edit `dict.en` and `dict.ar` to customize storefront copy, navigation labels, error messages, and WhatsApp order templates (`wa`).

4. **Media Assets (`public/`)**:
   - **Hero Video**: `public/video/hero.mp4` (optional poster: `public/video/hero-poster.jpg`).
   - **Hero Lookbook Image**: `public/images/hero/lookbook.<ext>` (recommended `1800 × 1000`).
   - **Size Chart**: `public/images/size-chart.<ext>` (currently `public/images/size-chart.png`; if removed, the "Size guide" button hides automatically).
   - **Product Images**: `public/images/products/<slug>/1.<ext>` through `8.<ext>` (recommended `1600 × 2000`, `4:5` portrait). Supported extensions: `.jpg`, `.jpeg`, `.webp`, `.png`. Image `1` is used as the product card cover and cart thumbnail.

---

## Running the Project

Available npm scripts defined in `package.json`:

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with hot module replacement (HMR). |
| `npm run build` | Bundles the production build into the `dist/` directory. |
| `npm run preview` | Serves the compiled `dist/` build locally for production verification. |

### Deployment

Run `npm run build` and upload the contents of `dist/` to any static hosting provider (e.g., GitHub Pages, Netlify, Vercel, Cloudflare Pages, or an Apache/Nginx subfolder). Because `vite.config.js` sets `base: "./"` and `src/main.jsx` uses `HashRouter`, client-side routes work without custom server fallback rules.

---

## External Integrations (WhatsApp Checkout)

There is **no backend API** in this repository. Checkout is handled entirely on the client by `buildWhatsAppUrl` in `src/context/AppContext.jsx` and `confirm` in `src/components/CartDrawer.jsx`.

When the user submits valid delivery details, the app constructs and opens:

```text
https://wa.me/<WHATSAPP_NUMBER>?text=<URL_ENCODED_MESSAGE>
```

### Generated Message Format (English Example)

```text
Hello tentee 👋 I'd like to place an order:

1) Signature Crew
   Color: Grey / Hot pink
   Size: L
   Qty: 1
   850 EGP

Total: 850 EGP

Name: <Customer Name>
Address: <Customer Delivery Address>

Thank you!
```

*(An equivalent Arabic template is generated when `lang === "ar"`.)*

---

## Client-Side Data & Persistence

There is **no database**. Catalog data is static, and user session state is persisted via browser `localStorage`:

### `localStorage` Keys (`src/context/AppContext.jsx`)

| Key | Type | Default | Purpose |
| :--- | :--- | :--- | :--- |
| `tentee_lang` | `"en" \| "ar"` | `"en"` | Persists the active UI language and document direction (`ltr` / `rtl`). |
| `tentee_cart` | `Array<{ slug: string, size: string, qty: number }>` | `[]` | Persists shopping cart line items across page reloads. |

### Product Schema (`src/data/products.js`)

| Field | Type | Description |
| :--- | :--- | :--- |
| `slug` | `string` | Unique URL identifier and `public/images/products/<slug>/` folder name. |
| `code` | `string` | Display index code (e.g., `"001"`). |
| `filter` | `"signature" \| "graphic"` | Category key used by the Drop filter tabs on the home page. |
| `badge` | `{ en: string, ar: string }` | Localized badge displayed on cards and the PDP. |
| `name` | `{ en: string, ar: string }` | Localized product title. |
| `color` | `{ en: string, ar: string }` | Localized colorway & garment type label. |
| `price` | `number` | Unit price in `CURRENCY` (currently `850` EGP). |
| `soldOut` | `string[]` | Size codes from `SIZES` to disable on the PDP. |
| `swatch` | `string` | Hex color code rendered beside the colorway label. |
| `details` | `{ en: string[], ar: string[] }` | Localized garment specification bullet points. |

---

## Authentication and Authorization

This application **does not implement authentication, user accounts, or role-based authorization**. All routes and checkout actions are publicly accessible to any visitor.

---

## Testing

Automated tests and linting scripts are **not configured** in this project (there are no test frameworks in `package.json` and no test files in the repository).

Manual verification can be performed by running `npm run dev` or `npm run build && npm run preview` and verifying:
- Language toggle (`EN` / `عربي`) and RTL/LTR layout switching.
- Product filtering on `/` and navigation to `/product/signature` and `/product/unseen`.
- Size selection, quantity limits, size guide modal, cart persistence across reloads, form validation, and WhatsApp link generation.

---

## Error Handling

The application implements the following client-side safeguards:

- **Invalid Routes & Unknown Products**:
  - Unknown product slugs on `/product/:slug` redirect cleanly to `/` via `<Navigate to="/" replace />` (`src/pages/ProductPage.jsx`).
  - Unmatched routes fall back to `<Home />` (`src/App.jsx`).
- **Missing Media Assets**:
  - `SmartImage.jsx` probes multiple image extensions and renders a styled `.ph` fallback box showing expected dimensions and file path if no image is found.
  - `Home.jsx` attaches an `onError` handler to the hero `<video>` and `<source>` elements to unmount the video element cleanly if `hero.mp4` fails to load.
- **Storage Safety**:
  - `read` and `write` helpers in `src/context/AppContext.jsx` wrap `localStorage` access and `JSON.parse` in `try/catch` blocks to prevent crashes when storage is restricted or corrupted.
- **Form & Selection Validation**:
  - `ProductPage.jsx` prevents adding to cart without a selected size and displays a localized warning (`pickSize`).
  - `CartDrawer.jsx` validates that `name.trim().length >= 2` and `address.trim().length >= 6` before launching WhatsApp, displaying field-level errors (`aria-invalid` + `.err`).
- **Quantity Bounds**:
  - PDP quantity is clamped to `1`–`10` (`ProductPage.jsx`), and cart line quantities are capped at `20` (`AppContext.jsx`).
- **Popup Blocker Fallback**:
  - In `CartDrawer.jsx`, if `window.open(url, "_blank", "noopener")` is blocked by the browser, the app falls back to navigating via `window.location.href = url`.

---

## Future Improvements

The following enhancements are suggested based on the current implementation (not currently present in the codebase):

- **Backend Newsletter Integration**: Connect the landing page newsletter form in `src/pages/Home.jsx` (currently demo-only) to an email marketing API or backend endpoint.
- **Automated Testing & Linting**: Add ESLint, Vitest, and React Testing Library to test cart state mutations, validation rules, and WhatsApp URL formatting.
- **Dynamic Inventory / Backend Checkout**: Integrate a backend or headless commerce API if real-time stock tracking or online payment processing is needed beyond WhatsApp ordering.
