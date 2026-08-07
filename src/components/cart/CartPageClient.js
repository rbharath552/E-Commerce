"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import CartItem from "./CartItem";
import OrderSummary from "./OrderSummary";
import Button from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";

export default function CartPageClient() {
  const { items } = useCart();

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <nav className="mb-4 text-xs text-gray-500" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-black">Home</Link> / <span className="text-gray-900">Cart</span>
      </nav>

      <h1 className="text-2xl font-bold sm:text-3xl">YOUR CART</h1>

      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-24 text-center">
          <ShoppingBag size={40} className="text-gray-300" />
          <p className="text-lg font-semibold">Your cart is empty</p>
          <p className="max-w-xs text-sm text-gray-500">
            Looks like you haven&apos;t added anything yet. Let&apos;s fix that.
          </p>
          <Button as={Link} href="/" className="mt-2">
            Continue Shopping
          </Button>
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-start">
          <div className="flex-1 rounded-2xl border border-gray-200 px-5">
            {items.map((item) => (
              <CartItem key={item.key} item={item} />
            ))}
          </div>
          <OrderSummary />
        </div>
      )}
    </div>
  );
}
