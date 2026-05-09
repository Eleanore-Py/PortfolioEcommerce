'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header, Footer, CartItem as CartItemComponent } from '@/app/components/main';
import { Container, Input, Button } from '@/app/components/support';

export default function CartPage() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState([
    {
      id: '1',
      name: 'Classic T-Shirt',
      price: 299000,
      quantity: 1,
      size: 'M',
      color: 'Black',
      image: '/products/Tshirt.jpg',
    },
  ]);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 50000 : 0;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  const handleRemoveItem = (id: string) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const handleQuantityChange = (id: string, quantity: number) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
      )
    );
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header cartCount={cartItems.length} />

      <main className="flex-1">
        <section className="py-16 bg-white">
          <Container>
            <div className="flex items-center gap-4 mb-8">
              <button
                onClick={() => router.back()}
                className="flex items-center gap-2 px-4 py-2 border-2 border-gray-300 rounded-lg font-semibold text-black hover:bg-gray-100 transition"
              >
                ← Back
              </button>
              <h1 className="text-4xl font-bold text-black">Shopping Cart</h1>
            </div>

            {cartItems.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                  {cartItems.map((item) => (
                    <CartItemComponent 
                      key={item.id} 
                      item={{
                        ...item,
                        productId: item.id
                      }} 
                      onQuantityChange={(q) => handleQuantityChange(item.id, q)}
                      onRemove={() => handleRemoveItem(item.id)}
                    />
                  ))}
                </div>

                {/* Order Summary */}
                <div className="bg-gray-50 border-2 border-gray-300 rounded-lg p-6 h-fit sticky top-20">
                  <h2 className="text-xl font-bold text-black mb-4">Order Summary</h2>
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between text-gray-700">
                      <span>Subtotal</span>
                      <span>Rp {subtotal.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span>Shipping</span>
                      <span>Rp {shipping.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span>Tax (10%)</span>
                      <span>Rp {tax.toLocaleString('id-ID')}</span>
                    </div>
                  </div>
                  <div className="border-t-2 border-gray-300 pt-4 mb-6">
                    <div className="flex justify-between font-bold text-xl text-black">
                      <span>Total</span>
                      <span>Rp {total.toLocaleString('id-ID')}</span>
                    </div>
                  </div>
                  <Button variant="primary" size="lg" className="w-full mb-3">
                    Proceed to Checkout
                  </Button>
                  <a href="/shop">
                    <Button variant="outline" size="lg" className="w-full">
                      Continue Shopping
                    </Button>
                  </a>
                </div>
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-gray-500 text-lg mb-6">Your cart is empty</p>
                <a href="/shop">
                  <Button variant="primary">Start Shopping</Button>
                </a>
              </div>
            )}
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
