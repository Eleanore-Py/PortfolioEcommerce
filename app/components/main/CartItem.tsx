'use client';

import { CartItem } from '@/app/types';
import { Button } from '../support';
import { useState } from 'react';

interface CartItemComponentProps {
  item: CartItem;
  onRemove?: () => void;
  onQuantityChange?: (quantity: number) => void;
}

export default function CartItemComponent({
  item,
  onRemove,
  onQuantityChange,
}: CartItemComponentProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="flex gap-4 bg-white border-2 border-gray-300 rounded-lg p-4">
      {/* Product Image */}
      <div className="bg-gray-100 w-24 h-24 rounded flex items-center justify-center border border-gray-300 flex-shrink-0 overflow-hidden">
        {!imgError ? (
          <img 
            src={item.image} 
            alt={item.name}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-16 h-20 bg-gradient-to-b from-gray-300 to-gray-400 rounded-lg flex items-center justify-center shadow-sm"></div>
        )}
      </div>

      {/* Product Info */}
      <div className="flex-1">
        <h3 className="font-bold text-lg text-black">{item.name}</h3>
        <p className="text-sm text-gray-600 mb-2">
          Size: <span className="font-semibold">{item.size}</span> | Color:{' '}
          <span className="font-semibold">{item.color}</span>
        </p>
        <p className="font-bold text-black">Rp {item.price.toLocaleString('id-ID')}</p>
      </div>

      {/* Quantity & Actions */}
      <div className="flex flex-col items-end justify-between">
        <div className="flex items-center gap-2 bg-gray-100 border border-gray-300 rounded">
          <button
            onClick={() => onQuantityChange?.(Math.max(1, item.quantity - 1))}
            className="w-8 h-8 flex items-center justify-center font-bold hover:bg-gray-200"
          >
            −
          </button>
          <span className="w-8 h-8 flex items-center justify-center font-semibold">
            {item.quantity}
          </span>
          <button
            onClick={() => onQuantityChange?.(item.quantity + 1)}
            className="w-8 h-8 flex items-center justify-center font-bold hover:bg-gray-200"
          >
            +
          </button>
        </div>
        <button
          onClick={onRemove}
          className="text-red-600 font-semibold hover:text-red-800 transition"
        >
          Remove
        </button>
      </div>

      {/* Total */}
      <div className="text-right">
        <p className="text-sm text-gray-600 mb-2">Total</p>
        <p className="font-bold text-lg text-black">
          Rp {(item.price * item.quantity).toLocaleString('id-ID')}
        </p>
      </div>
    </div>
  );
}
