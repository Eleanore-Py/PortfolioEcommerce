import { CartItem } from '@/app/types';
import { Button, Divider, Container } from '../support';
import Link from 'next/link';

interface CartSummaryProps {
  items: CartItem[];
  onCheckout?: () => void;
  onContinueShopping?: () => void;
}

export default function CartSummary({
  items,
  onCheckout,
  onContinueShopping,
}: CartSummaryProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 50000 : 0;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  return (
    <div className="bg-gray-50 rounded-lg border-2 border-gray-300 p-6">
      <h3 className="text-xl font-bold text-black mb-4">Order Summary</h3>

      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-gray-700">
          <span>Subtotal</span>
          <span>Rp {subtotal.toLocaleString('id-ID')}</span>
        </div>
        <div className="flex justify-between text-gray-700">
          <span>Shipping</span>
          <span>{shipping > 0 ? `Rp ${shipping.toLocaleString('id-ID')}` : 'Free'}</span>
        </div>
        <div className="flex justify-between text-gray-700">
          <span>Tax (10%)</span>
          <span>Rp {tax.toLocaleString('id-ID')}</span>
        </div>
      </div>

      <Divider />

      <div className="flex justify-between font-bold text-xl text-black mb-6">
        <span>Total</span>
        <span>Rp {total.toLocaleString('id-ID')}</span>
      </div>

      <div className="space-y-3">
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          onClick={onCheckout}
          disabled={items.length === 0}
        >
          Proceed to Checkout
        </Button>
        <Link href="/shop" className="block">
          <Button variant="outline" size="lg" className="w-full">
            Continue Shopping
          </Button>
        </Link>
      </div>
    </div>
  );
}
