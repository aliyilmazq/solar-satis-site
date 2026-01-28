import Link from 'next/link';
import { Sun, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Sun className="h-8 w-8 text-accent-500" />
              <span className="text-xl font-bold text-white">SolarMarket</span>
            </Link>
            <p className="text-sm mb-4">
              Türkiye&apos;nin güvenilir güneş enerjisi ürünleri tedarikçisi.
              Kaliteli ürünler, uygun fiyatlar ve profesyonel destek.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-accent-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-accent-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-accent-500 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Hızlı Linkler</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/urunler" className="hover:text-accent-500 transition-colors">
                  Tüm Ürünler
                </Link>
              </li>
              <li>
                <Link href="/kategori/gunes-panelleri" className="hover:text-accent-500 transition-colors">
                  Güneş Panelleri
                </Link>
              </li>
              <li>
                <Link href="/kategori/inverterler" className="hover:text-accent-500 transition-colors">
                  İnverterler
                </Link>
              </li>
              <li>
                <Link href="/kategori/solar-paketler" className="hover:text-accent-500 transition-colors">
                  Solar Paketler
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Kurumsal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/hakkimizda" className="hover:text-accent-500 transition-colors">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link href="/iletisim" className="hover:text-accent-500 transition-colors">
                  İletişim
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-accent-500 transition-colors">
                  Gizlilik Politikası
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent-500 transition-colors">
                  İade Koşulları
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">İletişim</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-accent-500" />
                <span>0850 123 45 67</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-accent-500" />
                <span>info@solarmarket.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-accent-500 mt-1" />
                <span>Enerji Mah. Güneş Cad. No:42 İstanbul, Türkiye</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2024 SolarMarket. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
}
