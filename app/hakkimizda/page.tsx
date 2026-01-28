import { Metadata } from 'next';
import Image from 'next/image';
import { Target, Eye, Users, Award, TrendingUp, Leaf } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Hakkımızda - SolarMarket',
  description: 'SolarMarket olarak Türkiye\'nin güvenilir güneş enerjisi tedarikçisiyiz. Misyonumuz ve değerlerimiz hakkında bilgi edinin.',
};

export default function AboutPage() {
  const values = [
    {
      icon: Award,
      title: 'Kalite',
      description: 'Yalnızca sertifikalı ve kalite testlerinden geçmiş ürünler sunuyoruz.',
    },
    {
      icon: Users,
      title: 'Müşteri Odaklılık',
      description: 'Müşterilerimizin ihtiyaçlarını öncelikli olarak ele alıyoruz.',
    },
    {
      icon: TrendingUp,
      title: 'Yenilikçilik',
      description: 'Sektördeki en son teknolojileri takip ediyor ve sunuyoruz.',
    },
    {
      icon: Leaf,
      title: 'Sürdürülebilirlik',
      description: 'Yeşil enerji geleceğine katkıda bulunmayı hedefliyoruz.',
    },
  ];

  const stats = [
    { value: '10+', label: 'Yıllık Deneyim' },
    { value: '5000+', label: 'Mutlu Müşteri' },
    { value: '25MW+', label: 'Kurulu Güç' },
    { value: '81', label: 'İl Genelinde Hizmet' },
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Güneşin Gücünü Türkiye&apos;ye Taşıyoruz
            </h1>
            <p className="text-lg md:text-xl text-primary-100">
              2014 yılından bu yana güneş enerjisi sektöründe faaliyet gösteren
              SolarMarket, Türkiye&apos;nin önde gelen solar ürün tedarikçilerinden
              biridir.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Hikayemiz
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  SolarMarket, Türkiye&apos;de yenilenebilir enerji sektörünün hızla
                  büyüdüğü bir dönemde, güneş enerjisi ürünlerine kolay ve güvenilir
                  erişim sağlamak amacıyla kurulmuştur.
                </p>
                <p>
                  Dünya genelinde öncü üreticilerin yetkili distribütörü olarak,
                  ev sahiplerine, işletmelere ve projelere yüksek kaliteli güneş
                  panelleri, inverterler ve enerji depolama çözümleri sunuyoruz.
                </p>
                <p>
                  Uzman teknik kadromuz ile satış öncesi danışmanlıktan, satış
                  sonrası teknik desteğe kadar müşterilerimizin yanındayız.
                </p>
              </div>
            </div>
            <div className="relative h-80 lg:h-96 rounded-xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800"
                alt="Solar panels"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-100 text-primary-600 rounded-full mb-4">
                <Target className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Misyonumuz
              </h3>
              <p className="text-gray-600">
                Güneş enerjisi teknolojisini herkes için erişilebilir kılmak,
                müşterilerimize en kaliteli ürünleri en uygun fiyatlarla sunarak
                enerji bağımsızlığına katkıda bulunmak.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-accent-100 text-accent-600 rounded-full mb-4">
                <Eye className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Vizyonumuz
              </h3>
              <p className="text-gray-600">
                Türkiye&apos;nin en güvenilir güneş enerjisi çözüm ortağı olarak,
                temiz enerji dönüşümüne öncülük eden bir kuruluş olmak.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Değerlerimiz
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-100 text-primary-600 rounded-full mb-4">
                  <value.icon className="h-7 w-7" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-primary-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
