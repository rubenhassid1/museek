"use client";

const genreIcons: Record<string, string> = {
  Jazz: "🎷", Rock: "🎸", Classical: "🎻", Pop: "🎤", "R&B": "🎵",
  Electronic: "🎧", Country: "🤠", Latin: "💃", "Hip-Hop": "🎙️",
  Folk: "🪕", Blues: "🎶", Reggae: "🌴",
};

const genres = ["Jazz", "Rock", "Classical", "Pop", "R&B", "Electronic", "Country", "Latin", "Hip-Hop", "Folk", "Blues", "Reggae"];

export default function CategoryFilter({ selected, onSelect }: { selected: string; onSelect: (g: string) => void }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      <button onClick={() => onSelect("")}
        className={`flex shrink-0 flex-col items-center gap-1 rounded-xl px-4 py-2.5 text-xs font-medium transition-colors ${selected === "" ? "bg-[#4F46E5] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
        <span className="text-base">🎵</span>All
      </button>
      {genres.map((g) => (
        <button key={g} onClick={() => onSelect(g)}
          className={`flex shrink-0 flex-col items-center gap-1 rounded-xl px-4 py-2.5 text-xs font-medium transition-colors ${selected === g ? "bg-[#4F46E5] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
          <span className="text-base">{genreIcons[g] || "🎵"}</span>{g}
        </button>
      ))}
    </div>
  );
}
