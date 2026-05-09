"use client";

import React, { useState, useEffect } from "react";
import ProductCard from "@/components/features/product/ProductCard";

export default function ProductListing() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    q: "",
    category: "",
    minPrice: "",
    maxPrice: "",
  });

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      setError(null);
      try {
        const query = new URLSearchParams(filters).toString();
        const res = await fetch(`/api/products?${query}`);
        if (!res.ok) throw new Error(`Failed to load products (${res.status})`);
        const data = await res.json();
        setProducts(data);
      } catch (err: any) {
        setError(err.message);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [filters]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-14">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-12">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-gray-900">
          Explore Products
        </h1>

        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <input
            type="text"
            placeholder="Search products..."
            className="px-5 py-3 rounded-2xl border border-gray-200 bg-white text-sm outline-none focus:ring-4 focus:ring-sky-100 focus:border-sky-400 w-full sm:w-72 transition-all"
            onChange={(e) => setFilters({ ...filters, q: e.target.value })}
          />
          <select
            className="px-5 py-3 rounded-2xl border border-gray-200 bg-white text-sm outline-none focus:ring-4 focus:ring-sky-100 focus:border-sky-400 transition-all"
            onChange={(e) =>
              setFilters({ ...filters, category: e.target.value })
            }
          >
            <option value="">All Categories</option>
          </select>
        </div>
      </div>

      {error ? (
        <div className="text-center py-20">
          <p className="text-red-500 text-lg">{error}</p>
        </div>
      ) : loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product: any) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">
            No products found matching your criteria.
          </p>
        </div>
      )}
    </div>
  );
}
