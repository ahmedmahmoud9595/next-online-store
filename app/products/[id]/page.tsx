"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useCartStore } from "@/store/useCartStore";

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: { _id: string; name: string } | null;
  images: string[];
  isActive: boolean;
}

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { addItem } = useCartStore();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/products/${id}`)
      .then(async (res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then(setProduct)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      id: product._id,
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.images?.[0] || "https://via.placeholder.com/300",
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">Loading product…</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <p className="text-red-500 text-lg">{error || "Product not found"}</p>
        <button
          onClick={() => router.back()}
          className="text-blue-600 underline"
        >
          Go back
        </button>
      </div>
    );
  }

  const mainImage = product.images?.[0] || "https://via.placeholder.com/600";

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <button
        onClick={() => router.back()}
        className="inline-flex items-center gap-2 text-sm font-medium text-sky-600 hover:text-sky-700 mb-10 transition-colors"
      >
        ← Back to Products
      </button>
      <div className="grid lg:grid-cols-2 gap-14 items-start">
        <div>
          <img
            src={mainImage}
            alt={product.name}
            onError={(e) => {
              e.currentTarget.src = "https://via.placeholder.com/600";
            }}
            className="w-full rounded-3xl object-cover aspect-square shadow-xl border border-gray-100 bg-white"
          />
        </div>
        <div className="flex flex-col gap-6">
          {product.category && (
            <span className="inline-flex w-fit rounded-full bg-sky-100 px-4 py-1 text-sm font-semibold uppercase tracking-wide text-sky-700">
              {product.category.name}
            </span>
          )}
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-gray-900">
            {product.name}
          </h1>
          <p className="text-4xl font-black text-sky-600">
            ${product.price.toFixed(2)}
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            {product.description}
          </p>
          <p
            className={`text-sm font-semibold ${
              product.stock > 0 ? "text-emerald-600" : "text-red-500"
            }`}
          >
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </p>
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="w-full bg-sky-600 text-white py-4 rounded-2xl font-bold hover:bg-sky-700 transition-all shadow-lg shadow-sky-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {added ? "Added to Cart!" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
