'use client';

import Link from 'next/link';
import { ShoppingBag, ArrowLeft, Trash2 } from 'lucide-react';
import { useCart } from '@/components/cart/CartProvider';
import CartItem from '@/components/cart/CartItem';
import Button from '@/components/ui/Button';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const { items, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-md mx-auto">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
            <ShoppingBag className="h-10 w-10 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Sepetiniz Boş
          </h1>
          <p className="text-gray-600 mb-8">
            Henüz sepetinize ürün eklemediniz. Ürünlerimizi keşfetmeye başlayın!
          </p>
          <Link href="/urunler">
            <Button variant="primary" size="lg">
              Alışverişe Başla
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Sepetim</h1>
          <p className="text-gray-600">{items.length} ürün</p>
        </div>
        <button
          onClick={clearCart}
          className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors"
        >
          <Trash2 className="h-4 w-4" />
          <span className="hidden sm:inline">Sepeti Temizle</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm p-4 md:p-6">
            {items.map((item) => (
              <CartItem key={item.product.id} item={item} />
            ))}
          </div>

          <Link
            href="/urunler"
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mt-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Alışverişe Devam Et
          </Link>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Sipariş Özeti
            </h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Ara Toplam</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Kargo</span>
                <span className="text-green-600">Ücretsiz</span>
              </div>
              <div className="border-t pt-3 flex justify-between text-lg font-semibold text-gray-900">
                <span>Toplam</span>
                <span className="text-primary-600">{formatPrice(totalPrice)}</span>
              </div>
            </div>

            <Button variant="primary" size="lg" className="w-full mb-4">
              Siparişi Tamamla
            </Button>

            <p className="text-xs text-gray-500 text-center">
              Siparişinizi tamamlayarak satış koşullarını kabul etmiş olursunuz.
            </p>

            <div className="mt-6 pt-6 border-t">
              <h3 className="text-sm font-medium text-gray-900 mb-3">
                Güvenli Ödeme
              </h3>
              <div className="flex gap-2">
                <div className="px-3 py-2 bg-gray-100 rounded text-xs font-medium text-gray-600">
                  Visa
                </div>
                <div className="px-3 py-2 bg-gray-100 rounded text-xs font-medium text-gray-600">
                  Mastercard
                </div>
                <div className="px-3 py-2 bg-gray-100 rounded text-xs font-medium text-gray-600">
                  Havale/EFT
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
