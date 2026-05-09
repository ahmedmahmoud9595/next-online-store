"use client";

import React from "react";
import Link from "next/link";

export default function CancelPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] gap-6 px-4 text-center">
      <div className="text-7xl">😕</div>
      <h1 className="text-4xl font-black tracking-tight text-gray-900">
        Payment Was Cancelled
      </h1>
      <p className="text-gray-500 text-center max-w-lg leading-relaxed">
        Your checkout session was cancelled before completion. Your cart items
        are still saved and ready whenever you want to continue.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/checkout"
          className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-emerald-500 text-white rounded-2xl font-semibold hover:shadow-lg transition-all"
        >
          Try Again
        </Link>
        <Link
          href="/cart"
          className="px-6 py-3 border border-gray-300 bg-white text-gray-700 rounded-2xl font-semibold hover:bg-gray-50 transition-all"
        >
          Back to Cart
        </Link>
      </div>
    </div>
  );
}
