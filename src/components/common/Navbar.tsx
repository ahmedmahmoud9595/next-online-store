"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import { useRouter, usePathname } from "next/navigation";

interface User {
  userId: string;
  role: "admin" | "customer";
}

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const { getItemCount } = useCartStore();

  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/auth/me", {
          credentials: "include",
        });

        if (!res.ok) {
          setUser(null);
          return;
        }

        const data = await res.json();
        setUser(data.user);
      } catch {
        setUser(null);
      }
    };

    fetchUser();
  }, [pathname]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });

    setUser(null);

    router.push("/login");
    router.refresh();
  };

  const count = getItemCount();

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200/70 bg-white/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-18 flex items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-10">
          <Link
            href="/"
            className="text-2xl font-black tracking-tight text-indigo-600"
          >
            Online Store
          </Link>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <Link href="/" className="hover:text-indigo-600 transition-colors">
              Home
            </Link>

            <Link
              href="/products"
              className="hover:text-indigo-600 transition-colors"
            >
              Shop
            </Link>

            {user?.role === "admin" && (
              <Link
                href="/admin"
                className="px-3 py-2 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors"
              >
                Admin Panel
              </Link>
            )}
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          <Link
            href="/cart"
            className="relative p-3 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <span className="text-xl">🛒</span>

            {mounted && count > 0 && (
              <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs rounded-full h-5 min-w-5 px-1 flex items-center justify-center font-bold">
                {count}
              </span>
            )}
          </Link>

          {user ? (
            <div className="hidden md:flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs text-gray-400">Signed in as</p>

                <p className="text-sm font-semibold text-gray-700 capitalize">
                  {user.role}
                </p>
              </div>

              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-red-600"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden md:block bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700"
            >
              Sign In
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-4 space-y-3">
          <Link href="/" className="block text-gray-700 font-medium">
            Home
          </Link>

          <Link href="/products" className="block text-gray-700 font-medium">
            Shop
          </Link>

          {user?.role === "admin" && (
            <Link href="/admin" className="block text-indigo-600 font-semibold">
              Admin Panel
            </Link>
          )}

          {user ? (
            <button
              onClick={handleLogout}
              className="w-full bg-red-500 text-white py-2 rounded-xl"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/login"
              className="block text-center bg-indigo-600 text-white py-2 rounded-xl"
            >
              Sign In
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
