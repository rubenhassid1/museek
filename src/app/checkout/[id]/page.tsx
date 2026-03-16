"use client";

import { use, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const mockShow = {
  id: "show-1",
  name: "Jazz Cocktail Hour",
  artistName: "Marcus Rivera",
  price: 400,
  duration: "2 hours",
  image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=600&h=400&fit=crop",
  addOns: [
    { id: "ao-1", name: "Extra Set (+1 hour)", price: 150 },
    { id: "ao-2", name: "PA System & Sound Setup", price: 100 },
    { id: "ao-3", name: "Travel Surcharge (50+ miles)", price: 75 },
  ],
};

export default function CheckoutPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const [form, setForm] = useState({
    date1: "",
    date2: "",
    date3: "",
    time: "",
    venue: "",
    guestCount: "",
    notes: "",
    paymentMethod: "credit-card",
  });
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const toggleAddOn = (addOnId: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(addOnId)
        ? prev.filter((a) => a !== addOnId)
        : [...prev, addOnId]
    );
  };

  const addOnsTotal = mockShow.addOns
    .filter((a) => selectedAddOns.includes(a.id))
    .reduce((sum, a) => sum + a.price, 0);

  const total = mockShow.price + addOnsTotal;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
        <div className="mx-4 w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#10B981]/10">
            <svg
              className="h-8 w-8 text-[#10B981]"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </div>
          <h2 className="mt-4 text-2xl font-bold text-gray-900">
            Booking Request Sent!
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            {mockShow.artistName} will respond within 24 hours. If they
            don&apos;t respond in time, we&apos;ll suggest backup artists for
            you.
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Your request is valid for 48 hours.
          </p>
          <Link
            href="/bookings"
            className="mt-6 inline-block w-full rounded-xl bg-[#4F46E5] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4338CA]"
          >
            View My Bookings
          </Link>
          <Link
            href="/"
            className="mt-3 inline-block text-sm text-gray-500 hover:text-gray-700"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link
          href={`/shows/${id}`}
          className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-[#4F46E5]"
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
              d="M15.75 19.5 8.25 12l7.5-7.5"
            />
          </svg>
          Back to Show
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-gray-900">
          Complete Your Booking
        </h1>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* LEFT COLUMN - Booking Form */}
          <div className="space-y-6 lg:col-span-2">
            {/* Show Summary Card */}
            <div className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-4">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
                <Image
                  src={mockShow.image}
                  alt={mockShow.name}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">
                  {mockShow.name}
                </h2>
                <p className="text-sm text-gray-500">{mockShow.artistName}</p>
                <p className="mt-1 text-sm text-gray-500">
                  {mockShow.duration}
                </p>
                <p className="mt-1 text-lg font-bold text-[#4F46E5]">
                  ${mockShow.price}
                </p>
              </div>
            </div>

            {/* Date Selection */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Preferred Dates
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Provide up to 3 preferred dates for your event
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Preferred Date 1{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={form.date1}
                    onChange={(e) => updateField("date1", e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Preferred Date 2
                  </label>
                  <input
                    type="date"
                    value={form.date2}
                    onChange={(e) => updateField("date2", e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Preferred Date 3
                  </label>
                  <input
                    type="date"
                    value={form.date3}
                    onChange={(e) => updateField("date3", e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                  />
                </div>
              </div>
            </div>

            {/* Time & Venue */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Event Details
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Event Time <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="time"
                    required
                    value={form.time}
                    onChange={(e) => updateField("time", e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Guest Count
                  </label>
                  <input
                    type="number"
                    placeholder="Estimated number of guests"
                    value={form.guestCount}
                    onChange={(e) => updateField("guestCount", e.target.value)}
                    className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                  />
                </div>
              </div>
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700">
                  Venue / Location <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter venue name or address"
                  value={form.venue}
                  onChange={(e) => updateField("venue", e.target.value)}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                />
              </div>
            </div>

            {/* Add-ons */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-gray-900">Add-ons</h3>
              <p className="mt-1 text-sm text-gray-500">
                Enhance your booking with optional extras
              </p>
              <div className="mt-4 space-y-3">
                {mockShow.addOns.map((addOn) => (
                  <label
                    key={addOn.id}
                    className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition-colors ${
                      selectedAddOns.includes(addOn.id)
                        ? "border-[#4F46E5] bg-[#4F46E5]/5"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={selectedAddOns.includes(addOn.id)}
                        onChange={() => toggleAddOn(addOn.id)}
                        className="h-4 w-4 rounded border-gray-300 text-[#4F46E5] focus:ring-[#4F46E5]"
                      />
                      <span className="text-sm font-medium text-gray-900">
                        {addOn.name}
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-[#4F46E5]">
                      +${addOn.price}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Additional Notes
              </h3>
              <textarea
                rows={4}
                placeholder="Any special requests, song preferences, event theme details..."
                value={form.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                className="mt-3 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
              />
            </div>
          </div>

          {/* RIGHT COLUMN - Price Summary (sticky) */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* Price Breakdown */}
              <div className="rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  Price Summary
                </h3>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">
                      Base price ({mockShow.duration})
                    </span>
                    <span className="font-medium text-gray-900">
                      ${mockShow.price}
                    </span>
                  </div>
                  {mockShow.addOns
                    .filter((a) => selectedAddOns.includes(a.id))
                    .map((addOn) => (
                      <div
                        key={addOn.id}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-gray-600">{addOn.name}</span>
                        <span className="font-medium text-gray-900">
                          ${addOn.price}
                        </span>
                      </div>
                    ))}
                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex items-center justify-between">
                      <span className="text-base font-semibold text-gray-900">
                        Total
                      </span>
                      <span className="text-xl font-bold text-[#4F46E5]">
                        ${total}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Info Box */}
              <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4">
                <div className="flex gap-3">
                  <svg
                    className="h-5 w-5 shrink-0 text-blue-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                    />
                  </svg>
                  <p className="text-sm text-blue-700">
                    Your payment will be held securely on IOVIS and released to
                    the artist the day after your event.
                  </p>
                </div>
              </div>

              {/* Payment Method */}
              <div className="rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  Payment Method
                </h3>
                <div className="mt-4 space-y-3">
                  {[
                    {
                      id: "credit-card",
                      label: "Credit Card",
                      icon: "M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z",
                    },
                    {
                      id: "paypal",
                      label: "PayPal",
                      icon: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Zm-.375 2.25H12v5.25h.375a.375.375 0 0 0 .375-.375v-4.5a.375.375 0 0 0-.375-.375Z",
                    },
                    {
                      id: "apple-pay",
                      label: "Apple Pay",
                      icon: "M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3",
                    },
                    {
                      id: "google-pay",
                      label: "Google Pay",
                      icon: "M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418",
                    },
                  ].map((method) => (
                    <label
                      key={method.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition-colors ${
                        form.paymentMethod === method.id
                          ? "border-[#4F46E5] bg-[#4F46E5]/5"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={form.paymentMethod === method.id}
                        onChange={(e) =>
                          updateField("paymentMethod", e.target.value)
                        }
                        className="h-4 w-4 border-gray-300 text-[#4F46E5] focus:ring-[#4F46E5]"
                      />
                      <svg
                        className="h-5 w-5 text-gray-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d={method.icon}
                        />
                      </svg>
                      <span className="text-sm font-medium text-gray-700">
                        {method.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Confirm Button */}
              <button
                type="submit"
                className="w-full rounded-xl bg-[#4F46E5] py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA]"
              >
                Confirm & Pay ${total}
              </button>
              <p className="text-center text-xs text-gray-400">
                Request valid for 48 hours. If artist doesn&apos;t respond
                within 24h, backup artists will be suggested.
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
