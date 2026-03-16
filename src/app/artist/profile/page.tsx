"use client";

import { useState } from "react";
import Link from "next/link";

const allGenres = [
  "Jazz",
  "Blues",
  "R&B",
  "Soul",
  "Rock",
  "Pop",
  "Classical",
  "Country",
  "Hip-Hop",
  "Electronic",
  "Latin",
  "Reggae",
  "Folk",
  "Funk",
  "World",
  "Gospel",
  "Metal",
  "Indie",
  "Acoustic",
  "Swing",
];

export default function ArtistProfilePage() {
  const [name, setName] = useState("Marcus Rivera");
  const [title, setTitle] = useState("Jazz & Soul Vocalist");
  const [bio, setBio] = useState(
    "Award-winning jazz vocalist with 10+ years of live performance experience. Known for smooth, soulful renditions of classic standards and modern hits. Available for weddings, corporate events, and private parties across the tri-state area."
  );
  const [linkInBio, setLinkInBio] = useState("https://marcusriveramusic.com");
  const [selectedGenres, setSelectedGenres] = useState<string[]>([
    "Jazz",
    "Soul",
    "R&B",
  ]);
  const [location, setLocation] = useState("New York, NY");
  const [soundsLike, setSoundsLike] = useState([
    "Michael Buble",
    "Gregory Porter",
    "Leon Bridges",
  ]);
  const [unions, setUnions] = useState("AFM Local 802");
  const [backupAvailable, setBackupAvailable] = useState(true);
  const [saved, setSaved] = useState(false);

  const toggleGenre = (genre: string) => {
    setSelectedGenres((prev) => {
      if (prev.includes(genre)) {
        return prev.filter((g) => g !== genre);
      }
      if (prev.length >= 5) return prev;
      return [...prev, genre];
    });
  };

  const updateSoundsLike = (index: number, value: string) => {
    setSoundsLike((prev) => prev.map((s, i) => (i === index ? value : s)));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Profile</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your public artist profile
          </p>
        </div>
        <Link
          href="/artist/dashboard"
          className="text-sm font-medium text-[#4F46E5] hover:text-[#4338CA]"
        >
          Back to Dashboard
        </Link>
      </div>

      <div className="mt-8 space-y-6">
        {/* Cover Photo */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h3 className="font-semibold text-gray-900">Cover Photo</h3>
          <p className="mt-1 text-sm text-gray-500">
            Recommended: 1500 x 500px
          </p>
          <label className="mt-3 flex cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-gray-300 py-12 transition-colors hover:border-[#4F46E5] hover:bg-[#4F46E5]/5">
            <div className="text-center">
              <svg
                className="mx-auto h-10 w-10 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                />
              </svg>
              <p className="mt-2 text-sm text-gray-500">
                Click to upload cover photo
              </p>
              <p className="text-xs text-gray-400">JPG, PNG up to 5MB</p>
            </div>
            <input type="file" className="hidden" accept="image/*" />
          </label>
        </div>

        {/* Profile Photo */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h3 className="font-semibold text-gray-900">Profile Photo</h3>
          <p className="mt-1 text-sm text-gray-500">
            Square image, at least 400 x 400px
          </p>
          <div className="mt-3 flex items-center gap-6">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-[#4F46E5]/10">
              <svg
                className="h-10 w-10 text-[#4F46E5]"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                />
              </svg>
            </div>
            <label className="cursor-pointer rounded-xl border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
              Upload Photo
              <input type="file" className="hidden" accept="image/*" />
            </label>
          </div>
        </div>

        {/* Basic Info */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h3 className="font-semibold text-gray-900">Basic Information</h3>
          <div className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Title
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={title}
                  onChange={(e) => {
                    if (e.target.value.length <= 30) setTitle(e.target.value);
                  }}
                  maxLength={30}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 pr-16 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                  {title.length}/30
                </span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Bio
              </label>
              <textarea
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Link in Bio
              </label>
              <input
                type="url"
                value={linkInBio}
                onChange={(e) => setLinkInBio(e.target.value)}
                placeholder="https://yourwebsite.com"
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
              />
            </div>
          </div>
        </div>

        {/* Genres */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h3 className="font-semibold text-gray-900">Genres</h3>
          <p className="mt-1 text-sm text-gray-500">
            Select up to 5 genres ({selectedGenres.length}/5 selected)
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {allGenres.map((genre) => {
              const isSelected = selectedGenres.includes(genre);
              return (
                <button
                  key={genre}
                  type="button"
                  onClick={() => toggleGenre(genre)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    isSelected
                      ? "bg-[#4F46E5] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  } ${
                    !isSelected && selectedGenres.length >= 5
                      ? "cursor-not-allowed opacity-50"
                      : ""
                  }`}
                >
                  {genre}
                </button>
              );
            })}
          </div>
        </div>

        {/* Location */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h3 className="font-semibold text-gray-900">Location</h3>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City, State"
            className="mt-3 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
          />
        </div>

        {/* Artists I Sound Like */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h3 className="font-semibold text-gray-900">
            Artists I Sound Like
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Help bookers find you by naming similar artists
          </p>
          <div className="mt-4 space-y-3">
            {soundsLike.map((artist, idx) => (
              <input
                key={idx}
                type="text"
                value={artist}
                onChange={(e) => updateSoundsLike(idx, e.target.value)}
                placeholder={`Similar artist ${idx + 1}`}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
              />
            ))}
          </div>
        </div>

        {/* Music Unions */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h3 className="font-semibold text-gray-900">Music Unions</h3>
          <input
            type="text"
            value={unions}
            onChange={(e) => setUnions(e.target.value)}
            placeholder="e.g. AFM Local 802"
            className="mt-3 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
          />
        </div>

        {/* Backup Availability */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900">
                Backup Availability
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Be suggested as a backup when other artists can&apos;t fulfill a
                booking
              </p>
            </div>
            <button
              type="button"
              onClick={() => setBackupAvailable(!backupAvailable)}
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                backupAvailable ? "bg-[#4F46E5]" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${
                  backupAvailable ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Response Time */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h3 className="font-semibold text-gray-900">Response Time</h3>
          <p className="mt-1 text-sm text-gray-500">
            Auto-calculated based on your average reply speed
          </p>
          <div className="mt-3 flex items-center gap-2">
            <svg
              className="h-5 w-5 text-[#10B981]"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
            <span className="text-sm font-medium text-gray-900">
              Usually responds within 4 hours
            </span>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex items-center justify-end gap-4 pt-2">
          {saved && (
            <span className="text-sm font-medium text-[#10B981]">
              Profile saved!
            </span>
          )}
          <button
            type="button"
            onClick={handleSave}
            className="rounded-xl bg-[#4F46E5] px-8 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA]"
          >
            Save Profile
          </button>
        </div>
      </div>
    </div>
  );
}
