"use client";

import Link from "next/link";
import { formatCurrency } from "@/lib/utils";

// ─── Mock Data ──────────────────────────────────────────────────

const userName = "Sarah";

const upcomingEvents = [
  {
    id: "b1",
    artistName: "The Velvet Keys",
    date: "2026-03-21",
    time: "7:00 PM",
    venue: "The Grand Ballroom, Mayfair",
    eventType: "Corporate Gala",
    status: "confirmed" as const,
    daysUntil: 5,
  },
  {
    id: "b2",
    artistName: "Luna Jazz Quartet",
    date: "2026-04-02",
    time: "6:30 PM",
    venue: "Ivy Restaurant, Chelsea",
    eventType: "Client Dinner",
    status: "pending" as const,
    daysUntil: 17,
  },
  {
    id: "b3",
    artistName: "Acoustic Ember",
    date: "2026-04-18",
    time: "12:00 PM",
    venue: "Rooftop Terrace, Shoreditch",
    eventType: "Product Launch",
    status: "confirmed" as const,
    daysUntil: 33,
  },
];

const favouritedArtists = [
  { id: "a1", name: "The Velvet Keys", genre: "Jazz & Soul", rating: 4.9, initial: "VK" },
  { id: "a2", name: "Electric Strings Duo", genre: "Classical Crossover", rating: 4.8, initial: "ES" },
  { id: "a3", name: "Marcus Cole Band", genre: "Funk & R&B", rating: 4.7, initial: "MC" },
  { id: "a4", name: "Skyline Acoustics", genre: "Indie Folk", rating: 4.6, initial: "SA" },
];

const recentlyViewed = [
  { id: "s1", name: "Evening Jazz Experience", artistName: "Luna Jazz Quartet", price: 1200 },
  { id: "s2", name: "Acoustic Sunset Set", artistName: "Skyline Acoustics", price: 800 },
  { id: "s3", name: "Party Funk Package", artistName: "Marcus Cole Band", price: 2200 },
];

const eventBriefs = [
  {
    id: "eb1",
    name: "Monthly Client Dinner",
    eventType: "Private Dining",
    genre: "Jazz",
    budget: 1500,
    location: "Central London",
  },
  {
    id: "eb2",
    name: "Quarterly All-Hands",
    eventType: "Corporate Event",
    genre: "Acoustic Pop",
    budget: 2500,
    location: "East London",
  },
];

const budgetData = {
  thisMonth: 3200,
  thisQuarter: 9800,
  avgPerBooking: 1633,
  totalBookings: 6,
};

const monthlySpending = [
  { month: "January 2026", amount: 3200, bookings: 2 },
  { month: "February 2026", amount: 3400, bookings: 2 },
  { month: "March 2026", amount: 3200, bookings: 2 },
];

const recommendedArtists = [
  {
    id: "r1",
    name: "Noire Ensemble",
    genre: "Contemporary Jazz",
    rating: 4.9,
    initial: "NE",
    reason: "Based on your love of jazz bookings",
    price: 1400,
  },
  {
    id: "r2",
    name: "The Echo Chamber",
    genre: "Indie Acoustic",
    rating: 4.7,
    initial: "EC",
    reason: "Popular with corporate event planners",
    price: 1100,
  },
  {
    id: "r3",
    name: "Brass & Grace",
    genre: "Funk & Soul",
    rating: 4.8,
    initial: "BG",
    reason: "Highly rated for private dining events",
    price: 1800,
  },
];

const pastBookingsForRebook = [
  {
    id: "pb1",
    artistName: "The Velvet Keys",
    showName: "Jazz Cocktail Hour",
    lastDate: "2026-01-15",
    venue: "The Grand Ballroom, Mayfair",
    price: 1600,
  },
  {
    id: "pb2",
    artistName: "Electric Strings Duo",
    showName: "Classical Elegance Set",
    lastDate: "2025-12-08",
    venue: "Ivy Restaurant, Chelsea",
    price: 1400,
  },
];

// ─── Component ──────────────────────────────────────────────────

