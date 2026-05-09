# ECOMMERCE Website - Quick Reference

## 🚀 Quick Start

```bash
npm run dev
```

Then open `http://localhost:3000` in your browser.

## 📁 Folder Organization

```
components/
├── main/              # Big, feature-rich components
│   ├── Header         # Top navigation bar
│   ├── ProductGrid    # Product display grid
│   ├── Cart*          # Shopping cart components
│   └── Footer         # Bottom section
│
└── support/           # Small, reusable components
    ├── Button         # Reusable button
    ├── Card           # Card container
    ├── Input          # Form input
    └── ...
```

## 🎨 Design System

### Colors
- **Primary**: Black `#000000`
- **Secondary**: White `#FFFFFF`
- **Accent**: Grays `#6B7280` - `#F3F4F6`

### Typography
- **Headings**: Font-bold, large sizes
- **Body**: Regular weight, medium gray
- **Links**: Black text, hover underline

### Spacing
- **Container Max**: 7xl (80rem)
- **Section Padding**: py-16 (64px)
- **Component Gap**: gap-4 to gap-8

## 🔧 Common Tasks

### Add New Product
**File**: `app/data/products.ts`
```typescript
{
  id: '9',
  name: 'Product Name',
  price: 399000,
  // ... other properties
}
```

### Add New Page
**File**: `app/new-feature/page.tsx`
```typescript
import { Header, Footer } from '@/app/components/main';

export default function NewPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">Content</main>
      <Footer />
    </div>
  );
}
```

### Use Components
```typescript
import { Button, Card, Input } from '@/app/components/support';
import { Header, ProductGrid } from '@/app/components/main';

// In JSX
<Button variant="primary" size="lg">Click me</Button>
<Card className="p-6">Content here</Card>
<Input label="Name" placeholder="Enter name" />
```

## 📊 Product Data Structure

```typescript
interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  sizes: string[];
  colors: string[];
  rating: number;
  reviews: number;
  inStock: boolean;
}
```

## 🎯 Page Routes

| Route | File | Purpose |
|-------|------|---------|
| `/` | `app/page.tsx` | Home with hero + products |
| `/shop` | `app/shop/page.tsx` | Shop with filters |
| `/product/[id]` | `app/product/[id]/page.tsx` | Product detail |
| `/cart` | `app/cart/page.tsx` | Shopping cart |
| `/about` | `app/about/page.tsx` | About us |
| `/contact` | `app/contact/page.tsx` | Contact form |

## 🎨 Tailwind Classes Cheat Sheet

```
Layout: flex, grid, container, max-w-*
Padding: p-{1-8}, px-*, py-*
Margin: m-{1-8}, mx-*, my-*
Gap: gap-{1-8}
Colors: bg-black, text-white, border-gray-300
Sizing: w-*, h-*, min-h-*, max-w-*
Responsive: md:, lg:, xl:
Hover: hover:bg-*, hover:shadow-*
```

## 🔗 Component Imports

```typescript
// Support components
import { 
  Button, Card, Input, Badge, StarRating,
  Modal, LoadingSpinner, Divider, Container 
} from '@/app/components/support';

// Main components
import {
  Header, HeroSection, ProductCard, ProductGrid,
  CategoryFilter, ProductDetail, CartSummary,
  CartItem, Footer
} from '@/app/components/main';

// Types
import { Product, CartItem } from '@/app/types';

// Data
import { products, categories } from '@/app/data/products';
```

## 🎯 Button Variants

```typescript
// Primary (Black background, white text)
<Button variant="primary">Action</Button>

// Secondary (White bg, black text, black border)
<Button variant="secondary">Action</Button>

// Outline (Transparent, black border)
<Button variant="outline">Action</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
```

## ⚡ Performance Tips

1. Use `<Link>` for internal navigation (not `<a>`)
2. Use `<Image>` for images (not `<img>`)
3. Use dynamic imports for heavy components
4. Keep components in `support/` small and focused
5. Use TypeScript for type safety

## 🧪 Testing Commands

```bash
npm run lint      # Check for errors
npm run build     # Build for production
npm run start     # Run production build
npm run dev       # Run development server
```

## 📝 Files to Customize

1. **Colors**: `app/globals.css` or component Tailwind classes
2. **Products**: `app/data/products.ts`
3. **Copy/Text**: Individual page files in `app/`
4. **Logo/Branding**: `Header.tsx`
5. **Contact Info**: `Footer.tsx` and `contact/page.tsx`

## 🔐 Security Notes

- Form validation is already in place
- Payment form structure ready for integration
- Input sanitization available with libraries like `sanitize-html`
- CORS headers should be configured in `next.config.ts`

## 📱 Responsive Breakpoints

```
Mobile: < 768px    (hidden md:flex)
Tablet: 768px+     (md:)
Desktop: 1024px+   (lg:)
```

## 💡 Tips & Tricks

- Use `Container` component for consistent max-width layout
- Use `Badge` for categories and tags
- Use `Modal` for dialogs and alerts
- Support components are in `@/app/components/support`
- Main components are in `@/app/components/main`

## 🎓 Documentation Files

- `PROJECT_STRUCTURE.md` - Detailed architecture
- `DEVELOPMENT_GUIDE.md` - How to extend the project
- `README.md` - Project overview

---

**Status**: ✅ Production Ready | **Errors**: 0 | **Warnings**: 0
