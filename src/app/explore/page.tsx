"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

/* ─── Inline Mock Data ─────────────────────────────────────────── */

const trendingShows = [
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=600&h=400&fit=crop",
    name: "The Jazz Collective Experience",
    artistName: "Marcus Rivera Trio",
    genre: "Jazz",
    location: "London, UK",
    price: 450,
    rating: 4.9,
    eventTypes: ["Wedding", "Corporate", "Private Party"],
    equipmentIncluded: true,
  },
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop",
    name: "Acoustic Soul Sessions",
    artistName: "Lena Okafor",
    genre: "Soul / R&B",
    location: "Manchester, UK",
    price: 320,
    rating: 4.8,
    eventTypes: ["Wedding", "Restaurant", "Festival"],
    equipmentIncluded: true,
  },
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&h=400&fit=crop",
    name: "Electric Strings Quartet",
    artistName: "Quartetto Moderna",
    genre: "Classical Crossover",
    location: "Birmingham, UK",
    price: 680,
    rating: 5.0,
    eventTypes: ["Corporate", "Gala", "Wedding"],
    equipmentIncluded: false,
  },
  {
    id: "4",
    image: "https://images.unsplash.com/photo-1501612780327-45045538702b?w=600&h=400&fit=crop",
    name: "Latin Fiesta Band",
    artistName: "Carlos Vega Ensemble",
    genre: "Latin / Salsa",
    location: "Bristol, UK",
    price: 550,
    rating: 4.7,
    eventTypes: ["Party", "Festival", "Corporate"],
    equipmentIncluded: true,
  },
];

const specialRateShows = [
  {
    id: "5",
    image: "https://images.unsplash.com/photo-1485579149621-3123dd979885?w=600&h=400&fit=crop",
    name: "Indie Folk Duo",
    artistName: "Birch & Thorn",
    genre: "Folk / Indie",
    location: "Edinburgh, UK",
    price: 200,
    originalPrice: 320,
    rating: 4.6,
    eventTypes: ["Wedding", "Private Party"],
    equipmentIncluded: true,
    discount: "37% OFF",
  },
  {
    id: "6",
    image: "https://images.unsplash.com/photo-1504704911898-68304a7d2571?w=600&h=400&fit=crop",
    name: "DJ & Sax Combo",
    artistName: "SaxWave",
    genre: "House / Dance",
    location: "Leeds, UK",
    price: 280,
    originalPrice: 400,
    rating: 4.8,
    eventTypes: ["Party", "Corporate", "Club"],
    equipmentIncluded: true,
    discount: "30% OFF",
  },
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=600&h=400&fit=crop",
    name: "Piano Lounge Set",
    artistName: "Elise Fontaine",
    genre: "Jazz / Lounge",
    location: "London, UK",
    price: 175,
    originalPrice: 250,
    rating: 4.9,
    eventTypes: ["Restaurant", "Cocktail Hour", "Hotel"],
    equipmentIncluded: false,
    discount: "30% OFF",
  },
];

const lastMinuteShows = [
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&h=400&fit=crop",
    name: "Rock Covers Party Band",
    artistName: "The Voltage",
    genre: "Rock / Pop",
    location: "Liverpool, UK",
    price: 500,
    rating: 4.7,
    eventTypes: ["Party", "Festival", "Pub"],
    equipmentIncluded: true,
    badge: "Available This Week",
  },
  {
    id: "4",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&h=400&fit=crop",
    name: "Chill Beats DJ Set",
    artistName: "DJ Solaris",
    genre: "Electronic / Chill",
    location: "Brighton, UK",
    price: 250,
    rating: 4.5,
    eventTypes: ["Lounge", "Corporate", "Private Party"],
    equipmentIncluded: true,
    badge: "Available This Week",
  },
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=400&fit=crop",
    name: "Motown Soul Revue",
    artistName: "The Soulstice Band",
    genre: "Soul / Motown",
    location: "London, UK",
    price: 600,
    rating: 4.9,
    eventTypes: ["Wedding", "Gala", "Corporate"],
    equipmentIncluded: true,
    badge: "Available This Week",
  },
];

