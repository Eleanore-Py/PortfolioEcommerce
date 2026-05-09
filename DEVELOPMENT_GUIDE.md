# Development Guide

## How to Add a New Product

1. Open `app/data/products.ts`
2. Add a new product object to the `products` array:

```typescript
{
  id: '9',
  name: 'New Product Name',
  category: 'Category Name',
  price: 399000,
  image: '/products/new-product.jpg',
  description: 'Product description',
  sizes: ['XS', 'S', 'M', 'L', 'XL'],
  colors: ['Black', 'White', 'Gray'],
  rating: 4.5,
  reviews: 100,
  inStock: true,
}
```

## How to Add a New Category

1. Open `app/data/products.ts`
2. Add to the `categories` array:

```typescript
export const categories = [
  'All',
  'T-Shirt',
  'New Category', // Add here
  // ... more categories
];
```

## How to Create a New Component

### Support Component (Small, reusable)

1. Create file in `app/components/support/`
2. Example: `app/components/support/MyComponent.tsx`

```typescript
interface MyComponentProps {
  label: string;
  value: string;
}

export default function MyComponent({ label, value }: MyComponentProps) {
  return <div className="bg-white border-2 border-black p-4">{label}: {value}</div>;
}
```

3. Add to `app/components/support/index.ts` export

### Main Component (Large, feature-rich)

1. Create file in `app/components/main/`
2. Example: `app/components/main/MyFeature.tsx`

```typescript
import { Container, Button } from '../support';

export default function MyFeature() {
  return (
    <section className="py-16 bg-white">
      <Container>
        <h2 className="text-3xl font-bold text-black">Feature Title</h2>
      </Container>
    </section>
  );
}
```

## How to Add a New Page

1. Create a new file in `app/` or a subdirectory
2. Example: `app/new-page/page.tsx`

```typescript
import { Header, Footer } from '@/app/components/main';
import { Container } from '@/app/components/support';

export default function NewPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="py-16 bg-white">
          <Container>
            <h1 className="text-4xl font-bold text-black">New Page</h1>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
```

## How to Customize Colors

The project uses a strict black and white color scheme. To modify:

1. **Global changes** - Edit `app/globals.css`
2. **Component-specific** - Modify Tailwind classes in component files

Common color classes:
- Black: `bg-black`, `text-black`, `border-black`
- White: `bg-white`, `text-white`
- Gray: `bg-gray-50`, `bg-gray-100`, `text-gray-600`

## How to Add Product Images

1. Place images in `public/products/` directory
2. Update product data in `app/data/products.ts`:

```typescript
{
  // ... other properties
  image: '/products/your-image.jpg',
  // ...
}
```

3. Use in components (currently uses emoji placeholders for demo)

## How to Add State Management (Cart Context)

The current implementation uses local state. To add global state with Context API:

1. Create `app/context/CartContext.tsx`:

```typescript
'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { CartContextType, CartItem } from '@/app/types';

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = (item: CartItem) => {
    setItems([...items, item]);
  };

  // ... more methods

  return (
    <CartContext.Provider value={{ items, addToCart, /* ... */ }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
```

2. Update `app/layout.tsx`:

```typescript
import { CartProvider } from '@/app/context/CartContext';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
```

## Styling Guidelines

### Tailwind Classes Used
- Layout: `flex`, `grid`, `container`, `max-w-*`
- Spacing: `p-*`, `m-*`, `gap-*`
- Typography: `font-bold`, `text-*`, `leading-*`
- Colors: `bg-black`, `text-white`, `border-gray-300`
- Responsive: `md:`, `lg:`, `xl:` prefixes
- States: `hover:`, `focus:`, `disabled:`, `active:`

### Component Patterns

**Button Pattern:**
```tsx
<Button variant="primary" size="lg" onClick={handleClick}>
  Label
</Button>
```

**Card Pattern:**
```tsx
<Card className="p-6">
  {children}
</Card>
```

**Container Pattern:**
```tsx
<Container className="py-16">
  {children}
</Container>
```

## Performance Tips

1. **Use dynamic imports for large components:**
```typescript
import dynamic from 'next/dynamic';
const HeavyComponent = dynamic(() => import('./HeavyComponent'));
```

2. **Optimize images:**
```typescript
import Image from 'next/image';
<Image src="/image.jpg" alt="..." width={400} height={300} />
```

3. **Use Next.js Link for navigation:**
```typescript
import Link from 'next/link';
<Link href="/product/1">Product</Link>
```

## Testing Components

Example test structure for a component:

```typescript
// app/components/support/__tests__/Button.test.tsx
import { render, screen } from '@testing-library/react';
import Button from '../Button';

describe('Button', () => {
  it('renders with primary variant', () => {
    render(<Button variant="primary">Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });
});
```

## Accessibility

Best practices followed:
- Semantic HTML structure
- Proper heading hierarchy
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance
- Form labels and error messages

---

For more information, see `PROJECT_STRUCTURE.md`
