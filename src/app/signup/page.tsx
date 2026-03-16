"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import type { UserRole } from "@/lib/types";

const eventTypeOptions = ["Wedding", "Corporate Event", "Birthday Party", "Concert", "Festival", "Private Dinner", "Cocktail Hour", "Gala", "Bar/Club Night", "Memorial"];
const genreOptions = ["Jazz", "Rock", "Classical", "Pop", "R&B", "Electronic", "Country", "Latin", "Hip-Hop", "Folk", "Blues", "Reggae"];

export default function SignupPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [role, setRole] = useState<UserRole | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [selectedEvents, setSelectedEvents] = useState<string[]>([]);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [artistLocation, setArtistLocation] = useState("");
  const [artistTitle, setArtistTitle] = useState("");
  const [agreed, setAgreed] = useState(false);

  const toggleItem = (item: string, list: string[], setList: (v: string[]) => void, max?: number) => {
    if (list.includes(item)) setList(list.filter((i) => i !== item));
    else if (!max || list.length < max) setList([...list, item]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!role) return;
    login(role);
    router.push(role === "artist" ? "/onboarding/artist" : "/onboarding/booker");
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">Join IOVIS</h1>
        <p className="mt-2 text-gray-500">Completely free. No subscriptions. No hidden fees.</p>
      </div>

      {!role ? (
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <button onClick={() => setRole("artist")} className="group rounded-2xl border-2 border-gray-200 p-8 text-left transition-all hover:border-[#4F46E5] hover:shadow-lg">
            <span className="text-3xl">🎵</span>
            <h2 className="mt-4 text-xl font-bold text-gray-900">I&apos;m an Artist</h2>
            <p className="mt-2 text-sm text-gray-500">List your shows, get discovered, and start earning. You keep 80% of every booking.</p>
          </button>
          <button onClick={() => setRole("booker")} className="group rounded-2xl border-2 border-gray-200 p-8 text-left transition-all hover:border-[#4F46E5] hover:shadow-lg">
            <span className="text-3xl">📋</span>
            <h2 className="mt-4 text-xl font-bold text-gray-900">I&apos;m a Booker</h2>
            <p className="mt-2 text-sm text-gray-500">Find and book musicians for your events. Upfront pricing, no enquiry needed.</p>
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-10 space-y-6 animate-fade-in">
          <button type="button" onClick={() => setRole(null)} className="flex items-center gap-1 text-sm text-[#4F46E5] hover:underline">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
            Change role
          </button>

          <div className="rounded-xl bg-indigo-50 p-4">
            <p className="text-sm font-medium text-indigo-700">Signing up as: {role === "artist" ? "🎵 Artist" : "📋 Booker"}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-1 focus:ring-[#4F46E5]" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-1 focus:ring-[#4F46E5]" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-1 focus:ring-[#4F46E5]" />
          </div>

          {role === "booker" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700">Company Name</label>
                <input type="text" value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-1 focus:ring-[#4F46E5]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">What events do you plan?</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {eventTypeOptions.map((et) => (
                    <button key={et} type="button" onClick={() => toggleItem(et, selectedEvents, setSelectedEvents)}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${selectedEvents.includes(et) ? "bg-[#4F46E5] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                      {et}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {role === "artist" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700">Title <span className="text-gray-400">({artistTitle.length}/30)</span></label>
                <input type="text" maxLength={30} value={artistTitle} onChange={(e) => setArtistTitle(e.target.value)} placeholder="e.g. Jazz Vocalist & Pianist" className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-1 focus:ring-[#4F46E5]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Genres (up to 5)</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {genreOptions.map((g) => (
                    <button key={g} type="button" onClick={() => toggleItem(g, selectedGenres, setSelectedGenres, 5)}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${selectedGenres.includes(g) ? "bg-[#4F46E5] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                      {g}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Location</label>
                <input type="text" value={artistLocation} onChange={(e) => setArtistLocation(e.target.value)} placeholder="e.g. Los Angeles, CA" className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-1 focus:ring-[#4F46E5]" />
              </div>
            </>
          )}

          <label className="flex items-start gap-2">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 h-4 w-4 rounded border-gray-300 text-[#4F46E5] focus:ring-[#4F46E5]" />
            <span className="text-xs text-gray-500">I agree to the IOVIS Terms of Service and Privacy Policy</span>
          </label>

          <button type="submit" disabled={!agreed} className="w-full rounded-xl bg-[#4F46E5] py-3 text-sm font-semibold text-white hover:bg-[#4338CA] disabled:opacity-50 transition-colors">
            Sign Up &mdash; It&apos;s Free
          </button>

          <p className="text-center text-sm text-gray-500">
            Already have an account? <Link href="/login" className="text-[#4F46E5] hover:underline">Log in</Link>
          </p>
        </form>
      )}
    </div>
  );
}
