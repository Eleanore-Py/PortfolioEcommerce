import { Product } from '@/app/types';
import ProductCard from './ProductCard';
import { Container } from '../support';

interface ProductGridProps {
  products: Product[];
  title?: string;
  onAddToCart?: (product: Product) => void;
}

export default function ProductGrid({ products, title = 'Our Products', onAddToCart }: ProductGridProps) {
  return (
    <section className="py-16 bg-gray-50">
      <Container>
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">{title}</h2>
          <div className="h-1 w-20 bg-black"></div>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={() => onAddToCart?.(product)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No products found</p>
          </div>
        )}
      </Container>
    </section>
  );
}
