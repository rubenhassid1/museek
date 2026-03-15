"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getMusicianById } from "@/lib/data";
import StarRating from "@/components/StarRating";
import ReviewCard from "@/components/ReviewCard";
import BookingModal from "@/components/BookingModal";

export default function MusicianPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const musician = getMusicianById(id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);

  if (!musician) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Musician not found</h1>
          <p className="mt-2 text-gray-500">The musician you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/" className="mt-4 inline-block text-rose-500 hover:text-rose-600">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Image Gallery */}
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-l-xl bg-gray-200">
          <Image
            src={musician.images[selectedImage]}
            alt={musician.name}
            fill
            className="object-cover cursor-pointer"
            sizes="(max-width: 640px) 100vw, 50vw"
            priority
          />
        </div>
        <div className="hidden grid-cols-2 gap-2 sm:grid">
          {musician.images.slice(0, 4).map((img, i) => (
            <div
              key={i}
              className={`relative aspect-[4/3] overflow-hidden bg-gray-200 cursor-pointer ${
                i === 1 ? "rounded-tr-xl" : i === 3 ? "rounded-br-xl" : ""
              }`}
              onClick={() => setSelectedImage(i)}
            >
              <Image
                src={img}
                alt={`${musician.name} photo ${i + 1}`}
                fill
                className={`object-cover transition-opacity hover:opacity-90 ${
                  selectedImage === i ? "ring-2 ring-rose-500 ring-inset" : ""
                }`}
                sizes="25vw"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                  {musician.name}
                </h1>
                {musician.isSuperMusician && (
                  <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-600">
                    Super Musician
                  </span>
                )}
              </div>
              <p className="mt-1 text-gray-600">
                {musician.genre} &middot; {musician.location}
              </p>
              <div className="mt-2 flex items-center gap-2">
                <StarRating rating={musician.rating} size="md" />
                <span className="font-medium text-gray-900">{musician.rating}</span>
                <span className="text-gray-500">({musician.reviewCount} reviews)</span>
              </div>
            </div>
          </div>

          <p className="mt-1 text-lg italic text-gray-500">&ldquo;{musician.tagline}&rdquo;</p>

          {/* About */}
          <div className="mt-8">
            <h2 className="text-xl font-semibold text-gray-900">About</h2>
            <p className="mt-3 leading-relaxed text-gray-600">{musician.bio}</p>
          </div>

          {/* Details Grid */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Genres</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                  {musician.genre}
                </span>
                {musician.subGenres.map((sub) => (
                  <span key={sub} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                    {sub}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Event Types</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {musician.eventTypes.map((type) => (
                  <span key={type} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                    {type}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Equipment Provided</h3>
              <ul className="mt-2 space-y-1">
                {musician.equipment.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                    <svg className="h-4 w-4 text-green-500" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Languages</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {musician.languages.map((lang) => (
                  <span key={lang} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="mt-10">
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-semibold text-gray-900">Reviews</h2>
              <div className="flex items-center gap-1">
                <StarRating rating={musician.rating} size="md" />
                <span className="font-medium text-gray-900">{musician.rating}</span>
                <span className="text-gray-500">({musician.reviewCount})</span>
              </div>
            </div>
            <div className="mt-4">
              {musician.reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        </div>

        {/* Booking Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-xl border border-gray-200 bg-white p-6 shadow-lg">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-gray-900">${musician.pricePerHour}</span>
              <span className="text-gray-500">/ hour</span>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
                Responds {musician.responseTime.toLowerCase()}
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                </svg>
                Available: {musician.availability.join(", ")}
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
                Based in {musician.location}
              </div>
            </div>

            <button
              onClick={() => setBookingOpen(true)}
              className="mt-6 w-full rounded-xl bg-rose-500 py-3 text-sm font-semibold text-white hover:bg-rose-600 transition-colors"
            >
              Request to Book
            </button>
            <button className="mt-2 w-full rounded-xl border border-gray-300 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
              Contact Musician
            </button>

            <p className="mt-4 text-center text-xs text-gray-500">
              You won&apos;t be charged yet. The musician will confirm availability first.
            </p>
          </div>
        </div>
      </div>

      <BookingModal
        musician={musician}
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
