"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const bookerSteps = [
  {
    step: "1",
    title: "Search & Discover",
    description:
      "Browse musicians by genre, location, budget, and event type. Listen to demos and see upfront pricing — no enquiry needed.",
  },
  {
    step: "2",
    title: "Book Instantly or Chat",
    description:
      "Add to cart and pay instantly, or open a conversation to negotiate. Our smart offer system keeps everything transparent.",
  },
  {
    step: "3",
    title: "Enjoy the Music",
    description:
      "Your payment is held securely until the gig is complete. Rate your artist and build your event planner profile.",
  },
];

const artistSteps = [
  {
    step: "1",
    title: "Create Your Profile",
    description:
      "Upload media, set your genres, add your shows with upfront pricing. It takes less than 10 minutes.",
  },
  {
    step: "2",
    title: "Get Discovered",
    description:
      "Bookers find you through search, AI recommendations, and the explore page. Respond to enquiries and accept bookings.",
  },
  {
    step: "3",
    title: "Get Paid",
    description:
      "Receive 80% of every booking directly to your account. Track earnings, reviews, and analytics from your dashboard.",
  },
];

const stats = [
  { value: "10,000+", label: "Artists" },
  { value: "50,000+", label: "Events Booked" },
  { value: "500+", label: "Cities" },
  { value: "4.9", label: "Average Rating" },
];

const features = [
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Upfront Pricing",
    description: "See prices instantly. No enquiry needed — browse, compare, and book.",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
    title: "Free for Everyone",
    description: "No subscriptions, no listing fees. Artists keep 80% of every booking.",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
    title: "Event Planner Dashboard",
    description: "Manage all your events, bookings, and artist shortlists in one powerful dashboard.",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: "Backup Artist System",
    description: "Every booking comes with AI-suggested backup artists. Your event is always covered.",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "24h Response Guarantee",
    description: "Artists respond within 24 hours or we auto-suggest available alternatives.",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
      </svg>
    ),
    title: "AI-Powered Search",
    description: "Describe your event in plain English and let our AI find the perfect match.",
  },
];

const comparisonRows = [
  { feature: "Upfront pricing (no enquiry)", iovis: true, gigpig: false, encore: false },
  { feature: "Free for artists", iovis: true, gigpig: false, encore: true },
  { feature: "Free for bookers", iovis: true, gigpig: true, encore: true },
  { feature: "Instant booking", iovis: true, gigpig: false, encore: false },
  { feature: "In-app chat & offers", iovis: true, gigpig: true, encore: true },
  { feature: "Backup artist system", iovis: true, gigpig: false, encore: false },
  { feature: "Event planner dashboard", iovis: true, gigpig: false, encore: false },
  { feature: "AI-powered search", iovis: true, gigpig: false, encore: false },
  { feature: "24h response guarantee", iovis: true, gigpig: false, encore: false },
  { feature: "Artist analytics dashboard", iovis: true, gigpig: true, encore: false },
  { feature: "Ticketed shows", iovis: true, gigpig: false, encore: false },
  { feature: "Community features", iovis: true, gigpig: false, encore: false },
];

const testimonials = [
  {
    quote:
      "IOVIS completely transformed how we book entertainment. Upfront pricing means no back-and-forth, and the backup artist feature saved our corporate gala when our act fell ill.",
    name: "Sarah Chen",
    role: "Head of Events, Meridian Hotels",
  },
  {
    quote:
      "I've planned over 200 weddings and IOVIS is the only platform where I can find, compare, and book musicians in under 15 minutes. The Event Planner Dashboard is a game-changer.",
    name: "James Okafor",
    role: "Wedding Planner, Evergreen Events",
  },
  {
    quote:
      "As a jazz duo, we struggled with visibility. Since joining IOVIS our bookings have tripled and the analytics help us understand exactly what event planners are looking for.",
    name: "Elena & Mateo",
    role: "The Velvet Keys, Jazz Duo",
  },
];

