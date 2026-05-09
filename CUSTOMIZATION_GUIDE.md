# 🎨 Customization Guide

## How to Customize Your E-Commerce Store

### 1️⃣ Change Store Name & Branding

#### Location: `app/components/main/Header.tsx`
```tsx
// Find this section and change it:
<Link href="/" className="flex items-center gap-2">
  <div className="w-10 h-10 bg-black text-white flex items-center justify-center rounded font-bold text-lg">
    EC  {/* ← Change "EC" to your initials */}
  </div>
  <span className="text-xl font-bold text-black hidden sm:inline">
    ECOMMERCE  {/* ← Change to your store name */}
  </span>
</Link>
```

#### Location: `app/components/main/Footer.tsx`
```tsx
// Find and update these:
<span className="font-bold text-lg">ECOMMERCE</span>  {/* Store name */}
<p className="text-gray-400 text-sm">
  Premium clothing collection...  {/* Store description */}
</p>
```

#### Location: `app/layout.tsx`
```tsx
export const metadata: Metadata = {
  title: "ECOMMERCE - Premium Clothing Collection",  {/* ← Change */}
  description: "Shop our exclusive collection...",  {/* ← Change */}
};
```

---

### 2️⃣ Change Product Data

#### Location: `app/data/products.ts`

**Add New Product:**
```typescript
{
  id: '9',
  name: 'Your Product Name',
  category: 'Category Name',
  price: 399000,
  image: '/products/image.jpg',
  description: 'Product description here',
  sizes: ['XS', 'S', 'M', 'L', 'XL'],
  colors: ['Black', 'White', 'Gray'],
  rating: 4.5,
  reviews: 100,
  inStock: true,
}
```

**Update Prices:**
- Change `price: 299000` to any amount

**Update Descriptions:**
- Edit the `description` field for each product

**Add New Colors:**
```typescript
colors: ['Black', 'White', 'Gray', 'Navy', 'Red']
```

**Add New Sizes:**
```typescript
// For clothing
sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL']

// For pants
sizes: ['28', '30', '32', '34', '36', '38']
```

---

### 3️⃣ Add New Categories

#### Location: `app/data/products.ts`

```typescript
export const categories = [
  'All',
  'T-Shirt',
  'Shirt',
  'Polo',
  'Hoodie',
  'Sweater',
  'Jacket',
  'Jeans',
  'Pants',
  'Your New Category',  {/* ← Add here */}
];
```

Then update products to use the new category:
```typescript
{
  // ...
  category: 'Your New Category',  {/* ← Use here */}
  // ...
}
```

---

### 4️⃣ Change Colors (Black & White Theme)

The website uses Tailwind CSS classes. Common colors:

#### Change Primary (Black) Accent
**Current**: `bg-black`, `text-black`, `border-black`

Find and replace in components:
- `bg-black` → `bg-gray-800` (for dark gray)
- `text-black` → `text-gray-900` (for dark text)
- `border-black` → `border-gray-800` (for dark borders)

#### Change Accent Gray Shades
```
bg-gray-50      ← Very light gray (backgrounds)
bg-gray-100     ← Light gray (hover states)
bg-gray-200     ← Medium light gray
bg-gray-300     ← Medium gray (borders)
text-gray-600   ← Medium dark gray (text)
```

Example: To add more color to buttons:
```tsx
// Instead of:
className="bg-black text-white"

// Change to:
className="bg-blue-600 text-white"
```

---

### 5️⃣ Customize Home Page

#### Location: `app/page.tsx`

**Change Hero Title:**
```tsx
<h1 className="text-4xl md:text-5xl font-bold leading-tight">
  Your Custom Title Here
</h1>
```

**Change Hero Description:**
```tsx
<p className="text-lg text-gray-300">
  Your custom description here
</p>
```

**Change Features Section:**
```tsx
// Find "Why Choose Us" section and update text:
<h3 className="text-xl font-bold mb-2">🚚 Fast Shipping</h3>
<p className="text-gray-300">Your benefit description here</p>
```

---

### 6️⃣ Customize Footer

#### Location: `app/components/main/Footer.tsx`

**Change Contact Info:**
```tsx
<li>Email: your-email@example.com</li>
<li>Phone: +62 XXXX XXXX XXXX</li>
<li>Address: Your Address Here</li>
```

**Change Social Links:**
```tsx
<a href="https://facebook.com/yourpage">FB</a>
<a href="https://instagram.com/yourpage">IG</a>
<a href="https://twitter.com/yourpage">TW</a>
```

**Add More Footer Sections:**
```tsx
<div>
  <h3 className="font-bold text-lg mb-4">Your Section</h3>
  <ul className="space-y-2 text-sm text-gray-400">
    <li><Link href="#" className="hover:text-white">Link</Link></li>
  </ul>
</div>
```

---

### 7️⃣ Customize About Page

#### Location: `app/about/page.tsx`

**Update Company Story:**
```tsx
<p className="text-lg text-gray-700">
  Write your company story here
</p>
```

**Update Values:**
```tsx
<div>
  <h3 className="text-xl font-bold text-black mb-3">✓ Your Value</h3>
  <p className="text-gray-700">Description of your value</p>
</div>
```

---

### 8️⃣ Customize Contact Form

#### Location: `app/contact/page.tsx`

**Change Contact Information:**
```tsx
<p className="text-gray-600">
  123 Your Street<br />
  Your City 12345<br />
  Your Country
</p>
```

