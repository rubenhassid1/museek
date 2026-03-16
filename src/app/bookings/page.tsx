"use client";

import { useState } from "react";
import Link from "next/link";
import { formatCurrency } from "@/lib/utils";
import type { BookingStatus } from "@/lib/types";

// ─── Mock Data ──────────────────────────────────────────────────

interface MockBackupArtist {
  name: string;
  genre: string;
  price: number;
  rating: number;
  available: boolean;
}

interface MockBooking {
  id: string;
  showName: string;
  artistName: string;
  eventDate: string;
  eventTime: string;
  venue: string;
  eventType: string;
  status: BookingStatus;
  totalPrice: number;
  paymentStatus: "held" | "released" | "refunded" | "cancelled";
  guestCount: number;
  hasReview: boolean;
  cancellationReason?: string;
  backupArtists: MockBackupArtist[];
}

const mockBookings: MockBooking[] = [
  {
    id: "bk-001",
    showName: "Jazz Cocktail Hour",
    artistName: "The Velvet Keys",
    eventDate: "2026-03-21",
    eventTime: "7:00 PM",
    venue: "The Grand Ballroom, Mayfair",
    eventType: "Corporate Gala",
    status: "confirmed",
    totalPrice: 1600,
    paymentStatus: "held",
    guestCount: 120,
    hasReview: false,
    backupArtists: [
      { name: "Noire Ensemble", genre: "Contemporary Jazz", price: 1400, rating: 4.9, available: true },
      { name: "Blue Note Trio", genre: "Classic Jazz", price: 1300, rating: 4.7, available: true },
      { name: "Midnight Sax", genre: "Smooth Jazz", price: 1500, rating: 4.8, available: false },
    ],
  },
  {
    id: "bk-002",
    showName: "Evening Jazz Experience",
    artistName: "Luna Jazz Quartet",
    eventDate: "2026-04-02",
    eventTime: "6:30 PM",
    venue: "Ivy Restaurant, Chelsea",
    eventType: "Client Dinner",
    status: "confirmed",
    totalPrice: 1200,
    paymentStatus: "held",
    guestCount: 40,
    hasReview: false,
    backupArtists: [
      { name: "Sarah Wells Duo", genre: "Acoustic Jazz", price: 950, rating: 4.6, available: true },
      { name: "The Harmonists", genre: "Vocal Jazz", price: 1100, rating: 4.5, available: false },
    ],
  },
  {
    id: "bk-003",
    showName: "Acoustic Sunset Set",
    artistName: "Skyline Acoustics",
    eventDate: "2026-02-14",
    eventTime: "5:00 PM",
    venue: "Rooftop Terrace, Shoreditch",
    eventType: "Team Social",
    status: "completed",
    totalPrice: 800,
    paymentStatus: "released",
    guestCount: 60,
    hasReview: false,
    backupArtists: [
      { name: "Amber & Oak", genre: "Indie Folk", price: 750, rating: 4.4, available: true },
      { name: "River Stone", genre: "Acoustic Pop", price: 850, rating: 4.6, available: true },
    ],
  },
  {
    id: "bk-004",
    showName: "Party Funk Package",
    artistName: "Marcus Cole Band",
    eventDate: "2026-03-28",
    eventTime: "8:00 PM",
    venue: "Warehouse 54, Camden",
    eventType: "Company Party",
    status: "pending",
    totalPrice: 2200,
    paymentStatus: "held",
    guestCount: 200,
    hasReview: false,
    backupArtists: [
      { name: "Groove Machine", genre: "Funk & Soul", price: 2000, rating: 4.7, available: true },
      { name: "The Pocket Band", genre: "Funk & R&B", price: 2100, rating: 4.5, available: true },
      { name: "Soul Collective", genre: "Neo Soul", price: 1900, rating: 4.8, available: false },
    ],
  },
  {
    id: "bk-005",
    showName: "Classical Elegance Set",
    artistName: "Electric Strings Duo",
    eventDate: "2026-01-20",
    eventTime: "3:00 PM",
    venue: "The Conservatory, Kensington",
    eventType: "Wedding Reception",
    status: "cancelled",
    totalPrice: 1400,
    paymentStatus: "refunded",
    guestCount: 80,
    hasReview: false,
    cancellationReason: "Artist unavailable due to illness. Full refund issued.",
    backupArtists: [
      { name: "Aria Strings", genre: "Classical Crossover", price: 1350, rating: 4.7, available: true },
      { name: "The Bow Collective", genre: "Modern Classical", price: 1450, rating: 4.6, available: true },
    ],
  },
  {
    id: "bk-006",
    showName: "DJ & Live Percussion",
    artistName: "BeatSync",
    eventDate: "2026-02-05",
    eventTime: "9:00 PM",
    venue: "The Loft, Brixton",
    eventType: "Launch Party",
    status: "declined",
    totalPrice: 1800,
    paymentStatus: "refunded",
    guestCount: 150,
    hasReview: false,
    cancellationReason: "Artist declined the booking request.",
    backupArtists: [
      { name: "Pulse DJ", genre: "Electronic / Live", price: 1700, rating: 4.4, available: true },
      { name: "Rhythm Lab", genre: "Electronic Fusion", price: 1900, rating: 4.6, available: false },
    ],
  },
];