export default function LandingPage() {
  const router = useRouter();
  const [genre, setGenre] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [maxBudget, setMaxBudget] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (genre) params.set("genre", genre);
    if (location) params.set("location", location);
    if (date) params.set("date", date);
    if (maxBudget) params.set("maxBudget", maxBudget);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1600&h=900&fit=crop')",
          }}
        />
        <div className="absolute inset-0 gradient-hero opacity-90" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Live Music, Everywhere.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-indigo-100 sm:text-xl">
              The marketplace for booking live musicians. Discover artists with upfront pricing,
              book instantly, and make every event unforgettable.
            </p>
          </div>

          {/* ── Airbnb-style Search Bar ─── */}
          <form
            onSubmit={handleSearch}
            className="mx-auto mt-10 w-full max-w-4xl rounded-full border border-white/20 bg-white p-2 shadow-2xl"
          >
            <div className="flex flex-col items-center gap-0 sm:flex-row">
              {/* Genre */}
              <div className="group relative flex-1 rounded-full px-5 py-3 transition-colors hover:bg-gray-50 sm:border-r sm:border-gray-200">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-800">Genre</label>
                <select
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  className="mt-0.5 w-full bg-transparent text-sm text-gray-600 placeholder-gray-400 focus:outline-none"
                >
                  <option value="">Any genre</option>
                  {["Jazz", "Rock", "Classical", "Pop", "R&B", "Electronic", "Country", "Latin", "Hip-Hop", "Folk", "Blues", "Reggae"].map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>

              {/* Location */}
              <div className="group relative flex-1 rounded-full px-5 py-3 transition-colors hover:bg-gray-50 sm:border-r sm:border-gray-200">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-800">Location</label>
                <input
                  type="text"
                  placeholder="City or region"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-0.5 w-full bg-transparent text-sm text-gray-900 placeholder-gray-400 focus:outline-none"
                />
              </div>

              {/* Date */}
              <div className="group relative flex-1 rounded-full px-5 py-3 transition-colors hover:bg-gray-50 sm:border-r sm:border-gray-200">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-800">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-0.5 w-full bg-transparent text-sm text-gray-900 placeholder-gray-400 focus:outline-none"
                />
              </div>

              {/* Budget */}
              <div className="group relative flex-1 rounded-full px-5 py-3 transition-colors hover:bg-gray-50">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-800">Budget</label>
                <select
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(e.target.value)}
                  className="mt-0.5 w-full bg-transparent text-sm text-gray-600 placeholder-gray-400 focus:outline-none"
                >
                  <option value="">Any price</option>
                  <option value="250">Up to $250</option>
                  <option value="500">Up to $500</option>
                  <option value="750">Up to $750</option>
                  <option value="1000">Up to $1,000</option>
                  <option value="2000">Up to $2,000</option>
                </select>
              </div>

              {/* Search Button */}
              <button
                type="submit"
                className="m-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#4F46E5] text-white shadow-lg transition-all hover:bg-[#4338CA] hover:shadow-xl sm:h-12 sm:w-12"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                </svg>
              </button>
            </div>
          </form>

          <p className="mx-auto mt-4 text-center text-sm text-indigo-200/70">
            Upfront pricing &middot; No enquiry needed &middot; Book instantly
          </p>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────────── */}
      <section className="border-b border-gray-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-extrabold text-indigo-600 sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm font-medium text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────────── */}
      <section className="bg-gray-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-3xl font-bold text-gray-900 sm:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-gray-500">
            Whether you&apos;re booking an artist or performing at events, IOVIS makes it simple.
          </p>

          <div className="mt-16 grid gap-12 lg:grid-cols-2">
            {/* Bookers */}
            <div>
              <h3 className="mb-8 text-center text-lg font-bold uppercase tracking-wider text-indigo-600">
                For Bookers
              </h3>
              <div className="space-y-8">
                {bookerSteps.map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{item.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Artists */}
            <div>
              <h3 className="mb-8 text-center text-lg font-bold uppercase tracking-wider text-indigo-600">
                For Artists
              </h3>
              <div className="space-y-8">
                {artistSteps.map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{item.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why IOVIS? ───────────────────────────────────────── */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-3xl font-bold text-gray-900 sm:text-4xl">
            Why IOVIS?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-gray-500">
            Built different from every other booking platform.
          </p>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  {f.icon}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Comparison Table ─────────────────────────────────── */}
      <section className="bg-gray-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-bold text-gray-900 sm:text-4xl">
            How We Compare
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-gray-500">
            See why event planners and artists choose IOVIS over the competition.
          </p>

          <div className="mt-12 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-6 py-4 font-semibold text-gray-700">Feature</th>
                  <th className="px-4 py-4 text-center font-bold text-indigo-600">IOVIS</th>
                  <th className="px-4 py-4 text-center font-semibold text-gray-500">GigPig</th>
                  <th className="px-4 py-4 text-center font-semibold text-gray-500">Encore</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}
                  >
                    <td className="px-6 py-3.5 text-gray-700">{row.feature}</td>
                    <td className="px-4 py-3.5 text-center">
                      {row.iovis ? (
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-600">
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                        </span>
                      ) : (
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-red-100 text-red-400">
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      {row.gigpig ? (
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-600">
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                        </span>
                      ) : (
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-red-100 text-red-400">
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      {row.encore ? (
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-600">
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                        </span>
                      ) : (
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-red-100 text-red-400">
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────── */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-3xl font-bold text-gray-900 sm:text-4xl">
            Trusted by Event Planners
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-gray-500">
            Hear from the people who use IOVIS to make their events extraordinary.
          </p>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
              >
                <div className="flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-gray-600">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6">
                  <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────── */}
      <section className="gradient-hero px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to find your perfect musician?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-indigo-200">
            Join thousands of event planners and artists already using IOVIS to create
            unforgettable live music experiences.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/signup"
              className="inline-flex items-center rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-indigo-600 shadow-lg transition-all hover:bg-indigo-50"
            >
              Sign Up &mdash; It&apos;s Free
            </Link>
            <Link
              href="/explore"
              className="inline-flex items-center rounded-full border-2 border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:border-white/50 hover:bg-white/10"
            >
              Explore Artists
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="border-t border-gray-100 bg-white px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xl font-bold tracking-tight text-gray-900">IOVIS</p>
            <p className="text-sm text-gray-400">&copy; 2026 IOVIS. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
