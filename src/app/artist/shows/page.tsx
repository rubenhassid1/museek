"use client";

import Link from "next/link";
import Image from "next/image";

const mockShows = [
  {
    id: "show-1",
    name: "Jazz Cocktail Hour",
    price: 400,
    duration: "2 hours",
    type: "Fixed" as const,
    image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=600&h=400&fit=crop",
    views: 312,
    inquiries: 18,
    bookings: 5,
    rating: 4.9,
    eventTypes: ["Wedding", "Corporate", "Private Party"],
  },
  {
    id: "show-2",
    name: "Full Band Package",
    price: 1200,
    duration: "3 hours",
    type: "Fixed" as const,
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop",
    views: 187,
    inquiries: 9,
    bookings: 2,
    rating: 5.0,
    eventTypes: ["Wedding", "Festival", "Concert"],
  },
  {
    id: "show-3",
    name: "Acoustic Duo Set",
    price: 50,
    duration: "1.5 hours",
    type: "Ticketed" as const,
    image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&h=400&fit=crop",
    views: 543,
    inquiries: 7,
    bookings: 1,
    rating: 4.8,
    eventTypes: ["Bar/Restaurant", "Private Party", "Birthday"],
  },
];

export default function MyShowsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Shows</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your show listings and track performance
          </p>
        </div>
        <Link
          href="/artist/shows/new"
          className="inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA]"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4.5v15m7.5-7.5h-15"
            />
          </svg>
          Create New Show
        </Link>
      </div>

      {/* Shows Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockShows.map((show) => (
          <div
            key={show.id}
            className="overflow-hidden rounded-2xl border border-gray-200 bg-white transition-shadow hover:shadow-lg"
          >
            {/* Image */}
            <div className="relative h-48 w-full">
              <Image
                src={show.image}
                alt={show.name}
                fill
                className="object-cover"
                unoptimized
              />
              <span
                className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
                  show.type === "Fixed"
                    ? "bg-[#4F46E5] text-white"
                    : "bg-[#F59E0B] text-white"
                }`}
              >
                {show.type}
              </span>
            </div>

            {/* Info */}
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-900">
                {show.name}
              </h3>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-lg font-bold text-[#4F46E5]">
                  ${show.price}
                  {show.type === "Ticketed" && (
                    <span className="text-sm font-normal text-gray-400">
                      /ticket
                    </span>
                  )}
                </span>
                <span className="text-sm text-gray-500">{show.duration}</span>
              </div>

              {/* Stats Row */}
              <div className="mt-4 grid grid-cols-4 gap-2 rounded-xl bg-gray-50 p-3">
                <div className="text-center">
                  <p className="text-sm font-semibold text-gray-900">
                    {show.views}
                  </p>
                  <p className="text-xs text-gray-400">Views</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-gray-900">
                    {show.inquiries}
                  </p>
                  <p className="text-xs text-gray-400">Inquiries</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-gray-900">
                    {show.bookings}
                  </p>
                  <p className="text-xs text-gray-400">Bookings</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-0.5">
                    <svg
                      className="h-3.5 w-3.5 text-[#F59E0B]"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
                    </svg>
                    <span className="text-sm font-semibold text-gray-900">
                      {show.rating}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400">Rating</p>
                </div>
              </div>

              {/* Event Type Pills */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {show.eventTypes.map((type) => (
                  <span
                    key={type}
                    className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600"
                  >
                    {type}
                  </span>
                ))}
              </div>

              {/* Action Links */}
              <div className="mt-4 flex items-center gap-3 border-t border-gray-100 pt-4">
                <Link
                  href={`/artist/shows/${show.id}`}
                  className="rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#4338CA]"
                >
                  Edit
                </Link>
                <Link
                  href={`/artist/ads?show=${show.id}`}
                  className="text-sm font-medium text-[#4F46E5] hover:text-[#4338CA]"
                >
                  Promote
                </Link>
                <Link
                  href={`/shows/${show.id}`}
                  className="ml-auto text-sm font-medium text-gray-500 hover:text-gray-700"
                >
                  View as Booker
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
