"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, SlidersHorizontal, X, Check } from "lucide-react";
import { CATEGORIES, SIZES, DRESS_STYLES, COLORS } from "@/data/products";
import { cn } from "@/lib/utils";

function Accordion({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-200 py-4">
      <button
        className="flex w-full items-center justify-between text-sm font-semibold"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        {title}
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {open && <div className="mt-4">{children}</div>}
    </div>
  );
}

export default function FiltersSidebar({ filters, setFilters, isOpen, onClose }) {
  const { category, priceMax, colors, sizes, style } = filters;

  function toggleArrayValue(key, value) {
    setFilters((prev) => {
      const arr = prev[key];
      const next = arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
      return { ...prev, [key]: next };
    });
  }

  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          Filters <SlidersHorizontal size={16} />
        </h2>
        <button className="lg:hidden" onClick={onClose} aria-label="Close filters">
          <X size={20} />
        </button>
      </div>

      <Accordion title="Category">
        <ul className="flex flex-col gap-2">
          {CATEGORIES.map((cat) => (
            <li key={cat}>
              <button
                onClick={() => setFilters((prev) => ({ ...prev, category: cat === prev.category ? null : cat }))}
                className={cn(
                  "flex w-full items-center justify-between rounded-md px-2 py-1.5 text-sm",
                  category === cat ? "bg-black text-white" : "text-gray-500 hover:bg-gray-100"
                )}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </Accordion>

      <Accordion title="Price">
        <input
          type="range"
          min={0}
          max={300}
          value={priceMax}
          onChange={(e) => setFilters((prev) => ({ ...prev, priceMax: Number(e.target.value) }))}
          className="w-full accent-black"
          aria-label="Maximum price"
        />
        <div className="mt-1 flex justify-between text-xs text-gray-500">
          <span>$0</span>
          <span>${priceMax}</span>
        </div>
      </Accordion>

      <Accordion title="Colors">
        <div className="grid grid-cols-6 gap-2">
          {Object.entries(COLORS).map(([name, hex]) => (
            <button
              key={name}
              aria-label={`Filter by ${name}`}
              aria-pressed={colors.includes(name)}
              onClick={() => toggleArrayValue("colors", name)}
              className="relative flex h-7 w-7 items-center justify-center rounded-full border border-gray-200"
              style={{ backgroundColor: hex }}
            >
              {colors.includes(name) && (
                <Check
                  size={14}
                  className={name === "white" || name === "yellow" ? "text-black" : "text-white"}
                />
              )}
            </button>
          ))}
        </div>
      </Accordion>

      <Accordion title="Size">
        <div className="flex flex-wrap gap-2">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() => toggleArrayValue("sizes", size)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs",
                sizes.includes(size)
                  ? "border-black bg-black text-white"
                  : "border-gray-200 text-gray-600 hover:border-gray-400"
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </Accordion>

      <Accordion title="Dress Style">
        <ul className="flex flex-col gap-2">
          {DRESS_STYLES.map((s) => (
            <li key={s}>
              <button
                onClick={() => setFilters((prev) => ({ ...prev, style: s === prev.style ? null : s }))}
                className={cn(
                  "flex w-full items-center justify-between rounded-md px-2 py-1.5 text-sm",
                  style === s ? "bg-black text-white" : "text-gray-500 hover:bg-gray-100"
                )}
              >
                {s}
              </button>
            </li>
          ))}
        </ul>
      </Accordion>

      <button
        onClick={onClose}
        className="mt-6 rounded-full bg-black py-3 text-sm font-medium text-white lg:hidden"
      >
        Apply Filter
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">{content}</aside>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={onClose} />
          <div className="absolute inset-y-0 left-0 w-80 max-w-[85vw] overflow-y-auto bg-white p-5">
            {content}
          </div>
        </div>
      )}
    </>
  );
}
