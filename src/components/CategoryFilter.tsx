"use client";

import { Genre } from "@/lib/types";
import { genres } from "@/lib/data";

const genreIcons: Record<Genre, string> = {
  Jazz: "🎷",
  Rock: "🎸",
  Classical: "🎻",
  Pop: "🎤",
  "R&B": "🎵",
  Electronic: "🎧",
  Country: "🤠",
  Latin: "💃",
  "Hip-Hop": "🎙️",
  Folk: "🪕",
  Blues: "🎶",
  Reggae: "🌴",
};

export default function CategoryFilter({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (genre: string) => void;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      <button
        onClick={() => onSelect("")}
        className={`flex shrink-0 flex-col items-center gap-1 rounded-xl px-4 py-2.5 text-xs font-medium transition-colors ${
          selected === ""
            ? "bg-gray-900 text-white"
            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
        }`}
      >
        <span className="text-base">🎵</span>
        All
      </button>
      {genres.map((genre) => (
        <button
          key={genre}
          onClick={() => onSelect(genre)}
          className={`flex shrink-0 flex-col items-center gap-1 rounded-xl px-4 py-2.5 text-xs font-medium transition-colors ${
            selected === genre
              ? "bg-gray-900 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          <span className="text-base">{genreIcons[genre]}</span>
          {genre}
        </button>
      ))}
    </div>
  );
}
