'use client';

import { useState } from 'react';
import {
  Header,
  HeroSection,
  ProductGrid,
  CategoryFilter,
  Footer,
} from './components/main';
import { products, categories } from './data/products';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cartCount, setCartCount] = useState(0);

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const handleAddToCart = () => {
    setCartCount(cartCount + 1);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header cartCount={cartCount} />

      {/* Main Content */}
      <main className="flex-1">
        <HeroSection />

        {/* Featured Products Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16">
              <span className="text-gray-500 text-sm font-light tracking-[0.2em] uppercase">Discover</span>
              <h2 className="text-4xl md:text-5xl font-bold text-black mb-4 mt-2">
                Shop Our Collection
              </h2>
              <div className="h-1 w-24 bg-black"></div>
            </div>

            <CategoryFilter
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />

            <ProductGrid
              products={filteredProducts}
              title="Products"
              onAddToCart={handleAddToCart}
            />
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-gradient-to-b from-black to-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-gray-400 text-sm font-light tracking-[0.2em] uppercase">Why Choose</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">Our Premium Collection</h2>
              <div className="h-1 w-24 bg-white mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="group relative bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-8 hover:border-gray-500 transition-all duration-300">
                <div className="absolute top-8 right-8 w-12 h-12 bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-light">▲</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 mt-8">Fast Shipping</h3>
                <p className="text-gray-300 leading-relaxed">
                  Free shipping for orders over Rp 500,000. Quick and reliable delivery throughout Indonesia and beyond.
                </p>
              </div>
              {/* Feature 2 */}
              <div className="group relative bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-8 hover:border-gray-500 transition-all duration-300">
                <div className="absolute top-8 right-8 w-12 h-12 bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-light">◆</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 mt-8">Premium Quality</h3>
                <p className="text-gray-300 leading-relaxed">
                  Carefully selected materials and exceptional craftsmanship in every piece. Built to last and designed to impress.
                </p>
              </div>
              {/* Feature 3 */}
              <div className="group relative bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-8 hover:border-gray-500 transition-all duration-300">
                <div className="absolute top-8 right-8 w-12 h-12 bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-light">✓</span>
                </div>
                <h3 className="text-2xl font-bold mb-4 mt-8">Secure Payment</h3>
                <p className="text-gray-300 leading-relaxed">
                  100% secure checkout with multiple payment options. Your information is always protected and encrypted.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
