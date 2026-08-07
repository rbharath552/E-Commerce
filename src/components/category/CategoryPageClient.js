"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import FiltersSidebar from "./FiltersSidebar";
import Pagination from "./Pagination";
import ProductCard from "@/components/ui/ProductCard";
import { products, DRESS_STYLES } from "@/data/products";

const PAGE_SIZE = 9;
const SORT_OPTIONS = [
  { value: "popular", label: "Most Popular" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

export default function CategoryPageClient({ slug }) {
  const initialStyle = DRESS_STYLES.find((s) => s.toLowerCase() === slug) || null;

  const [filters, setFiltersRaw] = useState({
    category: null,
    priceMax: 300,
    colors: [],
    sizes: [],
    style: initialStyle,
  });
  const [sort, setSortRaw] = useState("popular");
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Reset to page 1 whenever filters/sort change so we never land on an
  // out-of-range page. Wrapping the setters (instead of a useEffect) avoids
  // an extra render pass.
  function setFilters(updater) {
    setFiltersRaw(updater);
    setPage(1);
  }
  function setSort(value) {
    setSortRaw(value);
    setPage(1);
  }

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (filters.category && p.category !== filters.category) return false;
      if (filters.style && p.style !== filters.style) return false;
      if (p.price > filters.priceMax) return false;
      if (filters.colors.length && !p.colors.some((c) => filters.colors.includes(c))) return false;
      if (filters.sizes.length && !p.sizes.some((s) => filters.sizes.includes(s))) return false;
      return true;
    });

    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return list;
  }, [filters, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const title = filters.style || filters.category || "All Products";

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <nav className="mb-4 text-xs text-gray-500" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-black">Home</Link> / <span className="text-gray-900">{title}</span>
      </nav>

      <div className="flex flex-col gap-8 lg:flex-row">
        <FiltersSidebar
          filters={filters}
          setFilters={setFilters}
          isOpen={mobileFiltersOpen}
          onClose={() => setMobileFiltersOpen(false)}
        />

        <div className="flex-1">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-4">
            <h1 className="text-2xl font-bold">{title}</h1>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="flex items-center gap-1 rounded-full border border-gray-200 px-3 py-2 text-sm lg:hidden"
              >
                <SlidersHorizontal size={14} /> Filters
              </button>
              <p className="hidden text-sm text-gray-500 sm:block">
                Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of{" "}
                {filtered.length} Products
              </p>
              <label className="flex items-center gap-2 text-sm">
                <span className="hidden text-gray-500 sm:inline">Sort by:</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="rounded-md border border-gray-200 px-2 py-1.5 text-sm font-medium outline-none"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {pageItems.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-20 text-center">
              <p className="text-lg font-semibold">No products match your filters</p>
              <p className="text-sm text-gray-500">Try widening your price range or clearing a filter.</p>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
              {pageItems.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </div>
      </div>
    </div>
  );
}
