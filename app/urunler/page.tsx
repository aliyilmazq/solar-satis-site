import { Metadata } from 'next';
import ProductGrid from '@/components/product/ProductGrid';
import { products } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Tüm Ürünler - SolarMarket',
  description: 'Güneş panelleri, inverterler, aküler ve solar aksesuarlar. En kaliteli güneş enerjisi ürünleri uygun fiyatlarla.',
};

export default function ProductsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Tüm Ürünler
        </h1>
        <p className="text-gray-600">
          Güneş enerjisi ihtiyaçlarınız için geniş ürün yelpazemizi keşfedin
        </p>
      </div>

      <ProductGrid products={products} />
    </div>
  );
}
