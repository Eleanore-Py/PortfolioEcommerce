'use client';

import { Header, ProductDetail, Footer } from '@/app/components/main';
import { products } from '@/app/data/products';
import { Container } from '@/app/components/support';
import { notFound } from 'next/navigation';
import { useState, use } from 'react';

const RelatedProductCard = ({ product }: { product: any }) => {
  const [imgError, setImgError] = useState(false);
  
  return (
    <a
      href={`/product/${product.id}`}
      className="bg-white border-2 border-gray-300 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
    >
      <div className="bg-gray-100 h-48 flex items-center justify-center border-b-2 border-gray-300 overflow-hidden">
        {!imgError ? (
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-24 h-32 bg-gradient-to-b from-gray-300 to-gray-400 rounded-lg mx-auto"></div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-base text-black">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-2">{product.category}</p>
        <p className="font-bold text-black">
          Rp {product.price.toLocaleString('id-ID')}
        </p>
      </div>
    </a>
  );
};

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const product = products.find((p) => p.id === resolvedParams.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <ProductDetail product={product} />

        {/* Related Products */}
        <section className="py-16 bg-gray-50">
          <Container>
            <h2 className="text-3xl font-bold text-black mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.slice(0, 4).map((relatedProduct) => (
                <RelatedProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