const topRatedArtists = [
  { id: "1", initials: "MR", name: "Marcus Rivera", genre: "Jazz", location: "London", rating: 4.9, bgColor: "bg-indigo-600" },
  { id: "2", initials: "LO", name: "Lena Okafor", genre: "Soul / R&B", location: "Manchester", rating: 4.8, bgColor: "bg-rose-500" },
  { id: "3", initials: "QM", name: "Quartetto Moderna", genre: "Classical", location: "Birmingham", rating: 5.0, bgColor: "bg-emerald-600" },
  { id: "4", initials: "CV", name: "Carlos Vega", genre: "Latin", location: "Bristol", rating: 4.7, bgColor: "bg-amber-500" },
];

const mostRebookedArtists = [
  { id: "5", initials: "BT", name: "Birch & Thorn", genre: "Folk", location: "Edinburgh", rating: 4.6, bgColor: "bg-teal-600" },
  { id: "6", initials: "SW", name: "SaxWave", genre: "House", location: "Leeds", rating: 4.8, bgColor: "bg-purple-600" },
  { id: "1", initials: "MR", name: "Marcus Rivera", genre: "Jazz", location: "London", rating: 4.9, bgColor: "bg-indigo-600" },
  { id: "3", initials: "EF", name: "Elise Fontaine", genre: "Jazz / Lounge", location: "London", rating: 4.9, bgColor: "bg-pink-500" },
];

const iovisPicksShows = [
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=600&h=400&fit=crop",
    name: "Gospel Choir Experience",
    artistName: "Voices of Grace",
    genre: "Gospel",
    location: "London, UK",
    price: 750,
    rating: 5.0,
    eventTypes: ["Wedding", "Church", "Corporate"],
    equipmentIncluded: true,
  },
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1508854710579-5cecc3a9ff17?w=600&h=400&fit=crop",
    name: "Flamenco Fire Show",
    artistName: "Rosa del Fuego",
    genre: "Flamenco",
    location: "London, UK",
    price: 580,
    rating: 4.9,
    eventTypes: ["Gala", "Private Party", "Restaurant"],
    equipmentIncluded: true,
  },
  {
    id: "5",
    image: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=600&h=400&fit=crop",
    name: "Bollywood Beats Live",
    artistName: "Raj Mehta Band",
    genre: "Bollywood / Fusion",
    location: "Birmingham, UK",
    price: 620,
    rating: 4.8,
    eventTypes: ["Wedding", "Festival", "Party"],
    equipmentIncluded: true,
  },
  {
    id: "6",
    image: "https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?w=600&h=400&fit=crop",
    name: "Celtic Harpist",
    artistName: "Aoife McBride",
    genre: "Celtic / Traditional",
    location: "Glasgow, UK",
    price: 280,
    rating: 4.9,
    eventTypes: ["Wedding", "Funeral", "Ceremony"],
    equipmentIncluded: true,
  },
];

const newOnIovisShows = [
  {
    id: "4",
    image: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=600&h=400&fit=crop",
    name: "Afrobeats Party Set",
    artistName: "Kwame & The Groove",
    genre: "Afrobeats",
    location: "London, UK",
    price: 420,
    rating: 4.5,
    eventTypes: ["Party", "Festival", "Club"],
    equipmentIncluded: true,
    badge: "New",
  },
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=600&h=400&fit=crop",
    name: "Ambient Soundscapes",
    artistName: "Ether Collective",
    genre: "Ambient / Electronic",
    location: "Brighton, UK",
    price: 350,
    rating: 4.4,
    eventTypes: ["Gallery", "Corporate", "Wellness"],
    equipmentIncluded: true,
    badge: "New",
  },
  {
    id: "6",
    image: "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?w=600&h=400&fit=crop",
    name: "K-Pop Dance & Vocal",
    artistName: "Starlight Crew",
    genre: "K-Pop / Pop",
    location: "London, UK",
    price: 480,
    rating: 4.6,
    eventTypes: ["Party", "Festival", "Birthday"],
    equipmentIncluded: false,
    badge: "New",
  },
];

