"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Show } from "@/lib/types";
import StarRating from "./StarRating";
import { formatCurrency } from "@/lib/utils";

export default function ShowCard({ show, artistName, artistLocation }: { show: Show; artistName: string; artistLocation: string }) {
  const [imgIdx, setImgIdx] = useState(0);
  const [imgError, setImgError] = useState(false);
  const images = show.media.filter((m) => m.type === "image");

  return (
    <Link href={`/shows/${show.id}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-200">
        {!imgError && images.length > 0 ? (
          <Image
            src={images[imgIdx].url}
            alt={show.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-400">
            <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="m9 9 10.5-3m0 6.553v3.75a2.25 2.25 0 0 1-1.632 2.163l-1.32.377a1.803 1.803 0 1 1-.99-3.467l2.31-.66a2.25 2.25 0 0 0 1.632-2.163Zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 0 1-1.632 2.163l-1.32.377a1.803 1.803 0 0 1-.99-3.467l2.31-.66A2.25 2.25 0 0 0 9 15.553Z" />
            </svg>
          </div>
        )}

        {show.discount && (
          <div className="absolute left-3 top-3 rounded-full bg-amber-400 px-2.5 py-1 text-xs font-semibold text-gray-900">
            {show.discount}
          </div>
        )}

        {images.length > 1 && (
          <>
            <button onClick={(e) => { e.preventDefault(); setImgIdx((p) => (p === 0 ? images.length - 1 : p - 1)); }}
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-1.5 opacity-0 shadow-md hover:bg-white group-hover:opacity-100 transition-opacity">
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
            </button>
            <button onClick={(e) => { e.preventDefault(); setImgIdx((p) => (p === images.length - 1 ? 0 : p + 1)); }}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-1.5 opacity-0 shadow-md hover:bg-white group-hover:opacity-100 transition-opacity">
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1">
              {images.map((_, i) => (
                <div key={i} className={`h-1.5 w-1.5 rounded-full ${i === imgIdx ? "bg-white" : "bg-white/50"}`} />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="mt-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900 truncate">{show.name}</h3>
          <div className="ml-2 flex shrink-0 items-center gap-1">
            <StarRating rating={show.rating} />
            <span className="text-sm font-medium text-gray-900">{show.rating.toFixed(1)}</span>
          </div>
        </div>
        <p className="mt-0.5 text-sm text-gray-500">{artistName} &middot; {artistLocation}</p>
        <div className="mt-1 flex flex-wrap gap-1">
          {show.suitedEventTypes.slice(0, 3).map((t) => (
            <span key={t} className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-700">{t}</span>
          ))}
        </div>
        <div className="mt-1.5 flex items-center justify-between">
          <p>
            <span className="font-semibold text-gray-900">{formatCurrency(show.askingPrice)}</span>
            <span className="text-sm text-gray-500"> / {show.duration}h set</span>
          </p>
          {show.equipment.length > 0 && (
            <span className="text-[11px] text-green-600 font-medium">Equipment included</span>
          )}
        </div>
      </div>
    </Link>
  );
}