export default function PlannerDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Your Event Planner Dashboard
          </h1>
          <p className="mt-1 text-gray-500">
            Welcome back, {userName}. Here&apos;s what&apos;s happening with your events.
          </p>
        </div>

        {/* Row 1: Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <p className="text-sm font-medium text-gray-500">Upcoming Events</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {upcomingEvents.length}
            </p>
            <p className="mt-1 text-sm text-gray-400">
              Next: in {upcomingEvents[0].daysUntil} days
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <p className="text-sm font-medium text-gray-500">
              Total Spent This Quarter
            </p>
            <p className="mt-2 text-3xl font-bold text-[#4F46E5]">
              {formatCurrency(budgetData.thisQuarter)}
            </p>
            <p className="mt-1 text-sm text-gray-400">
              {budgetData.totalBookings} bookings
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <p className="text-sm font-medium text-gray-500">
              Average Per Booking
            </p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {formatCurrency(budgetData.avgPerBooking)}
            </p>
            <p className="mt-1 text-sm text-gray-400">
              {formatCurrency(budgetData.thisMonth)} this month
            </p>
          </div>
        </div>

        {/* My Upcoming Events Timeline */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            My Upcoming Events
          </h2>
          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="text-center min-w-[60px]">
                    <p className="text-sm font-semibold text-[#4F46E5]">
                      {new Date(event.date).toLocaleDateString("en-US", {
                        month: "short",
                      })}
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {new Date(event.date).getDate()}
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-gray-900">
                        {event.artistName}
                      </h3>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-[#4F46E5]">
                        In {event.daysUntil} days
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {event.eventType}
                    </p>
                    <p className="text-sm text-gray-400">
                      {event.venue} &middot; {event.time}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      event.status === "confirmed"
                        ? "bg-green-100 text-green-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {event.status === "confirmed" ? "Confirmed" : "Pending"}
                  </span>
                  <Link
                    href={`/bookings`}
                    className="text-sm text-[#4F46E5] hover:underline"
                  >
                    View Backup Artists
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Discover Artists For You */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Discover Artists For You
          </h2>
          <div className="flex gap-6 overflow-x-auto pb-4 -mx-4 px-4">
            {recommendedArtists.map((artist) => (
              <div
                key={artist.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 min-w-[280px] flex-shrink-0"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-[#4F46E5] flex items-center justify-center text-white font-semibold text-sm">
                    {artist.initial}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {artist.name}
                    </h3>
                    <p className="text-sm text-gray-500">{artist.genre}</p>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mb-3 italic">
                  {artist.reason}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <svg
                      className="w-4 h-4 text-yellow-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                    <span className="text-sm font-medium text-gray-700">
                      {artist.rating}
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">
                    From {formatCurrency(artist.price)}
                  </span>
                </div>
                <Link
                  href={`/artists/${artist.id}`}
                  className="mt-3 block w-full text-center py-2 px-4 bg-[#4F46E5] text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  View Profile
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* My Favourited Artists */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            My Favourited Artists
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {favouritedArtists.map((artist) => (
              <div
                key={artist.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-5"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 font-semibold text-sm">
                    {artist.initial}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                      <svg
                        className="w-4 h-4 text-yellow-400 fill-current flex-shrink-0"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                      <h3 className="font-semibold text-gray-900 truncate">
                        {artist.name}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-500">{artist.genre}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <svg
                      className="w-3.5 h-3.5 text-yellow-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                    <span className="text-sm text-gray-600">{artist.rating}</span>
                  </div>
                  <Link
                    href={`/artists/${artist.id}`}
                    className="py-1.5 px-3 bg-[#4F46E5] text-white text-xs font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                    Rebook
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Event Brief Templates */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Event Brief Templates
            </h2>
            <button className="py-2 px-4 border border-[#4F46E5] text-[#4F46E5] text-sm font-medium rounded-lg hover:bg-indigo-50 transition-colors">
              + Create New Brief
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {eventBriefs.map((brief) => (
              <div
                key={brief.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
              >
                <h3 className="font-semibold text-gray-900 mb-2">
                  {brief.name}
                </h3>
                <div className="space-y-1 mb-4">
                  <p className="text-sm text-gray-500">
                    <span className="font-medium text-gray-700">Type:</span>{" "}
                    {brief.eventType}
                  </p>
                  <p className="text-sm text-gray-500">
                    <span className="font-medium text-gray-700">Genre:</span>{" "}
                    {brief.genre}
                  </p>
                  <p className="text-sm text-gray-500">
                    <span className="font-medium text-gray-700">Budget:</span>{" "}
                    {formatCurrency(brief.budget)}
                  </p>
                  <p className="text-sm text-gray-500">
                    <span className="font-medium text-gray-700">Location:</span>{" "}
                    {brief.location}
                  </p>
                </div>
                <Link
                  href="/search"
                  className="inline-block py-2 px-4 bg-[#4F46E5] text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Use Brief
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* One-Click Rebook */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            One-Click Rebook
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pastBookingsForRebook.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              >
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {booking.artistName}
                  </h3>
                  <p className="text-sm text-gray-600">{booking.showName}</p>
                  <p className="text-sm text-gray-400">
                    Last booked:{" "}
                    {new Date(booking.lastDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}{" "}
                    &middot; {booking.venue}
                  </p>
                  <p className="text-sm font-medium text-gray-700 mt-1">
                    {formatCurrency(booking.price)}
                  </p>
                </div>
                <button className="py-2 px-4 bg-[#4F46E5] text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap">
                  Rebook for New Date
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Budget Tracking */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Budget Tracking
          </h2>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-500">
                    Month
                  </th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-500">
                    Amount Spent
                  </th>
                  <th className="text-left py-3 px-6 text-sm font-medium text-gray-500">
                    # Bookings
                  </th>
                </tr>
              </thead>
              <tbody>
                {monthlySpending.map((row, i) => (
                  <tr
                    key={row.month}
                    className={i < monthlySpending.length - 1 ? "border-b border-gray-100" : ""}
                  >
                    <td className="py-3 px-6 text-sm text-gray-900">
                      {row.month}
                    </td>
                    <td className="py-3 px-6 text-sm font-medium text-gray-900">
                      {formatCurrency(row.amount)}
                    </td>
                    <td className="py-3 px-6 text-sm text-gray-600">
                      {row.bookings}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Recently Viewed */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Recently Viewed Shows
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {recentlyViewed.map((show) => (
              <Link
                key={show.id}
                href={`/shows/${show.id}`}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:border-[#4F46E5] transition-colors"
              >
                <h3 className="font-semibold text-gray-900">{show.name}</h3>
                <p className="text-sm text-gray-500 mt-1">
                  {show.artistName}
                </p>
                <p className="text-sm font-medium text-[#4F46E5] mt-2">
                  From {formatCurrency(show.price)}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Post-Event Reviews Prompt */}
        <section className="mb-10">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="font-semibold text-gray-900">
                Post-Event Reviews
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                You have <span className="font-medium">1 event</span> to review.
                Your feedback helps artists grow and other bookers decide.
              </p>
            </div>
            <Link
              href="/bookings"
              className="py-2 px-4 bg-amber-500 text-white text-sm font-medium rounded-lg hover:bg-amber-600 transition-colors whitespace-nowrap"
            >
              Leave Review
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
