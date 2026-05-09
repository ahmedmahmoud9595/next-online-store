"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCartStore } from "@/store/useCartStore";

export default function SuccessPage() {
  const { clearCart } = useCartStore();

  useEffect(() => {
    clearCart();
    sessionStorage.removeItem("mongoOrderId");
  }, [clearCart]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-lg w-full bg-white rounded-3xl border border-gray-100 shadow-sm p-10 text-center">
        <div className="text-6xl mb-6">✅</div>

        <h1 className="text-3xl font-extrabold text-gray-900 mb-4">
          Payment Successful
        </h1>

        <p className="text-gray-500 mb-8 leading-relaxed">
          Thank you for your purchase. Your order has been confirmed and is now
          being processed.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/products"
            className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
          >
            Continue Shopping
          </Link>

          <Link
            href="/"
            className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
          >
            Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}
