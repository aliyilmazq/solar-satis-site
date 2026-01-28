'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem as CartItemType } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useCart } from './CartProvider';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity } = item;

  return (
    <div className="flex gap-4 py-4 border-b last:border-b-0">
      <Link
        href={`/urunler/${product.slug}`}
        className="relative w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
        />
      </Link>

      <div className="flex-grow min-w-0">
        <Link
          href={`/urunler/${product.slug}`}
          className="font-medium text-gray-900 hover:text-primary-600 transition-colors line-clamp-2"
        >
          {product.name}
        </Link>
        <p className="text-primary-600 font-semibold mt-1">
          {formatPrice(product.price)}
        </p>

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center border rounded">
            <button
              onClick={() => updateQuantity(product.id, quantity - 1)}
              className="p-1.5 hover:bg-gray-100 transition-colors"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="px-3 py-1 text-sm font-medium">{quantity}</span>
            <button
              onClick={() => updateQuantity(product.id, quantity + 1)}
              className="p-1.5 hover:bg-gray-100 transition-colors"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>

          <button
            onClick={() => removeFromCart(product.id)}
            className="text-gray-400 hover:text-red-500 transition-colors p-1"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="text-right">
        <p className="font-semibold text-gray-900">
          {formatPrice(product.price * quantity)}
        </p>
      </div>
    </div>
  );
}