**Update Business Hours:**
```tsx
<p className="text-gray-600">
  Monday - Friday: 9:00 AM - 6:00 PM<br />
  Saturday: 10:00 AM - 4:00 PM<br />
  Sunday: Closed
</p>
```

**Update FAQ Items:**
```tsx
<details className="bg-white border-2 border-gray-300 rounded p-6">
  <summary className="font-bold text-black text-lg">
    Your Question Here?
  </summary>
  <p className="text-gray-700 mt-4">
    Your answer here
  </p>
</details>
```

---

### 9️⃣ Add New Pages

**Create new page file**: `app/your-page/page.tsx`

```typescript
import { Header, Footer } from '@/app/components/main';
import { Container } from '@/app/components/support';

export default function YourPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1">
        <section className="py-16 bg-white">
          <Container>
            <h1 className="text-4xl font-bold text-black">Page Title</h1>
            {/* Your content */}
          </Container>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
```

Then add link in Header:
```tsx
<Link href="/your-page" className="text-black font-semibold hover:text-gray-600">
  Your Page
</Link>
```

---

### 🔟 Change Button Styles

#### Location: `app/components/support/Button.tsx`

**Update Primary Button Color:**
```tsx
primary: 'bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-400',
```

**Update Hover States:**
```tsx
secondary: 'bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-50',
```

---

### 1️⃣1️⃣ Change Tailwind Theme Colors

#### Location: `tailwind.config.ts` (if you have custom config)

Or use inline Tailwind classes and replace:
- `bg-black` with your preferred color
- `text-black` with your preferred color
- Etc.

**Example color palette:**
```
Primary: bg-indigo-600, bg-blue-600, bg-purple-600
Secondary: bg-gray-100, bg-slate-100, bg-zinc-100
Accent: bg-yellow-300, bg-orange-300, bg-red-300
```

---

### 1️⃣2️⃣ Change Product Images

Currently using emoji placeholders. To use real images:

1. **Add images to** `public/products/`:
   ```
   public/
   └── products/
       ├── tshirt-1.jpg
       ├── hoodie-1.jpg
       └── jeans-1.jpg
   ```

2. **Update product data**:
   ```typescript
   {
     id: '1',
     image: '/products/tshirt-1.jpg',  {/* ← Add path */}
     // ...
   }
   ```

3. **Use Image component** in ProductCard:
   ```tsx
   import Image from 'next/image';
   
   <Image 
     src={product.image} 
     alt={product.name}
     width={400}
     height={400}
   />
   ```

---

### 1️⃣3️⃣ Customize Product Detail Page

#### Location: `app/product/[id]/page.tsx`

**Change Related Products:**
```tsx
{products.slice(0, 4).map((product) => (
  // Shows first 4 products as related
  // Change 0, 4 to different range
))}
```

---

### 1️⃣4️⃣ Add Promotional Banner

Add to `app/page.tsx` after Header:

```tsx
<section className="bg-yellow-300 text-black py-4">
  <Container className="text-center">
    <p className="font-bold">🎉 Special Offer: 30% OFF all items!</p>
  </Container>
</section>
```

---

### 1️⃣5️⃣ Change Checkout Flow

To integrate with payment gateway:

1. **Update CartSummary.tsx**:
```tsx
const handleCheckout = async () => {
  // Call your payment API
  const response = await fetch('/api/create-order', {
    method: 'POST',
    body: JSON.stringify({ items, total })
  });
  // Handle response
};
```

2. **Create API route** `app/api/create-order/route.ts`:
```typescript
export async function POST(req: Request) {
  const data = await req.json();
  // Process payment here
  return Response.json({ success: true });
}
```

---

## Quick Customization Checklist

- [ ] Change store name in Header
- [ ] Update metadata in layout.tsx
- [ ] Change hero title and description
- [ ] Update contact information
- [ ] Add your products
- [ ] Update categories
- [ ] Change colors if needed
- [ ] Add real product images
- [ ] Update About page content
- [ ] Configure contact form
- [ ] Update footer info
- [ ] Add social media links
- [ ] Test all pages
- [ ] Deploy!

---

## Styling Tips

### Change Section Backgrounds
```tsx
bg-white         ← White (default)
bg-gray-50       ← Very light gray
bg-black         ← Black
```

### Change Text Colors
```tsx
text-black       ← Dark text
text-white       ← Light text on dark
text-gray-600    ← Medium gray
```

### Add Spacing
```tsx
py-8             ← Padding top & bottom
px-6             ← Padding left & right
mb-4             ← Margin bottom
mt-8             ← Margin top
gap-6            ← Space between items
```

### Responsive
```tsx
hidden md:block   ← Hidden on mobile, show on tablet+
md:text-2xl       ← Different text size on tablet+
lg:grid-cols-4    ← 4 columns on desktop
```

---

## Common Customizations Summary

| What | Where | How |
|------|-------|-----|
| Store Name | Header.tsx | Change "EC" and "ECOMMERCE" |
| Products | data/products.ts | Add/edit product objects |
| Categories | data/products.ts | Update categories array |
| Colors | Tailwind classes | Replace color class names |
| Text | Page files | Edit text content |
| Images | public/products/ | Add image files |
| Footer Info | Footer.tsx | Update contact info |
| About | about/page.tsx | Edit company info |
| Contact | contact/page.tsx | Update form content |

---

Happy customizing! 🎨
