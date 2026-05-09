"use client";

import React from "react";
import { useCartStore } from "@/store/useCartStore";
import Link from "next/link";

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } =
    useCartStore();
  const totalPrice = getTotalPrice();

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <div className="text-7xl mb-6">🛍️</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Your shopping cart is empty
        </h2>
        <p className="text-gray-500 mb-8">
          Browse our latest collection and discover products you'll love.
        </p>
        <Link
          href="/products"
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      <h1 className="text-4xl font-black tracking-tight text-gray-900 mb-10">
  Your Cart
</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.productId}
              className="bg-white p-4 md:p-5 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-xl bg-gray-100"
              />
              <div className="flex-grow">
                <h3 className="font-bold text-gray-800">{item.name}</h3>
                <p className="text-blue-600 font-semibold">
                  ${item.price.toFixed(2)}
                </p>
              </div>
              <div className="flex items-center gap-3 bg-gray-50 px-3 py-1 rounded-lg border border-gray-200">
                <button
                  onClick={() =>
                    updateQuantity(item.productId, item.quantity - 1)
                  }
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors"
                >
                  -
                </button>
                <span className="w-5 text-center font-medium">
                  {item.quantity}
                </span>
                <button
                  onClick={() =>
                    updateQuantity(item.productId, item.quantity + 1)
                  }
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => removeItem(item.productId)}
                className="text-red-500 p-2 hover:bg-red-50 rounded-full transition-colors"
              >
                🗑️
              </button>
            </div>
          ))}
          <button
            onClick={clearCart}
            className="text-sm text-gray-400 hover:text-red-500 transition-colors underline"
          >
            Clear all items
          </button>
        </div>

        {/* Order Summary */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-lg h-fit lg:sticky lg:top-24">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Order Summary
          </h2>
          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-gray-600 text-sm">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600 text-sm">
              <span>Shipping</span>
              <span className="text-green-600 font-medium">Free</span>
            </div>
            <div className="pt-3 border-t border-gray-100 flex justify-between text-lg font-bold text-gray-900">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
          </div>
          <Link
            href="/checkout"
            className="block w-full bg-gradient-to-r from-indigo-500 to-emerald-500 text-white text-center py-4 rounded-2xl font-bold hover:shadow-xl hover:shadow-emerald-100 transition-all"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
