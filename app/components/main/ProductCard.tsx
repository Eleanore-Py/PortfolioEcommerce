'use client';

import { Product } from '@/app/types';
import { Badge, StarRating, Button } from '../support';
import Link from 'next/link';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  onAddToCart?: () => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link href={`/product/${product.id}`}>
      <div className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer h-full flex flex-col hover:border-gray-300">
        {/* Product Image */}
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 h-72 flex items-center justify-center border-b border-gray-100 relative overflow-hidden group-hover:to-gray-150 transition">
          <div className="absolute inset-0 opacity-10 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(0,0,0,.02)_10px,rgba(0,0,0,.02)_20px)]"></div>
          <div className="relative z-10 w-full h-full flex items-center justify-center">
            {!imgError ? (
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="w-24 h-32 bg-gradient-to-b from-gray-300 to-gray-400 rounded-lg mx-auto relative shadow-sm group-hover:shadow-md transition"></div>
            )}
          </div>
          {!product.inStock && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="text-white font-bold text-xl">Out of Stock</span>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-5 flex-1 flex flex-col bg-white">
          <div className="flex items-start justify-between gap-2 mb-3">
            <h3 className="font-semibold text-base text-black flex-1 leading-snug">{product.name}</h3>
            <Badge variant="gray" className="text-xs whitespace-nowrap flex-shrink-0">
              {product.category}
            </Badge>
          </div>

          <StarRating rating={product.rating} reviews={product.reviews} className="mb-3" />

          <p className="text-sm text-gray-600 mb-4 line-clamp-2 flex-1">{product.description}</p>

          {/* Colors */}
          <div className="flex gap-2 mb-4">
            {product.colors.map((color) => (
              <div
                key={color}
                className={`w-5 h-5 rounded-full border-2 transition hover:scale-110 ${
                  color === 'Black'
                    ? 'bg-black border-black'
                    : color === 'White'
                      ? 'bg-white border-gray-300'
                      : 'bg-gray-300 border-gray-400'
                }`}
                title={color}
              />
            ))}
          </div>

          {/* Price & Button */}
          <div className="border-t border-gray-200 pt-4 mt-auto">
            <div className="font-bold text-lg text-black mb-4">
              Rp {product.price.toLocaleString('id-ID')}
            </div>

            {/* Add to Cart Button */}
            <div onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}>
              <Button
                variant="primary"
                size="md"
                className="w-full flex items-center justify-center gap-2 py-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
                onClick={onAddToCart}
                disabled={!product.inStock}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
                {product.inStock ? 'Add to Cart' : 'Unavailable'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
