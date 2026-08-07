import { Minus, Plus } from "lucide-react";

export default function QuantitySelector({ qty, onChange, min = 1, max = 99 }) {
  return (
    <div className="flex items-center rounded-full bg-gray-100 px-2 py-2">
      <button
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(min, qty - 1))}
        disabled={qty <= min}
        className="flex h-6 w-6 items-center justify-center disabled:opacity-30"
      >
        <Minus size={14} />
      </button>
      <span className="w-8 text-center text-sm font-medium" aria-live="polite">
        {qty}
      </span>
      <button
        aria-label="Increase quantity"
        onClick={() => onChange(Math.min(max, qty + 1))}
        disabled={qty >= max}
        className="flex h-6 w-6 items-center justify-center disabled:opacity-30"
      >
        <Plus size={14} />
      </button>
    </div>
  );
}
