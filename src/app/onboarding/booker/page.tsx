"use client";

import { useState } from "react";
import Link from "next/link";

const eventTypes = ["Wedding", "Corporate Event", "Birthday Party", "Concert", "Festival", "Private Dinner", "Cocktail Hour", "Gala", "Bar/Club Night", "Memorial"];
const genres = ["Jazz", "Rock", "Classical", "Pop", "R&B", "Electronic", "Country", "Latin", "Hip-Hop", "Folk", "Blues", "Reggae"];

export default function BookerOnboardingPage() {
  const [step, setStep] = useState(1);
  const [selectedEvents, setSelectedEvents] = useState<string[]>([]);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [budget, setBudget] = useState(500);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
          <span>Step {step} of 3</span>
          <span>{Math.round((step / 3) * 100)}% complete</span>
        </div>
        <div className="h-2 rounded-full bg-gray-200">
          <div className="h-2 rounded-full bg-[#4F46E5] transition-all" style={{ width: `${(step / 3) * 100}%` }} />
        </div>
      </div>

      {step === 1 && (
        <div className="animate-fade-in">
          <h1 className="text-2xl font-bold text-gray-900">What events do you plan?</h1>
          <p className="mt-2 text-gray-500">Select the types of events you typically organize. This helps us personalize your experience.</p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {eventTypes.map((et) => (
              <button key={et} onClick={() => setSelectedEvents((prev) => prev.includes(et) ? prev.filter((e) => e !== et) : [...prev, et])}
                className={`rounded-xl border-2 p-4 text-left text-sm font-medium transition-all ${selectedEvents.includes(et) ? "border-[#4F46E5] bg-indigo-50 text-[#4F46E5]" : "border-gray-200 text-gray-700 hover:border-gray-300"}`}>
                {et}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="animate-fade-in">
          <h1 className="text-2xl font-bold text-gray-900">Your preferences</h1>
          <p className="mt-2 text-gray-500">Help us show you the most relevant artists.</p>
          <div className="mt-8 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Location</label>
              <input type="text" placeholder="e.g. London, UK or Los Angeles, CA" className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-1 focus:ring-[#4F46E5]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Typical budget per booking: ${budget}</label>
              <input type="range" min={100} max={5000} step={50} value={budget} onChange={(e) => setBudget(Number(e.target.value))} className="mt-3 w-full accent-[#4F46E5]" />
              <div className="mt-1 flex justify-between text-xs text-gray-400">
                <span>$100</span><span>$5,000+</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Preferred genres</label>
              <div className="mt-2 flex flex-wrap gap-2">
                {genres.map((g) => (
                  <button key={g} onClick={() => setSelectedGenres((prev) => prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g])}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${selectedGenres.includes(g) ? "bg-[#4F46E5] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                    {g}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="animate-fade-in text-center py-12">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100">
            <svg className="h-10 w-10 text-[#4F46E5]" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
          </div>
          <h1 className="mt-6 text-2xl font-bold text-gray-900">Welcome to IOVIS!</h1>
          <p className="mt-3 text-gray-500 max-w-md mx-auto">
            Your personalized Event Planner Dashboard is ready. Manage bookings, save favourite artists, and track your event budgets — all in one place.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <Link href="/explore" className="rounded-xl bg-[#4F46E5] px-8 py-3 text-sm font-semibold text-white hover:bg-[#4338CA] transition-colors">
              Start Exploring Artists
            </Link>
            <Link href="/planner" className="text-sm text-[#4F46E5] hover:underline">
              Go to Planner Dashboard
            </Link>
          </div>
        </div>
      )}

      {step < 3 && (
        <div className="mt-8 flex justify-between">
          <button onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1}
            className="rounded-lg border border-gray-300 px-6 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-30">
            Back
          </button>
          <button onClick={() => setStep(step + 1)}
            className="rounded-lg bg-[#4F46E5] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#4338CA]">
            Next
          </button>
        </div>
      )}
    </div>
  );
}
