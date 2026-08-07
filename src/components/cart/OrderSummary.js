"use client";

import { useState } from "react";
import { Tag, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

export default function OrderSummary() {
  const { subtotal, discount, deliveryFee, total, promoCode, promoError, applyPromo, items } = useCart();
  const [code, setCode] = useState("");

  function handleApply(e) {
    e.preventDefault();
    applyPromo(code);
  }

  return (
    <div className="w-full rounded-2xl border border-gray-200 p-6 lg:w-96">
      <h2 className="text-lg font-bold">Order Summary</h2>

      <dl className="mt-4 flex flex-col gap-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-gray-500">Subtotal</dt>
          <dd className="font-medium">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-gray-500">
            Discount {promoCode ? `(${promoCode})` : ""}
          </dt>
          <dd className="font-medium text-red-500">
            {discount > 0 ? `-${formatPrice(discount)}` : formatPrice(0)}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-gray-500">Delivery Fee</dt>
          <dd className="font-medium">{deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}</dd>
        </div>
        <div className="flex justify-between border-t border-gray-200 pt-3 text-base">
          <dt className="font-bold">Total</dt>
          <dd className="font-bold">{formatPrice(total)}</dd>
        </div>
      </dl>

      <form onSubmit={handleApply} className="mt-5 flex gap-2">
        <div className="flex flex-1 items-center gap-2 rounded-full bg-gray-100 px-4 py-2.5">
          <Tag size={16} className="text-gray-400" />
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Add promo code"
            aria-label="Promo code"
            className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
          />
        </div>
        <button
          type="submit"
          className="rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
        >
          Apply
        </button>
      </form>
      {promoError && (
        <p className="mt-2 text-xs text-red-500">
          Invalid code. Try <span className="font-medium">SAVE20</span>.
        </p>
      )}
      {promoCode && !promoError && (
        <p className="mt-2 text-xs text-green-600">Promo code applied!</p>
      )}

      <Button
        disabled={items.length === 0}
        className="mt-5 flex w-full items-center justify-center gap-2"
      >
        Go to Checkout <ArrowRight size={16} />
      </Button>
    </div>
  );
}
