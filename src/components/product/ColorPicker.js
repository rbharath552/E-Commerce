import { Check } from "lucide-react";
import { COLORS } from "@/data/products";
import { cn } from "@/lib/utils";

export default function ColorPicker({ colors, selected, onSelect }) {
  return (
    <div>
      <p className="mb-2 text-sm text-gray-500">Select Colors</p>
      <div className="flex gap-3">
        {colors.map((name) => (
          <button
            key={name}
            aria-label={`Select ${name} color`}
            aria-pressed={selected === name}
            onClick={() => onSelect(name)}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 transition-transform",
              selected === name && "ring-2 ring-black ring-offset-2"
            )}
            style={{ backgroundColor: COLORS[name] }}
          >
            {selected === name && (
              <Check size={16} className={name === "white" || name === "yellow" ? "text-black" : "text-white"} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
