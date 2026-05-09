"use client";

import React from "react";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";

interface ProductCardProps {
  product: {
    _id: string;
    name: string;
    price: number;
    images?: string[];
    category: any;
  };
}

const PLACEHOLDER = "https://via.placeholder.com/300";

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore();
  const mainImage = product.images?.[0] || PLACEHOLDER;

  const handleAddToCart = () => {
    addItem({
      id: product._id,
      productId: product._id,
      name: product.name,
      price: product.price,
      image: mainImage,
      quantity: 1,
    });
  };

  return (
    <div className="group bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="aspect-square overflow-hidden bg-gray-100 relative">
        <img
          src={mainImage}
          alt={product.name}
          onError={(e) => {
            e.currentTarget.src = PLACEHOLDER;
          }}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-gray-700 shadow-sm">
          {product.category?.name || "General"}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-sky-600 font-black text-2xl mb-5">
          ${product.price.toFixed(2)}
        </p>

        <div className="mt-auto flex gap-3">
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-sky-600 text-white py-3 px-4 rounded-2xl text-sm font-semibold hover:bg-sky-700 transition-all shadow-md shadow-sky-100"
          >
            Add to Cart
          </button>
          <Link
            href={`/products/${product._id}`}
            className="flex-1 text-center py-3 px-4 rounded-2xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-all"
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
}
