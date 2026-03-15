import Image from "next/image";
import { Review } from "@/lib/types";
import StarRating from "./StarRating";

export default function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="border-b border-gray-100 py-6 last:border-0">
      <div className="flex items-center gap-3">
        <div className="relative h-10 w-10 overflow-hidden rounded-full bg-gray-200">
          <Image
            src={review.authorImage}
            alt={review.author}
            fill
            className="object-cover"
            sizes="40px"
          />
        </div>
        <div>
          <p className="font-medium text-gray-900">{review.author}</p>
          <p className="text-xs text-gray-500">{review.date} &middot; {review.eventType}</p>
        </div>
      </div>
      <div className="mt-2">
        <StarRating rating={review.rating} size="sm" />
      </div>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">{review.comment}</p>
    </div>
  );
}
