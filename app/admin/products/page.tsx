"use client";

import React, { useState } from "react";
import ProductForm from "./ProductForm";
import ProductList from "./ProductList";

export default function AdminProductsPage() {
  const [showForm, setShowForm] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleProductCreated = () => {
    setShowForm(false);
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Product Management
          </h1>
          <p className="text-gray-500">
            Manage your store inventory and product details
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="
inline-flex items-center justify-center
rounded-xl bg-blue-600 px-4 py-2.5
text-sm font-semibold text-white
transition-all hover:bg-blue-700
focus:outline-none focus:ring-2
focus:ring-blue-500 focus:ring-offset-2
disabled:opacity-50
"
        >
          {showForm ? "Cancel" : "➕ Add Product"}
        </button>
      </div>

      {showForm && (
        <div className="animate-in fade-in slide-in-from-top-4 duration-200">
          <ProductForm onProductCreated={handleProductCreated} />
        </div>
      )}

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">
          Current Inventory
        </h2>
        <ProductList refreshKey={refreshKey} />
      </div>
    </div>
  );
}
