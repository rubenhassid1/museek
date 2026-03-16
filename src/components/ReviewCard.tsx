import { Review } from "@/lib/types";
import StarRating from "./StarRating";

export default function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="border-b border-gray-100 py-5 last:border-0">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600">
          {review.authorName.split(" ").map((w) => w[0]).join("").slice(0, 2)}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="font-medium text-sm text-gray-900">{review.authorName}</p>
            {review.bookerBadge && (
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-600">{review.bookerBadge}</span>
            )}
          </div>
          <p className="text-xs text-gray-500">{review.date} &middot; {review.eventType}</p>
        </div>
      </div>
      <div className="mt-2"><StarRating rating={review.rating} size="sm" /></div>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">{review.comment}</p>
    </div>
  );
}
