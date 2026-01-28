'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { categories } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [showCategories, setShowCategories] = useState(false);

  const navLinks = [
    { href: '/', label: 'Ana Sayfa' },
    { href: '/urunler', label: 'Ürünler' },
    { href: '/hakkimizda', label: 'Hakkımızda' },
    { href: '/iletisim', label: 'İletişim' },
  ];

  return (
    <nav className="hidden md:flex items-center gap-6">
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            'text-gray-600 hover:text-primary-600 transition-colors font-medium',
            pathname === link.href && 'text-primary-600'
          )}
        >
          {link.label}
        </Link>
      ))}

      <div
        className="relative"
        onMouseEnter={() => setShowCategories(true)}
        onMouseLeave={() => setShowCategories(false)}
      >
        <button className="flex items-center gap-1 text-gray-600 hover:text-primary-600 transition-colors font-medium">
          Kategoriler
          <ChevronDown className="h-4 w-4" />
        </button>

        {showCategories && (
          <div className="absolute top-full left-0 mt-2 bg-white border rounded-lg shadow-lg py-2 min-w-[200px] z-50">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/kategori/${category.slug}`}
                className="block px-4 py-2 text-gray-600 hover:bg-primary-50 hover:text-primary-600 transition-colors"
              >
                {category.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
