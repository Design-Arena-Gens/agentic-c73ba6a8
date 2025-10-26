'use client';

import Link from 'next/link';
import { useCartStore } from '@/store/cart-store';

export default function Header() {
  const items = useCartStore((state) => state.items);
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-secondary text-white shadow-lg sticky top-0 z-50">
      <div className="container-custom py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl">🏗️</div>
            <div>
              <h1 className="text-xl font-bold">CE Rentals</h1>
              <p className="text-xs text-gray-400">Construction Equipment</p>
            </div>
          </Link>

          <nav className="flex items-center space-x-6">
            <Link href="/" className="hover:text-primary transition">
              Equipment
            </Link>
            <Link href="/cart" className="relative hover:text-primary transition">
              <div className="flex items-center space-x-2">
                <span>Cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </div>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
