"use client";

import Link from "next/link";
import { ShoppingCart, Store } from "lucide-react";
import { useAppSelector } from "@/redux/hooks";

export default function Navbar() {
  const cartItems = useAppSelector(
    (state) => state.cart.items
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">

        <Link href="/" className="flex items-center gap-2">
          <Store size={28} className="text-blue-600" />
          <span className="text-2xl font-bold text-gray-900">
            ShopNow
          </span>
        </Link>

        <div className="flex items-center gap-8">
          <Link href="/" className="text-gray-700 hover:text-blue-600">
            Home
          </Link>

          <Link href="/products" className="text-gray-700 hover:text-blue-600">
            Products
          </Link>

          <Link
            href="/cart"
            className="relative flex items-center gap-2 text-gray-700 hover:text-blue-600"
          >
            <ShoppingCart size={24} />

            <span>Cart</span>

            <span className="absolute -top-3 -right-4 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          </Link>
        </div>

      </div>
    </nav>
  );
}