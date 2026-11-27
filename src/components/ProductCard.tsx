"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";

import type { Product } from "@/types/product";
import { useAppDispatch } from "@/redux/hooks";
import { addToCart } from "@/redux/cartSlice";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {

  const dispatch = useAppDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-4">

      <Link href={`/products/${product.id}`}>

        <div className="relative h-56 w-full mb-4">
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-contain p-3"
          />
        </div>

        <h3 className="font-semibold text-gray-800 line-clamp-2 min-h-12">
          {product.title}
        </h3>

      </Link>

      <div className="flex justify-between items-center mt-3">

        <span className="text-xl font-bold text-blue-600">
          ${product.price.toFixed(2)}
        </span>

        <span className="text-yellow-500">
          ★ {product.rating.rate}
        </span>

      </div>

      <button
        onClick={handleAddToCart}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg mt-4 flex items-center justify-center gap-2 transition"
      >
        <ShoppingCart size={18} />
        Add to Cart
      </button>

    </div>
  );
}