// ─── Helpers ────────────────────────────────────────────────────

type TabKey = "upcoming" | "past" | "cancelled";

function filterBookings(tab: TabKey): MockBooking[] {
  switch (tab) {
    case "upcoming":
      return mockBookings.filter(
        (b) => b.status === "pending" || b.status === "confirmed"
      );
    case "past":
      return mockBookings.filter((b) => b.status === "completed");
    case "cancelled":
      return mockBookings.filter(
        (b) => b.status === "cancelled" || b.status === "declined"
      );
  }
}

function statusBadge(status: BookingStatus) {
  const styles: Record<BookingStatus, string> = {
    confirmed: "bg-green-100 text-green-800",
    pending: "bg-amber-100 text-amber-800",
    completed: "bg-gray-100 text-gray-700",
    cancelled: "bg-red-100 text-red-700",
    declined: "bg-red-100 text-red-700",
  };
  const labels: Record<BookingStatus, string> = {
    confirmed: "Confirmed",
    pending: "Pending",
    completed: "Completed",
    cancelled: "Cancelled",
    declined: "Declined",
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}

function paymentLabel(paymentStatus: MockBooking["paymentStatus"]) {
  const map: Record<MockBooking["paymentStatus"], { label: string; color: string }> = {
    held: { label: "Payment held", color: "text-amber-600" },
    released: { label: "Payment released", color: "text-green-600" },
    refunded: { label: "Payment refunded", color: "text-gray-500" },
    cancelled: { label: "Payment cancelled", color: "text-red-500" },
  };
  const info = map[paymentStatus];
  return <span className={`text-xs font-medium ${info.color}`}>{info.label}</span>;
}

// ─── Component ──────────────────────────────────────────────────

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("upcoming");
  const [expandedBooking, setExpandedBooking] = useState<string | null>(null);

  const tabs: { key: TabKey; label: string; count: number }[] = [
    { key: "upcoming", label: "Upcoming", count: filterBookings("upcoming").length },
    { key: "past", label: "Past", count: filterBookings("past").length },
    { key: "cancelled", label: "Cancelled", count: filterBookings("cancelled").length },
  ];

  const filteredBookings = filterBookings(activeTab);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
          <p className="mt-1 text-gray-500">
            Manage your upcoming, past, and cancelled bookings.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1 mb-8 w-fit">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.label}
              <span className="ml-1.5 text-xs text-gray-400">({tab.count})</span>
            </button>
          ))}
        </div>

        {/* Booking Cards */}
        <div className="space-y-4">
          {filteredBookings.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              No bookings in this category.
            </div>
          )}

          {filteredBookings.map((booking) => {
            const isExpanded = expandedBooking === booking.id;
            const isCancelledTab = activeTab === "cancelled";

            return (
              <div
                key={booking.id}
                className={`bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden ${
                  isCancelledTab ? "opacity-60" : ""
                }`}
              >
                {/* Main Card Content */}
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    {/* Left: Date/Time/Venue */}
                    <div className="min-w-[140px]">
                      <p className="text-sm font-semibold text-[#4F46E5]">
                        {new Date(booking.eventDate).toLocaleDateString(
                          "en-US",
                          { weekday: "short", month: "short", day: "numeric" }
                        )}
                      </p>
                      <p className="text-sm text-gray-600">{booking.eventTime}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {booking.venue}
                      </p>
                    </div>

                    {/* Middle: Show & Artist */}
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">
                        {booking.showName}
                      </h3>
                      <p className="text-sm text-gray-600">
                        by {booking.artistName}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {booking.eventType} &middot; {booking.guestCount} guests
                      </p>
                    </div>

                    {/* Right: Status & Price */}
                    <div className="flex flex-col items-end gap-2">
                      {statusBadge(booking.status)}
                      <p className="text-lg font-bold text-gray-900">
                        {formatCurrency(booking.totalPrice)}
                      </p>
                      {paymentLabel(booking.paymentStatus)}
                    </div>
                  </div>

                  {/* Pending Note */}
                  {booking.status === "pending" && (
                    <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-3">
                      <p className="text-sm text-amber-800 font-medium">
                        Awaiting artist response
                      </p>
                      <p className="text-xs text-amber-600 mt-0.5">
                        48h response window &mdash; backup artists ready below
                      </p>
                    </div>
                  )}

                  {/* Cancellation Reason */}
                  {isCancelledTab && booking.cancellationReason && (
                    <div className="mt-4 bg-gray-50 border border-gray-200 rounded-lg p-3">
                      <p className="text-sm text-gray-600">
                        {booking.cancellationReason}
                      </p>
                    </div>
                  )}

                  {/* Completed: Review / Rebook */}
                  {booking.status === "completed" && (
                    <div className="mt-4 flex items-center gap-3">
                      {booking.hasReview ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Reviewed
                        </span>
                      ) : (
                        <button className="py-1.5 px-4 bg-amber-500 text-white text-sm font-medium rounded-lg hover:bg-amber-600 transition-colors">
                          Leave Review
                        </button>
                      )}
                      <Link
                        href={`/artists`}
                        className="py-1.5 px-4 bg-[#4F46E5] text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                      >
                        Rebook
                      </Link>
                    </div>
                  )}

                  {/* Actions Row */}
                  <div className="mt-4 flex items-center gap-4 flex-wrap">
                    {(booking.status === "confirmed" || booking.status === "pending") && (
                      <>
                        <button
                          onClick={() =>
                            setExpandedBooking(isExpanded ? null : booking.id)
                          }
                          className="text-sm text-[#4F46E5] hover:underline font-medium"
                        >
                          {isExpanded ? "Hide Backup Artists" : "View Backup Artists"}
                        </button>
                        <Link
                          href={`/bookings/${booking.id}`}
                          className="text-sm text-[#4F46E5] hover:underline"
                        >
                          View Details
                        </Link>
                        <Link
                          href="/chat"
                          className="text-sm text-[#4F46E5] hover:underline"
                        >
                          Contact Artist
                        </Link>
                      </>
                    )}
                    {isCancelledTab && (
                      <Link
                        href="/search"
                        className="py-1.5 px-4 border border-[#4F46E5] text-[#4F46E5] text-sm font-medium rounded-lg hover:bg-indigo-50 transition-colors"
                      >
                        Rebook Similar
                      </Link>
                    )}
                  </div>
                </div>

                {/* Expanded Backup Artists */}
                {isExpanded && (
                  <div className="border-t border-gray-200 bg-gray-50 p-6">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">
                      Backup Artists
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {booking.backupArtists.map((artist, idx) => (
                        <div
                          key={idx}
                          className="bg-white rounded-lg border border-gray-200 p-4"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <h5 className="font-medium text-gray-900 text-sm">
                              {artist.name}
                            </h5>
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                                artist.available
                                  ? "bg-green-100 text-green-800"
                                  : "bg-gray-100 text-gray-500"
                              }`}
                            >
                              {artist.available ? "Available" : "Unavailable"}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500">{artist.genre}</p>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-gray-900">
                                {formatCurrency(artist.price)}
                              </span>
                              <span className="flex items-center gap-0.5">
                                <svg
                                  className="w-3.5 h-3.5 text-yellow-400 fill-current"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                                <span className="text-xs text-gray-600">
                                  {artist.rating}
                                </span>
                              </span>
                            </div>
                            {artist.available && (
                              <button className="py-1 px-3 bg-[#4F46E5] text-white text-xs font-medium rounded-md hover:bg-indigo-700 transition-colors">
                                Quick Book
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
