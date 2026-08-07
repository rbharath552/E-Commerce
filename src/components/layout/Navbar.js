"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ShoppingCart, User, Menu, X, ChevronDown } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Shop", href: "/category/casual", hasDropdown: true },
  { label: "On Sale", href: "/category/casual" },
  { label: "New Arrivals", href: "/" },
  { label: "Brands", href: "/" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <button
            className="md:hidden"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <Link href="/" className="text-xl font-black tracking-tight sm:text-2xl">
            SHOP.CO
          </Link>
        </div>

        <ul className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="flex items-center gap-1 text-sm text-gray-700 hover:text-black"
              >
                {link.label}
                {link.hasDropdown && <ChevronDown size={14} />}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden flex-1 max-w-md items-center rounded-full bg-gray-100 px-4 py-2 md:flex">
          <Search size={18} className="text-gray-400" />
          <input
            type="search"
            placeholder="Search for products..."
            aria-label="Search for products"
            className="ml-2 w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
          />
        </div>

        <div className="flex items-center gap-4">
          <button className="md:hidden" aria-label="Search">
            <Search size={22} />
          </button>
          <Link href="/cart" className="relative" aria-label="Cart">
            <ShoppingCart size={22} />
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[10px] text-white">
                {itemCount}
              </span>
            )}
          </Link>
          <button className="hidden sm:block" aria-label="Account">
            <User size={22} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "overflow-hidden border-t border-gray-100 transition-all duration-300 md:hidden",
          menuOpen ? "max-h-96" : "max-h-0"
        )}
      >
        <div className="flex items-center rounded-full bg-gray-100 px-4 py-2 mx-4 mt-3">
          <Search size={18} className="text-gray-400" />
          <input
            type="search"
            placeholder="Search for products..."
            aria-label="Search for products"
            className="ml-2 w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
          />
        </div>
        <ul className="flex flex-col gap-1 px-4 py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2 text-sm text-gray-700"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
