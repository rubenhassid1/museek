"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { eventTypes } from "@/lib/data";

export default function SearchBar({ variant = "hero" }: { variant?: "hero" | "compact" }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [eventType, setEventType] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (location) params.set("location", location);
    if (eventType) params.set("eventType", eventType);
    router.push(`/search?${params.toString()}`);
  };

  if (variant === "compact") {
    return (
      <form onSubmit={handleSearch} className="flex items-center gap-2">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          <input
            type="text"
            placeholder="Search musicians, genres, locations..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-full border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-500 focus:border-rose-500 focus:outline-none focus:ring-1 focus:ring-rose-500"
          />
        </div>
        <button
          type="submit"
          className="rounded-full bg-rose-500 p-2.5 text-white hover:bg-rose-600 transition-colors"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
        </button>
      </form>
    );
  }

  return (
    <form
      onSubmit={handleSearch}
      className="mx-auto w-full max-w-3xl rounded-2xl border border-gray-200 bg-white p-2 shadow-lg"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex-1 px-3 py-2">
          <label className="block text-xs font-semibold text-gray-900">What</label>
          <input
            type="text"
            placeholder="Jazz band, DJ, string quartet..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="mt-0.5 w-full text-sm text-gray-900 placeholder-gray-400 focus:outline-none"
          />
        </div>
        <div className="hidden h-8 w-px bg-gray-200 sm:block" />
        <div className="flex-1 px-3 py-2">
          <label className="block text-xs font-semibold text-gray-900">Where</label>
          <input
            type="text"
            placeholder="City or state"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="mt-0.5 w-full text-sm text-gray-900 placeholder-gray-400 focus:outline-none"
          />
        </div>
        <div className="hidden h-8 w-px bg-gray-200 sm:block" />
        <div className="flex-1 px-3 py-2">
          <label className="block text-xs font-semibold text-gray-900">Event Type</label>
          <select
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            className="mt-0.5 w-full bg-transparent text-sm text-gray-900 focus:outline-none"
          >
            <option value="">Any event</option>
            {eventTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-xl bg-rose-500 px-6 py-3 text-sm font-semibold text-white hover:bg-rose-600 transition-colors"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          Search
        </button>
      </div>
    </form>
  );
}
