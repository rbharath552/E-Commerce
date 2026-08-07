"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, BadgeCheck } from "lucide-react";
import StarRating from "@/components/ui/StarRating";
import { testimonials } from "@/data/products";

const PAGE_SIZE = 3;

export default function Testimonials() {
  const [page, setPage] = useState(0);
  const maxPage = Math.max(0, Math.ceil(testimonials.length / PAGE_SIZE) - 1);

  const visible = testimonials.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black tracking-tight sm:text-3xl">OUR HAPPY CUSTOMERS</h2>
        <div className="hidden gap-2 sm:flex">
          <button
            aria-label="Previous testimonials"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="rounded-full border border-gray-300 p-2 disabled:opacity-30"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            aria-label="Next testimonials"
            onClick={() => setPage((p) => Math.min(maxPage, p + 1))}
            disabled={page === maxPage}
            className="rounded-full border border-gray-300 p-2 disabled:opacity-30"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {visible.map((t) => (
          <div key={t.id} className="rounded-2xl border border-gray-200 p-6">
            <StarRating rating={t.rating} size={16} />
            <div className="mt-3 flex items-center gap-1">
              <span className="font-semibold">{t.name}</span>
              {t.verified && <BadgeCheck size={16} className="text-green-500" />}
            </div>
            <p className="mt-2 text-sm text-gray-500">{t.quote}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
