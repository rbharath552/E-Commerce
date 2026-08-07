import { cn } from "@/lib/utils";

export default function SizePicker({ sizes, selected, onSelect }) {
  return (
    <div>
      <p className="mb-2 text-sm text-gray-500">Choose Size</p>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            key={size}
            aria-pressed={selected === size}
            onClick={() => onSelect(size)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm",
              selected === size
                ? "border-black bg-black text-white"
                : "border-gray-200 bg-gray-50 text-gray-600 hover:border-gray-400"
            )}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