const corporateShows = [
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=600&h=400&fit=crop",
    name: "Smooth Jazz Quartet",
    artistName: "The Blue Note Four",
    genre: "Jazz",
    location: "London, UK",
    price: 520,
    rating: 4.9,
    eventTypes: ["Corporate", "Awards Night", "Gala"],
    equipmentIncluded: true,
  },
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&h=400&fit=crop",
    name: "Corporate Party Band",
    artistName: "The After Hours",
    genre: "Pop / Rock",
    location: "Manchester, UK",
    price: 680,
    rating: 4.8,
    eventTypes: ["Corporate", "Team Building", "Holiday Party"],
    equipmentIncluded: true,
  },
  {
    id: "5",
    image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=600&h=400&fit=crop",
    name: "Classical Piano Recital",
    artistName: "Dr. Anna Volkov",
    genre: "Classical",
    location: "London, UK",
    price: 380,
    rating: 5.0,
    eventTypes: ["Corporate", "Conference", "Dinner"],
    equipmentIncluded: false,
  },
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=600&h=400&fit=crop",
    name: "Networking Lounge DJ",
    artistName: "DJ Elara",
    genre: "Deep House / Lounge",
    location: "London, UK",
    price: 300,
    rating: 4.7,
    eventTypes: ["Corporate", "Networking", "Launch Party"],
    equipmentIncluded: true,
  },
];

const weddingShows = [
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=600&h=400&fit=crop",
    name: "Wedding Jazz Trio",
    artistName: "Marcus Rivera Trio",
    genre: "Jazz",
    location: "London, UK",
    price: 450,
    rating: 4.9,
    eventTypes: ["Wedding", "Ceremony", "Reception"],
    equipmentIncluded: true,
  },
  {
    id: "4",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&h=400&fit=crop",
    name: "String Duo Ceremony",
    artistName: "Strings Attached",
    genre: "Classical",
    location: "Oxford, UK",
    price: 350,
    rating: 4.8,
    eventTypes: ["Wedding", "Ceremony", "Drinks Reception"],
    equipmentIncluded: true,
  },
  {
    id: "6",
    image: "https://images.unsplash.com/photo-1504704911898-68304a7d2571?w=600&h=400&fit=crop",
    name: "Wedding Party Band",
    artistName: "The Hitlist",
    genre: "Pop / Funk",
    location: "London, UK",
    price: 750,
    rating: 4.9,
    eventTypes: ["Wedding", "Evening Party", "First Dance"],
    equipmentIncluded: true,
  },
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop",
    name: "Acoustic Wedding Singer",
    artistName: "Lena Okafor",
    genre: "Acoustic / Soul",
    location: "Manchester, UK",
    price: 280,
    rating: 4.8,
    eventTypes: ["Wedding", "Ceremony", "Intimate"],
    equipmentIncluded: true,
  },
];

const availableWeekendShows = [
  {
    id: "5",
    image: "https://images.unsplash.com/photo-1485579149621-3123dd979885?w=600&h=400&fit=crop",
    name: "Blues Rock Trio",
    artistName: "Muddy Roots",
    genre: "Blues / Rock",
    location: "London, UK",
    price: 380,
    rating: 4.6,
    eventTypes: ["Pub", "Festival", "Private Party"],
    equipmentIncluded: true,
    badge: "This Weekend",
  },
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&h=400&fit=crop",
    name: "Reggae Sunshine Band",
    artistName: "Island Vibes",
    genre: "Reggae",
    location: "Bristol, UK",
    price: 420,
    rating: 4.7,
    eventTypes: ["Party", "Festival", "Bar"],
    equipmentIncluded: true,
    badge: "This Weekend",
  },
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=400&fit=crop",
    name: "Funk & Soul Review",
    artistName: "The Groove Machine",
    genre: "Funk / Soul",
    location: "London, UK",
    price: 550,
    rating: 4.9,
    eventTypes: ["Party", "Gala", "Corporate"],
    equipmentIncluded: true,
    badge: "This Weekend",
  },
];

