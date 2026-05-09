import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-black text-indigo-600 mb-4">
              Online Store
            </h3>

            <p className="text-gray-500 leading-relaxed text-sm">
              Premium shopping experience with modern products, fast delivery,
              and secure checkout.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Quick Links</h4>

            <div className="space-y-3 text-sm">
              <Link
                href="/products"
                className="block text-gray-500 hover:text-indigo-600"
              >
                Browse Products
              </Link>

              <Link
                href="/cart"
                className="block text-gray-500 hover:text-indigo-600"
              >
                Shopping Cart
              </Link>

              <Link
                href="/login"
                className="block text-gray-500 hover:text-indigo-600"
              >
                Account Login
              </Link>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Stay Updated</h4>

            <p className="text-sm text-gray-500 mb-4">
              Get product news, exclusive offers, and updates.
            </p>

            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 focus:border-indigo-500"
              />

              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl text-sm font-semibold">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-100 text-sm text-gray-400 text-center">
          © {new Date().getFullYear()} Online Store. Crafted for modern
          commerce.
        </div>
      </div>
    </footer>
  );
}
