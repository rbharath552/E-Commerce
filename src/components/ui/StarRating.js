import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StarRating({ rating, size = 16, showValue = false, className }) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex items-center">
        {stars.map((star) => {
          const fillPercent = Math.max(0, Math.min(1, rating - (star - 1))) * 100;
          return (
            <span key={star} className="relative inline-block" style={{ width: size, height: size }}>
              <Star size={size} className="absolute inset-0 text-gray-300" fill="currentColor" strokeWidth={0} />
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fillPercent}%` }}
              >
                <Star size={size} className="text-yellow-400" fill="currentColor" strokeWidth={0} />
              </span>
            </span>
          );
        })}
      </div>
      {showValue && <span className="text-sm text-gray-700 font-medium">{rating.toFixed(1)}/5</span>}
    </div>
  );
}