/* ─── Star Component ───────────────────────────────────────────── */

function Stars({ rating, size = "sm" }: { rating: number; size?: "sm" | "xs" }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  const cls = size === "sm" ? "h-4 w-4" : "h-3 w-3";
  return (
    <span className="inline-flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`${cls} ${i < full || (i === full && half) ? "text-amber-400" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  );
}

/* ─── Show Card Component ──────────────────────────────────────── */

interface ShowCardProps {
  id: string;
  image: string;
  name: string;
  artistName: string;
  genre: string;
  location: string;
  price: number;
  originalPrice?: number;
  rating: number;
  eventTypes: string[];
  equipmentIncluded: boolean;
  badge?: string;
  discount?: string;
  badgeColor?: string;
}

function ShowCard({
  id,
  image,
  name,
  artistName,
  genre,
  location,
  price,
  originalPrice,
  rating,
  eventTypes,
  equipmentIncluded,
  badge,
  discount,
  badgeColor = "bg-indigo-600",
}: ShowCardProps) {
  return (
    <Link
      href={`/shows/${id}`}
      className="group block min-w-[280px] max-w-[300px] flex-shrink-0 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-lg"
    >
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          unoptimized
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {badge && (
          <span className={`absolute left-3 top-3 rounded-full ${badgeColor} px-3 py-1 text-xs font-semibold text-white shadow-md`}>
            {badge}
          </span>
        )}
        {discount && (
          <span className="absolute right-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white shadow-md">
            {discount}
          </span>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-gray-900">{name}</h3>
            <p className="text-xs text-gray-500">{artistName}</p>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-600">
            <Stars rating={rating} size="xs" />
            <span className="font-medium">{rating}</span>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z" />
          </svg>
          <span>{genre}</span>
          <span className="text-gray-300">|</span>
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
          </svg>
          <span>{location}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1">
          {eventTypes.map((type) => (
            <span key={type} className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-medium text-indigo-700">
              {type}
            </span>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-gray-50 pt-3">
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-bold text-indigo-600">&pound;{price}</span>
            {originalPrice && (
              <span className="text-xs text-gray-400 line-through">&pound;{originalPrice}</span>
            )}
          </div>
          {equipmentIncluded && (
            <span className="flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-medium text-green-700">
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              Equipment Incl.
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

/* ─── Mini Artist Card Component ───────────────────────────────── */

interface MiniArtistCardProps {
  id: string;
  initials: string;
  name: string;
  genre: string;
  location: string;
  rating: number;
  bgColor: string;
}

function MiniArtistCard({ id, initials, name, genre, location, rating, bgColor }: MiniArtistCardProps) {
  return (
    <Link
      href={`/artists/${id}`}
      className="group flex min-w-[220px] max-w-[240px] flex-shrink-0 items-center gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md"
    >
      <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full ${bgColor} text-sm font-bold text-white`}>
        {initials}
      </div>
      <div className="min-w-0 flex-1">
        <h4 className="truncate text-sm font-semibold text-gray-900">{name}</h4>
        <p className="truncate text-xs text-gray-500">{genre} &middot; {location}</p>
        <div className="mt-1 flex items-center gap-1">
          <Stars rating={rating} size="xs" />
          <span className="text-xs font-medium text-gray-600">{rating}</span>
        </div>
      </div>
      <span className="text-xs font-semibold text-indigo-600 opacity-0 transition-opacity group-hover:opacity-100">
        View
      </span>
    </Link>
  );
}

/* ─── Section Wrapper ──────────────────────────────────────────── */

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-xl font-bold text-gray-900 sm:text-2xl">{title}</h2>
      <div className="scrollbar-hide -mx-4 flex gap-4 overflow-x-auto px-4 pb-4 sm:-mx-0 sm:px-0">
        {children}
      </div>
    </section>
  );
}

/* ─── Page ─────────────────────────────────────────────────────── */

export default function ExplorePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* ── AI Search Hero ─────────────────────────────────────── */}
      <section className="bg-white pb-8 pt-8 sm:pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Discover Live Music
            </h1>
            <p className="mt-2 text-gray-500">
              Find the perfect musician for any event, any budget, anywhere.
            </p>
          </div>

          <form onSubmit={handleSearch} className="mx-auto mt-8 max-w-2xl">
            <div className="relative rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 p-[2px] shadow-lg shadow-indigo-200/50">
              <div className="flex items-center rounded-[14px] bg-white">
                <div className="flex items-center pl-4 text-indigo-500">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Describe your ideal musician... e.g. 'jazz trio for wedding reception under $500'"
                  className="flex-1 border-0 bg-transparent px-4 py-4 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-0"
                />
                <button
                  type="submit"
                  className="mr-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
                >
                  Search
                </button>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {["Jazz", "Wedding Band", "DJ", "Classical", "Acoustic", "Corporate"].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSearchQuery(tag)}
                  className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-600 transition-colors hover:border-indigo-300 hover:text-indigo-600"
                >
                  {tag}
                </button>
              ))}
            </div>
          </form>
        </div>
      </section>

      {/* ── Content Sections ───────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        {/* 1. Trending */}
        <Section title="Trending in Your Area">
          {trendingShows.map((show) => (
            <ShowCard key={show.id + show.name} {...show} />
          ))}
        </Section>

        {/* 2. Special Rates */}
        <Section title="Special Rates">
          {specialRateShows.map((show) => (
            <ShowCard key={show.id + show.name} {...show} />
          ))}
        </Section>

        {/* 3. Last-Minute Availability */}
        <Section title="Last-Minute Availability">
          {lastMinuteShows.map((show) => (
            <ShowCard key={show.id + show.name} {...show} badgeColor="bg-orange-500" />
          ))}
        </Section>

        {/* 4. Top Rated */}
        <Section title="Top Rated">
          {topRatedArtists.map((artist) => (
            <MiniArtistCard key={artist.id + artist.name} {...artist} />
          ))}
        </Section>

        {/* 5. Most Rebooked */}
        <Section title="Most Rebooked">
          {mostRebookedArtists.map((artist) => (
            <MiniArtistCard key={artist.id + artist.name} {...artist} />
          ))}
        </Section>

        {/* 6. IOVIS Picks */}
        <Section title="IOVIS Picks">
          {iovisPicksShows.map((show) => (
            <ShowCard key={show.id + show.name} {...show} badge="IOVIS Pick" badgeColor="bg-indigo-600" />
          ))}
        </Section>

        {/* 7. New on IOVIS */}
        <Section title="New on IOVIS">
          {newOnIovisShows.map((show) => (
            <ShowCard key={show.id + show.name} {...show} badgeColor="bg-emerald-500" />
          ))}
        </Section>

        {/* 8. Perfect for Corporate Events */}
        <Section title="Perfect for Corporate Events">
          {corporateShows.map((show) => (
            <ShowCard key={show.id + show.name} {...show} />
          ))}
        </Section>

        {/* 9. Perfect for Weddings */}
        <Section title="Perfect for Weddings">
          {weddingShows.map((show) => (
            <ShowCard key={show.id + show.name} {...show} />
          ))}
        </Section>

        {/* 10. Available This Weekend */}
        <Section title="Available This Weekend">
          {availableWeekendShows.map((show) => (
            <ShowCard key={show.id + show.name} {...show} badgeColor="bg-red-500" />
          ))}
        </Section>

        {/* ── Browse All CTA ──────────────────────────────────── */}
        <div className="mt-16 text-center">
          <Link
            href="/search"
            className="inline-flex items-center rounded-full bg-indigo-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-indigo-700 hover:shadow-xl"
          >
            Browse All Shows
            <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
