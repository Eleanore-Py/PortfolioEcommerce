'use client';

import { useState } from 'react';
import { Product } from '@/app/types';
import { Button, StarRating, Container, Badge, Modal } from '../support';

interface ProductDetailProps {
  product: Product;
  onAddToCart?: (product: Product, size: string, color: string) => void;
}

export default function ProductDetail({ product, onAddToCart }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [showNotification, setShowNotification] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAddToCart = () => {
    onAddToCart?.(product, selectedSize, selectedColor);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  return (
    <section className="py-16 bg-white">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="bg-gradient-to-br from-gray-100 to-gray-300 rounded-lg h-96 md:h-[600px] flex items-center justify-center border-2 border-gray-300 relative overflow-hidden">
            <div className="absolute inset-0 opacity-15 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(0,0,0,.02)_10px,rgba(0,0,0,.02)_20px)]"></div>
            <div className="relative z-10 w-full h-full flex items-center justify-center">
              {!imgError ? (
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-48 h-64 bg-gradient-to-b from-gray-400 to-gray-500 rounded-lg shadow-md"></div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col space-y-6">
            <div>
              <Badge variant="gray" className="mb-3">
                {product.category}
              </Badge>
              <h1 className="text-4xl font-bold text-black mb-3">{product.name}</h1>
              <StarRating rating={product.rating} reviews={product.reviews} />
            </div>

            <p className="text-lg text-gray-600">{product.description}</p>

            {/* Price */}
            <div className="text-3xl font-bold text-black">
              Rp {product.price.toLocaleString('id-ID')}
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="font-bold text-lg mb-3">Color</h3>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full border-4 transition ${
                      selectedColor === color ? 'border-black' : 'border-gray-300'
                    } ${
                      color === 'Black'
                        ? 'bg-black'
                        : color === 'White'
                          ? 'bg-white'
                          : 'bg-gray-300'
                    }`}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="font-bold text-lg mb-3">Size</h3>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border-2 font-semibold rounded transition ${
                      selectedSize === size
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-black border-gray-300 hover:border-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="font-bold text-lg mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border-2 border-black rounded font-bold hover:bg-gray-100 flex items-center justify-center"
                >
                  <span className="text-lg">–</span>
                </button>
                <span className="text-xl font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border-2 border-black rounded font-bold hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <div className="pt-4">
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </Button>
            </div>

            {/* Stock Status */}
            <div className="pt-4 border-t-2 border-gray-300">
              {product.inStock ? (
                <p className="text-green-600 font-semibold">● In Stock</p>
              ) : (
                <p className="text-red-600 font-semibold">● Out of Stock</p>
              )}
            </div>
          </div>
        </div>

        {/* Notification */}
        {showNotification && (
          <div className="fixed top-20 right-4 bg-green-600 text-white px-6 py-3 rounded font-semibold shadow-lg animate-pulse">
            ● Item added to cart
          </div>
        )}
      </Container>
    </section>
  );
}
