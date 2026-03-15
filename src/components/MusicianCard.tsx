"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Musician } from "@/lib/types";
import StarRating from "./StarRating";

export default function MusicianCard({ musician }: { musician: Musician }) {
  const [currentImage, setCurrentImage] = useState(0);
  const [imgError, setImgError] = useState(false);

  return (
    <Link href={`/musicians/${musician.id}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-200">
        {!imgError ? (
          <Image
            src={musician.images[currentImage]}
            alt={musician.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gray-200 text-gray-400">
            <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="m9 9 10.5-3m0 6.553v3.75a2.25 2.25 0 0 1-1.632 2.163l-1.32.377a1.803 1.803 0 1 1-.99-3.467l2.31-.66a2.25 2.25 0 0 0 1.632-2.163Zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 0 1-1.632 2.163l-1.32.377a1.803 1.803 0 0 1-.99-3.467l2.31-.66A2.25 2.25 0 0 0 9 15.553Z" />
            </svg>
          </div>
        )}

        {musician.isSuperMusician && (
          <div className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-gray-900 shadow-sm">
            Super Musician
          </div>
        )}

        {musician.images.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.preventDefault();
                setCurrentImage((prev) => (prev === 0 ? musician.images.length - 1 : prev - 1));
              }}
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-1.5 opacity-0 shadow-md transition-opacity hover:bg-white group-hover:opacity-100"
              aria-label="Previous image"
            >
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                setCurrentImage((prev) => (prev === musician.images.length - 1 ? 0 : prev + 1));
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-1.5 opacity-0 shadow-md transition-opacity hover:bg-white group-hover:opacity-100"
              aria-label="Next image"
            >
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1">
              {musician.images.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 w-1.5 rounded-full transition-colors ${
                    i === currentImage ? "bg-white" : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="mt-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900 truncate">{musician.name}</h3>
          <div className="ml-2 flex shrink-0 items-center gap-1">
            <StarRating rating={musician.rating} />
            <span className="text-sm font-medium text-gray-900">{musician.rating}</span>
            <span className="text-sm text-gray-500">({musician.reviewCount})</span>
          </div>
        </div>
        <p className="mt-0.5 text-sm text-gray-500">{musician.genre} &middot; {musician.location}</p>
        <p className="mt-0.5 text-sm text-gray-500">{musician.tagline}</p>
        <p className="mt-1.5">
          <span className="font-semibold text-gray-900">${musician.pricePerHour}</span>
          <span className="text-sm text-gray-500"> / hour</span>
        </p>
      </div>
    </Link>
  );
}
