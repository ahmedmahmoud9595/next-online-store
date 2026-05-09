"use client";

import React, { useState, useEffect } from "react";
import { useCartStore } from "@/store/useCartStore";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { items, getTotalPrice } = useCartStore();
  const totalPrice = getTotalPrice();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/auth/me", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        if (!res.ok) {
          router.replace("/login");
          return;
        }

        setAuthChecked(true);
      } catch {
        router.replace("/login");
      }
    }

    checkAuth();
  }, [router]);

  const handlePayPalPayment = async () => {
    setLoading(true);
    try {
      // 1. Create Order in MongoDB
      const orderResponse = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          totalAmount: totalPrice,
          shippingAddress: {
            street: "123 Main St",
            city: "New York",
            country: "USA",
            zipCode: "10001",
          },
        }),
      });

      const orderData = await orderResponse.json();
      if (!orderResponse.ok)
        throw new Error(orderData.error || "Order creation failed");

      // 2. Create PayPal Order
      const paypalResponse = await fetch("/api/paypal/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: orderData.orderId }),
      });

      const paypalData = await paypalResponse.json();
      if (!paypalResponse.ok)
        throw new Error(paypalData.error || "PayPal order creation failed");

      // 3. Save mongoOrderId so the success page can capture the payment
      sessionStorage.setItem("mongoOrderId", orderData.orderId);

      // 4. Redirect to PayPal Approval URL
      const approveLink = paypalData.links?.find(
        (l: any) => l.rel === "approve",
      );
      if (!approveLink?.href) throw new Error("PayPal approval link not found");
      window.location.href = approveLink.href;
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!authChecked) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500">Checking authentication…</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 md:py-14">
      <h1 className="text-4xl font-black tracking-tight text-gray-900 mb-10">
        Secure Checkout
      </h1>

      <div className="bg-white p-8 md:p-10 rounded-3xl border border-gray-100 shadow-xl">
        <h2 className="text-xl font-bold mb-6">Payment Method</h2>
        <div className="p-5 border border-emerald-200 rounded-2xl bg-emerald-50 flex items-center gap-4 mb-8">
          <input
            type="radio"
            checked
            readOnly
            className="w-4 h-4 text-blue-600"
          />
          <div className="flex items-center gap-2">
            <span className="font-semibold">PayPal</span>
            <span className="text-xs bg-emerald-200 text-emerald-700 px-2 py-0.5 rounded-full">
              Sandbox
            </span>
          </div>
        </div>

        <div className="pt-6 border-t border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <span className="text-gray-600">Final Amount</span>
            <span className="text-2xl font-bold">${totalPrice.toFixed(2)}</span>
          </div>
          <button
            onClick={handlePayPalPayment}
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-500 to-emerald-500 text-white py-4 rounded-2xl font-bold hover:shadow-xl hover:shadow-emerald-100 transition-all disabled:opacity-50"
          >
            {loading ? "Processing..." : "Pay with PayPal"}
          </button>
        </div>
      </div>
    </div>
  );
}
