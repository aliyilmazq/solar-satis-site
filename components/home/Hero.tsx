import Link from 'next/link';
import { ArrowRight, Zap, Shield, Truck } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAzMHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>

      <div className="container mx-auto px-4 py-16 md:py-24 relative">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Güneşin Gücünü
            <span className="text-accent-400"> Evinize Taşıyın</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-100 mb-8 max-w-2xl">
            Yüksek kaliteli güneş panelleri, inverterler ve komple solar sistemler.
            Enerji tasarrufunuzu maksimuma çıkarın, geleceğe yatırım yapın.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/urunler">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                Ürünleri Keşfet
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/iletisim">
              <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white/10">
                Teklif Alın
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="bg-accent-500 p-3 rounded-lg">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold">Yüksek Verimlilik</h3>
              <p className="text-sm text-primary-200">%21+ panel verimliliği</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="bg-accent-500 p-3 rounded-lg">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold">25 Yıl Garanti</h3>
              <p className="text-sm text-primary-200">Uzun vadeli güvence</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="bg-accent-500 p-3 rounded-lg">
              <Truck className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold">Ücretsiz Kargo</h3>
              <p className="text-sm text-primary-200">Tüm Türkiye&apos;ye</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
