import React from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/server-auth";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="lg:flex w-72 bg-cyan-950 text-white flex-col sticky top-0 h-screen">
        <div className="p-6 text-2xl font-bold border-b border-gray-800">
          Admin Panel
        </div>

        <nav className="flex-grow p-4 space-y-2 overflow-y-auto">
          <Link
            href="/admin"
            className="block p-3 rounded-lg hover:bg-gray-800 transition-colors"
          >
            📊 Dashboard
          </Link>

          <Link
            href="/admin/products"
            className="block p-3 rounded-lg hover:bg-gray-800 transition-colors"
          >
            📦 Products
          </Link>

          <Link
            href="/admin/categories"
            className="block p-3 rounded-lg hover:bg-gray-800 transition-colors"
          >
            📁 Categories
          </Link>

          <Link
            href="/admin/users"
            className="block p-3 rounded-lg hover:bg-gray-800 transition-colors"
          >
            👥 Users
          </Link>

          <Link
            href="/admin/orders"
            className="block p-3 rounded-lg hover:bg-gray-800 transition-colors"
          >
            🛒 Orders
          </Link>

          <Link
            href="/admin/marketing/email"
            className="block p-3 rounded-lg hover:bg-gray-800 transition-colors"
          >
            📧 Email Marketing
          </Link>
        </nav>

        <div className="p-4 border-t border-gray-800">
          <Link
            href="/"
            className="block p-3 text-center rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors text-sm border border-gray-400"
          >
            Back to Store
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}
