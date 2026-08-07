import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="mt-10 flex items-center justify-between" aria-label="Pagination">
      <button
        onClick={() => onChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className="flex items-center gap-1 rounded-full border border-gray-200 px-4 py-2 text-sm disabled:opacity-40"
      >
        <ChevronLeft size={14} /> Previous
      </button>

      <ul className="hidden items-center gap-1 sm:flex">
        {pages.map((p) => (
          <li key={p}>
            <button
              onClick={() => onChange(p)}
              aria-current={p === page ? "page" : undefined}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full text-sm",
                p === page ? "bg-black text-white" : "text-gray-600 hover:bg-gray-100"
              )}
            >
              {p}
            </button>
          </li>
        ))}
      </ul>

      <button
        onClick={() => onChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        className="flex items-center gap-1 rounded-full border border-gray-200 px-4 py-2 text-sm disabled:opacity-40"
      >
        Next <ChevronRight size={14} />
      </button>
    </nav>
  );
}
