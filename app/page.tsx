import Hero from '@/components/home/Hero';
import Categories from '@/components/home/Categories';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import { Shield, Headphones, Truck, CreditCard } from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: Shield,
      title: '25 Yıl Garanti',
      description: 'Tüm panellerimizde uzun vadeli performans garantisi',
    },
    {
      icon: Headphones,
      title: 'Teknik Destek',
      description: '7/24 uzman teknik destek hizmeti',
    },
    {
      icon: Truck,
      title: 'Ücretsiz Kargo',
      description: 'Tüm Türkiye genelinde ücretsiz teslimat',
    },
    {
      icon: CreditCard,
      title: 'Taksit İmkanı',
      description: '12 aya varan taksit seçenekleri',
    },
  ];

  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Neden SolarMarket?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Güneş enerjisi yatırımınızda güvenilir çözüm ortağınız
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-100 text-primary-600 rounded-full mb-4">
                  <feature.icon className="h-7 w-7" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Projeniz İçin Teklif Alın
          </h2>
          <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
            Ev veya işletmeniz için en uygun güneş enerjisi sistemini birlikte
            belirleyelim. Ücretsiz keşif ve fiyat teklifi için hemen iletişime geçin.
          </p>
          <a
            href="/iletisim"
            className="inline-flex items-center justify-center px-8 py-3 bg-accent-500 text-white font-medium rounded-lg hover:bg-accent-600 transition-colors"
          >
            Ücretsiz Teklif Alın
          </a>
        </div>
      </section>
    </>
  );
}
