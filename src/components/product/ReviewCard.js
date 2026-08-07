import { BadgeCheck, MoreHorizontal } from "lucide-react";
import StarRating from "@/components/ui/StarRating";

export default function ReviewCard({ review }) {
  return (
    <div className="rounded-2xl border border-gray-200 p-5">
      <div className="flex items-start justify-between">
        <div>
          <StarRating rating={review.rating} size={14} />
          <div className="mt-2 flex items-center gap-1">
            <span className="text-sm font-semibold">{review.name}</span>
            {review.verified && <BadgeCheck size={14} className="text-green-500" />}
          </div>
        </div>
        <MoreHorizontal size={18} className="text-gray-400" />
      </div>
      <p className="mt-3 text-sm text-gray-500">&ldquo;{review.quote}&rdquo;</p>
      <p className="mt-3 text-xs text-gray-400">Posted on {review.date}</p>
    </div>
  );
}
