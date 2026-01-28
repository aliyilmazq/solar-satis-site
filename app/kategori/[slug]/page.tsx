import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductGrid from '@/components/product/ProductGrid';
import { getCategoryBySlug, getProductsByCategory, categories } from '@/lib/utils';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {
      title: 'Kategori Bulunamadı - SolarMarket',
    };
  }

  return {
    title: `${category.name} - SolarMarket`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const products = getProductsByCategory(slug);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          {category.name}
        </h1>
        <p className="text-gray-600">{category.description}</p>
      </div>

      <ProductGrid products={products} />
    </div>
  );
}
