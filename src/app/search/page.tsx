"use client";

import { useSearchParams } from "next/navigation";
import { useState, useMemo, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";

const genres = ["Jazz", "Rock", "Classical", "Pop", "R&B", "Electronic", "Country", "Latin", "Hip-Hop", "Folk", "Blues", "Reggae"];
const eventTypes = ["Wedding", "Corporate Event", "Birthday Party", "Concert", "Festival", "Private Dinner", "Cocktail Hour", "Gala", "Bar/Club Night"];

const genreIcons: Record<string, string> = {
  Jazz: "🎷", Rock: "🎸", Classical: "🎻", Pop: "🎤", "R&B": "🎵",
  Electronic: "🎧", Country: "🤠", Latin: "💃", "Hip-Hop": "🎙️",
  Folk: "🪕", Blues: "🎶", Reggae: "🌴",
};

const allShows = [
  { id: "1", name: "Jazz Quartet Evening", artistName: "Marcus Rivera Quartet", genre: "Jazz", location: "New York, NY", price: 350, rating: 4.97, reviewCount: 234, image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800&h=600&fit=crop", eventTypes: ["Wedding", "Corporate Event", "Cocktail Hour"], equipment: true, bandSize: 4, duration: 3 },
  { id: "2", name: "Classical Strings Ceremony", artistName: "Elena Strings Ensemble", genre: "Classical", location: "Los Angeles, CA", price: 400, rating: 4.95, reviewCount: 189, image: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=800&h=600&fit=crop", eventTypes: ["Wedding", "Gala", "Memorial"], equipment: true, bandSize: 4, duration: 2 },
  { id: "3", name: "Rock The House", artistName: "The Voltage", genre: "Rock", location: "Austin, TX", price: 500, rating: 4.92, reviewCount: 156, image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop", eventTypes: ["Concert", "Festival", "Corporate Event"], equipment: true, bandSize: 5, duration: 3 },
  { id: "4", name: "Acoustic Pop Set", artistName: "Sophia Bell", genre: "Pop", location: "Nashville, TN", price: 275, rating: 4.98, reviewCount: 312, image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=800&h=600&fit=crop", eventTypes: ["Wedding", "Birthday Party", "Private Dinner"], equipment: false, bandSize: 1, duration: 2 },
  { id: "5", name: "Electronic Dance Night", artistName: "DJ Pulse", genre: "Electronic", location: "Miami, FL", price: 325, rating: 4.88, reviewCount: 198, image: "https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=800&h=600&fit=crop", eventTypes: ["Birthday Party", "Festival", "Bar/Club Night"], equipment: true, bandSize: 1, duration: 4 },
  { id: "6", name: "Latin Fiesta Band", artistName: "Alma Fuego", genre: "Latin", location: "Houston, TX", price: 450, rating: 4.94, reviewCount: 167, image: "https://images.unsplash.com/photo-1504704911898-68304a7d2807?w=800&h=600&fit=crop", eventTypes: ["Wedding", "Birthday Party", "Festival"], equipment: true, bandSize: 7, duration: 3 },
  { id: "7", name: "Soul & Motown Revue", artistName: "Indigo Soul", genre: "R&B", location: "Atlanta, GA", price: 375, rating: 4.91, reviewCount: 143, image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=600&fit=crop", eventTypes: ["Wedding", "Corporate Event", "Gala"], equipment: true, bandSize: 4, duration: 3 },
  { id: "8", name: "Folk Duo Acoustic Set", artistName: "Cedar & Pine", genre: "Folk", location: "Portland, OR", price: 225, rating: 4.96, reviewCount: 201, image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800&h=600&fit=crop", eventTypes: ["Wedding", "Private Dinner", "Cocktail Hour"], equipment: false, bandSize: 2, duration: 2 },
  { id: "9", name: "Country Hits Live", artistName: "Blue Highway", genre: "Country", location: "Nashville, TN", price: 425, rating: 4.89, reviewCount: 178, image: "https://images.unsplash.com/photo-1506485338023-6ce5f36692df?w=800&h=600&fit=crop", eventTypes: ["Wedding", "Festival", "Bar/Club Night"], equipment: true, bandSize: 5, duration: 3 },
  { id: "10", name: "Live Hip-Hop Experience", artistName: "Vibe Collective", genre: "Hip-Hop", location: "Chicago, IL", price: 550, rating: 4.93, reviewCount: 112, image: "https://images.unsplash.com/photo-1547355253-ff0740f6e8c1?w=800&h=600&fit=crop", eventTypes: ["Corporate Event", "Festival", "Birthday Party"], equipment: true, bandSize: 6, duration: 2 },
  { id: "11", name: "Delta Blues Session", artistName: "Bayou Brothers", genre: "Blues", location: "New Orleans, LA", price: 300, rating: 4.90, reviewCount: 134, image: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=800&h=600&fit=crop", eventTypes: ["Bar/Club Night", "Festival", "Private Dinner"], equipment: true, bandSize: 3, duration: 2 },
  { id: "12", name: "Island Vibes Band", artistName: "Island Breeze", genre: "Reggae", location: "San Diego, CA", price: 350, rating: 4.87, reviewCount: 145, image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&h=600&fit=crop", eventTypes: ["Wedding", "Festival", "Birthday Party"], equipment: true, bandSize: 6, duration: 3 },
];

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") || "";
  const initialGenre = searchParams.get("genre") || "";
  const initialLocation = searchParams.get("location") || "";
  const initialEventType = searchParams.get("eventType") || "";

  const [query, setQuery] = useState(initialQ);
  const [selectedGenre, setSelectedGenre] = useState(initialGenre);
  const [location, setLocation] = useState(initialLocation);
  const [eventType, setEventType] = useState(initialEventType);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [sortBy, setSortBy] = useState<string>("rating");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const results = useMemo(() => {
    let filtered = allShows.filter((s) => {
      if (query) {
        const q = query.toLowerCase();
        if (!s.name.toLowerCase().includes(q) && !s.artistName.toLowerCase().includes(q) && !s.genre.toLowerCase().includes(q) && !s.location.toLowerCase().includes(q)) return false;
      }
      if (selectedGenre && s.genre !== selectedGenre) return false;
      if (location && !s.location.toLowerCase().includes(location.toLowerCase())) return false;
      if (eventType && !s.eventTypes.some((e) => e.toLowerCase() === eventType.toLowerCase())) return false;
      if (s.price > maxPrice && maxPrice < 1000) return false;
      return true;
    });
    return [...filtered].sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "reviews") return b.reviewCount - a.reviewCount;
      return 0;
    });
  }, [query, selectedGenre, location, eventType, maxPrice, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* AI Search */}
      <div className="relative">
        <div className="rounded-2xl border border-gray-200 bg-white p-1 shadow-sm">
          <div className="flex items-center gap-3 px-4 py-3">
            <svg className="h-5 w-5 shrink-0 text-[#4F46E5]" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" /></svg>
            <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Describe your ideal musician... e.g. 'jazz trio for wedding reception under $500'" className="w-full text-sm text-gray-900 placeholder-gray-400 focus:outline-none" />
          </div>
        </div>
      </div>

      {/* Genre Pills */}
      <div className="mt-6 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        <button onClick={() => setSelectedGenre("")} className={`flex shrink-0 flex-col items-center gap-1 rounded-xl px-4 py-2.5 text-xs font-medium transition-colors ${selectedGenre === "" ? "bg-[#4F46E5] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
          <span className="text-base">🎵</span>All
        </button>
        {genres.map((g) => (
          <button key={g} onClick={() => setSelectedGenre(selectedGenre === g ? "" : g)} className={`flex shrink-0 flex-col items-center gap-1 rounded-xl px-4 py-2.5 text-xs font-medium transition-colors ${selectedGenre === g ? "bg-[#4F46E5] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
            <span className="text-base">{genreIcons[g] || "🎵"}</span>{g}
          </button>
        ))}
      </div>

      {/* Toolbar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-gray-600">
          <span className="font-semibold text-gray-900">{results.length}</span> show{results.length !== 1 ? "s" : ""} found
          {query && <span> matching &ldquo;{query}&rdquo;</span>}
          {selectedGenre && <span> in {selectedGenre}</span>}
        </p>
        <div className="flex items-center gap-3">
          <button onClick={() => setFiltersOpen(!filtersOpen)} className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" /></svg>
            Filters
          </button>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 focus:border-[#4F46E5] focus:outline-none">
            <option value="rating">Top Rated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="reviews">Most Reviews</option>
          </select>
        </div>
      </div>

      {/* Filters */}
      {filtersOpen && (
        <div className="mt-4 rounded-xl border border-gray-200 bg-gray-50 p-6 animate-fade-in">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Location</label>
              <input type="text" placeholder="City or state" value={location} onChange={(e) => setLocation(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Event Type</label>
              <select value={eventType} onChange={(e) => setEventType(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none">
                <option value="">Any event</option>
                {eventTypes.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Max Budget: ${maxPrice >= 1000 ? "1000+" : maxPrice}/show</label>
              <input type="range" min={100} max={1000} step={50} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="mt-3 w-full accent-[#4F46E5]" />
            </div>
            <div className="flex items-end">
              <button onClick={() => { setQuery(""); setSelectedGenre(""); setLocation(""); setEventType(""); setMaxPrice(1000); }} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-white">
                Clear All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {results.map((show) => (
          <Link key={show.id} href={`/shows/${show.id}`} className="group block">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-200">
              <Image src={show.image} alt={show.name} fill className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" unoptimized />
            </div>
            <div className="mt-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 truncate">{show.name}</h3>
                <div className="ml-2 flex shrink-0 items-center gap-1">
                  <svg className="h-3.5 w-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  <span className="text-sm font-medium text-gray-900">{show.rating}</span>
                  <span className="text-xs text-gray-500">({show.reviewCount})</span>
                </div>
              </div>
              <p className="mt-0.5 text-sm text-gray-500">{show.artistName} &middot; {show.location}</p>
              <div className="mt-1 flex flex-wrap gap-1">
                {show.eventTypes.slice(0, 2).map((t) => (
                  <span key={t} className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-700">{t}</span>
                ))}
              </div>
              <div className="mt-1.5 flex items-center justify-between">
                <p><span className="font-semibold text-gray-900">${show.price}</span><span className="text-sm text-gray-500"> / {show.duration}h set</span></p>
                {show.equipment && <span className="text-[11px] text-green-600 font-medium">Equipment incl.</span>}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {results.length === 0 && (
        <div className="py-20 text-center">
          <svg className="mx-auto h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="m9 9 10.5-3m0 6.553v3.75a2.25 2.25 0 0 1-1.632 2.163l-1.32.377a1.803 1.803 0 1 1-.99-3.467l2.31-.66a2.25 2.25 0 0 0 1.632-2.163Zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 0 1-1.632 2.163l-1.32.377a1.803 1.803 0 0 1-.99-3.467l2.31-.66A2.25 2.25 0 0 0 9 15.553Z" /></svg>
          <h3 className="mt-4 text-lg font-semibold text-gray-900">No shows found</h3>
          <p className="mt-2 text-gray-500">Try adjusting your filters or search for something different.</p>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="flex min-h-[60vh] items-center justify-center"><div className="text-gray-500">Loading...</div></div>}>
      <SearchContent />
    </Suspense>
  );
}
