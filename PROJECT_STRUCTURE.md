# ECOMMERCE - Premium Clothing Store

A modern e-commerce website for premium clothing with a black and white design concept, built with Next.js 16, React 19, and Tailwind CSS.

## 🏗️ Project Structure

```
app/
├── components/
│   ├── main/                    # Main Components
│   │   ├── Header.tsx          # Navigation header with cart counter
│   │   ├── HeroSection.tsx     # Hero banner section
│   │   ├── ProductCard.tsx     # Individual product card component
│   │   ├── ProductGrid.tsx     # Product grid layout
│   │   ├── CategoryFilter.tsx  # Category filter/navigation
│   │   ├── ProductDetail.tsx   # Detailed product view
│   │   ├── CartItem.tsx        # Cart item component
│   │   ├── CartSummary.tsx     # Cart order summary
│   │   ├── Footer.tsx          # Footer section
│   │   └── index.ts            # Main components export
│   │
│   └── support/                 # Reusable Support Components
│       ├── Button.tsx          # Customizable button (primary, secondary, outline)
│       ├── Card.tsx            # Card container component
│       ├── Input.tsx           # Form input component
│       ├── Badge.tsx           # Badge/tag component
│       ├── StarRating.tsx      # Star rating display
│       ├── LoadingSpinner.tsx  # Loading state component
│       ├── Modal.tsx           # Modal dialog component
│       ├── Divider.tsx         # Divider line component
│       ├── Container.tsx       # Max-width container
│       └── index.ts            # Support components export
│
├── data/
│   └── products.ts             # Product data and categories
│
├── types/
│   └── index.ts                # TypeScript type definitions
│
├── (pages)
│   ├── page.tsx                # Home page with hero and products
│   ├── shop/page.tsx           # Shop page with filters and sorting
│   ├── cart/page.tsx           # Shopping cart page
│   ├── about/page.tsx          # About us page
│   ├── contact/page.tsx        # Contact form page
│   └── product/[id]/page.tsx   # Dynamic product detail page
│
├── layout.tsx                   # Root layout with metadata
├── globals.css                  # Global styles with Tailwind
└── page.tsx                     # Home page component

```

## 🎨 Design Features

### Color Scheme
- **Primary**: Black (#000000)
- **Secondary**: White (#FFFFFF)
- **Accent**: Gray shades (#E5E7EB - #1F2937)
- Timeless black and white aesthetic with gray accents

### Component Structure

#### Main Components (Large, feature-rich)
- **Header**: Sticky navigation with responsive mobile menu and cart counter
- **HeroSection**: Eye-catching introduction with CTA buttons
- **ProductCard**: Showcases products with images, price, ratings, and colors
- **ProductGrid**: Responsive grid layout for product display
- **CategoryFilter**: Filter products by category with responsive dropdown
- **ProductDetail**: Full product information, color/size selection, quantity
- **CartItem**: Display and manage cart items
- **CartSummary**: Order totals, shipping, tax calculations
- **Footer**: Company info, links, and contact details

#### Support Components (Reusable, atomic)
- **Button**: Multiple variants (primary, secondary, outline) and sizes (sm, md, lg)
- **Card**: Flexible container with optional hover effects
- **Input**: Form input with labels and error handling
- **Badge**: Status badges and category tags
- **StarRating**: Display product ratings and review count
- **Modal**: Reusable dialog/modal component
- **Container**: Max-width wrapper for consistent layout
- **Divider**: Visual separator line
- **LoadingSpinner**: Loading animation

## 📄 Pages

### Home (`/`)
- Hero section with main CTA
- Featured products with category filter
- Features/benefits section
- Responsive mobile navigation

### Shop (`/shop`)
- Browse all products
- Filter by category
- Sort by: newest, price (low/high), rating
- Product grid with quick add to cart

### Product Detail (`/product/[id]`)
- Full product information
- Multiple images (color options represented with color swatches)
- Size and color selection
- Quantity picker
- Customer ratings and reviews
- Related products section

### Cart (`/cart`)
- Review cart items
- Update quantities
- Remove items
- Order summary with:
  - Subtotal
  - Shipping costs
  - Tax calculation (10%)
  - Final total
- Continue shopping or checkout options

### About (`/about`)
- Company story
- Core values
- Why choose us section
- Quality, sustainability, customer service focus

### Contact (`/contact`)
- Contact information
- Contact form
- Business hours
- FAQ section with expandable Q&A

## 🛠️ Tech Stack

- **Framework**: Next.js 16.2.1
- **React**: 19.2.4
- **Styling**: Tailwind CSS 4 with PostCSS
- **Language**: TypeScript 5
- **Development**: ESLint 9

## 📦 Product Data

Sample products included with:
- Product ID, name, category, price
- Description and availability status
- Multiple colors (Black, White, Gray)
- Multiple sizes (XS-XXL for shirts, numeric for pants)
- Customer ratings and review counts
- Product images (emoji placeholders for demo)

## 🎯 Key Features

✅ **Responsive Design** - Mobile-first approach, works on all devices
✅ **Black & White Theme** - Clean, modern aesthetic
✅ **Product Management** - Browse, filter, sort, and detail views
✅ **Shopping Cart** - Add items, manage quantities, calculate totals
✅ **Type-Safe** - Full TypeScript support
✅ **Component Reusability** - Well-organized support components
✅ **SEO Friendly** - Metadata configuration in layout
✅ **Performance** - Optimized with Next.js best practices

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit `http://localhost:3000` to view the application.

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔄 Component Import Examples

```tsx
// Main components
import { Header, ProductGrid, Footer } from '@/app/components/main';

// Support components
import { Button, Card, Input, Badge } from '@/app/components/support';

// Types
import { Product, CartItem } from '@/app/types';

// Data
import { products, categories } from '@/app/data/products';
```

## 🎨 Button Variants

```tsx
// Primary (Black background)
<Button variant="primary">Click me</Button>

// Secondary (White with black border)
<Button variant="secondary">Click me</Button>

// Outline (Transparent with black border)
<Button variant="outline">Click me</Button>
```

## 📐 Tailwind Customization

The project uses Tailwind CSS v4 with custom color scheme:
- Black (#000) for primary actions
- Gray shades for borders and backgrounds
- White (#fff) for cards and secondary buttons
- Red (#DC2626) for error states
- Green (#10B981) for success states
- Yellow (#FBBF24) for ratings

## 🔐 Security

- Protected checkout (form validation)
- Secure payment form structure
- Form submission validation
- Input sanitization ready

## 📝 License

This is a template project for educational purposes.

## 🤝 Contributing

Feel free to extend and customize this template for your own e-commerce needs!

---

Built with ❤️ using Next.js and Tailwind CSS
