import React from "react";
import Link from "next/link";
import ProductCard from "@/components/features/product/ProductCard";
import db from "@/lib/db";
import Product from "@/models/Product";
import Toast from "@/components/common/Toast";

async function getFeaturedProducts() {
  try {
    // Await the singleton connection to ensure the DB is ready
    await (db as any).connect();

    // Use lean() to get plain JS objects and avoid serialization issues
    const products = await Product.find({ isActive: true }).limit(4).lean();

    // Explicitly convert _id and category._id to strings for the Client Component
    return products.map((product: any) => ({
      ...product,
      _id: product._id.toString(),
      category: product.category
        ? {
            _id: product.category._id?.toString?.() || product.category._id,
            name: product.category.name,
          }
        : null,
      images: product.images || [],
    }));
  } catch (err) {
    console.error("Error fetching featured products:", err);
    return [];
  }
}

async function getNotifications() {
  try {
    const res = await fetch("http://localhost:3000/api/notifications", {
      cache: "no-store",
    });

    if (!res.ok) return [];

    return await res.json();
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const [featuredProducts, notifications] = await Promise.all([
    getFeaturedProducts(),
    getNotifications(),
  ]);

  return (
    <div className="flex flex-col items-center">
      <Toast notifications={notifications} />
      {/* Hero Section */}
      <section className="relative overflow-hidden w-full">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-100 via-white to-violet-100" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full bg-sky-100 px-4 py-1 text-sm font-semibold text-sky-700 mb-6">
              New Collection Available
            </span>

            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-gray-900 leading-tight">
              Modern Shopping
              <span className="block text-sky-600">Made Simple</span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl">
              Discover premium products with elegant design, secure checkout,
              and a seamless shopping experience built for modern customers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <Link
                href="/products"
                className="px-8 py-4 rounded-2xl bg-sky-600 text-white font-semibold hover:bg-sky-700 transition-all shadow-lg shadow-sky-200 text-center"
              >
                Explore Products
              </Link>

              <Link
                href="/products"
                className="px-8 py-4 rounded-2xl bg-white border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition-all text-center"
              >
                Browse Categories
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="w-full py-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-12">
          <h2 className="text-4xl font-black tracking-tight text-gray-900">
            Featured Products
          </h2>
          <Link
            href="/products"
            className="text-sky-600 font-semibold hover:text-sky-700 transition-colors"
          >
            View Full Collection →
          </Link>
        </div>

        {featuredProducts && featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product: any) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 text-gray-500">
            No featured products available at the moment.
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className="w-full py-20 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            title: "Quick Shipping",
            desc: "Receive your orders swiftly with our express delivery service.",
            icon: "⚡",
          },
          {
            title: "Trusted Checkout",
            desc: "Enjoy safe and reliable payments with protected transactions.",
            icon: "🛡️",
          },
          {
            title: "Always Available",
            desc: "Our support team is ready to assist you day and night.",
            icon: "💬",
          },
        ].map((feature, i) => (
          <div
            key={i}
            className="group p-8 bg-white/80 backdrop-blur-sm rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center"
          >
            <div className="text-5xl mb-5">{feature.icon}</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              {feature.title}
            </h3>
            <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
