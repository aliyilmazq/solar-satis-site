import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { CartProvider } from '@/components/cart/CartProvider';

export const metadata: Metadata = {
  title: 'SolarMarket - Güneş Enerjisi Ürünleri',
  description:
    'Türkiye\'nin güvenilir güneş enerjisi ürünleri tedarikçisi. Güneş panelleri, inverterler, aküler ve komple solar sistemler.',
  keywords: [
    'güneş paneli',
    'solar panel',
    'inverter',
    'güneş enerjisi',
    'solar sistem',
    'akü',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className="min-h-screen flex flex-col bg-white">
        <CartProvider>
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
