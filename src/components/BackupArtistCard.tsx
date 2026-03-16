import { BackupArtist } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import StarRating from "./StarRating";

export default function BackupArtistCard({ artist, onBook }: { artist: BackupArtist; onBook?: () => void }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 hover:border-indigo-200 hover:bg-indigo-50/30 transition-colors">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600">
        {artist.artistName.split(" ").map((w) => w[0]).join("").slice(0, 2)}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm text-gray-900 truncate">{artist.artistName}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-gray-500">{artist.genre}</span>
          <StarRating rating={artist.rating} size="sm" />
          <span className="text-xs text-gray-500">{artist.rating}</span>
        </div>
        <p className="text-xs font-medium text-gray-700 mt-0.5">{formatCurrency(artist.price)}</p>
      </div>
      <div className="flex flex-col items-end gap-1">
        {artist.available ? (
          <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-medium text-green-700">Available</span>
        ) : (
          <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-500">Unavailable</span>
        )}
        {artist.available && onBook && (
          <button onClick={onBook} className="rounded-lg bg-[#4F46E5] px-3 py-1 text-[11px] font-medium text-white hover:bg-[#4338CA] transition-colors">
            Quick Book
          </button>
        )}
      </div>
    </div>
  );
}
