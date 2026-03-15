"use client";

import { useState } from "react";
import { musicians } from "@/lib/data";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import MusicianCard from "@/components/MusicianCard";

const stats = [
  { label: "Musicians", value: "10,000+" },
  { label: "Events Booked", value: "50,000+" },
  { label: "Cities", value: "500+" },
  { label: "5-Star Reviews", value: "25,000+" },
];

export default function Home() {
  const [selectedGenre, setSelectedGenre] = useState("");

  const filteredMusicians = selectedGenre
    ? musicians.filter((m) => m.genre === selectedGenre)
    : musicians;

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gray-900 px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1600&h=900&fit=crop')",
          }}
        />
        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Find the perfect musician
              <span className="block text-rose-400">for your event</span>
            </h1>
            <p className="mt-4 text-lg text-gray-300 sm:text-xl">
              Discover and book incredible live musicians for weddings, corporate events,
              parties, and more. The easiest way to bring your event to life.
            </p>
          </div>
          <div className="mt-10">
            <SearchBar variant="hero" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-bold text-gray-900 sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-2xl font-bold text-gray-900 sm:text-3xl">
            How It Works
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {[
              {
                step: "1",
                title: "Search & Discover",
                description:
                  "Browse musicians by genre, location, and event type. Listen to samples and read reviews from verified event planners.",
              },
              {
                step: "2",
                title: "Book & Communicate",
                description:
                  "Send a booking request with your event details. Chat directly with musicians to customize your experience.",
              },
              {
                step: "3",
                title: "Enjoy the Music",
                description:
                  "Sit back and let the music set the mood. Pay securely through the platform after your event.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-lg font-bold text-rose-600">
                  {item.step}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Genre + Musicians Grid */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Browse Musicians
          </h2>
          <p className="mt-2 text-gray-600">
            Discover top-rated musicians for every genre and occasion
          </p>

          <div className="mt-6">
            <CategoryFilter selected={selectedGenre} onSelect={setSelectedGenre} />
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredMusicians.map((musician) => (
              <MusicianCard key={musician.id} musician={musician} />
            ))}
          </div>

          {filteredMusicians.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-lg text-gray-500">No musicians found for this genre.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-rose-500 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Are you a musician?
          </h2>
          <p className="mt-4 text-lg text-rose-100">
            Join thousands of musicians already earning on Museek. Create your
            profile, set your rates, and start getting booked for amazing events.
          </p>
          <button className="mt-8 rounded-full bg-white px-8 py-3 text-sm font-semibold text-rose-600 hover:bg-gray-50 transition-colors">
            List Your Act
          </button>
        </div>
      </section>
    </div>
  );
}
