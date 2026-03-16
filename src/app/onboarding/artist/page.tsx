"use client";

import { useState } from "react";
import Link from "next/link";

const equipmentOptions = ["PA System", "Stage Lighting", "Wireless Mics", "Backline", "Fog Machine", "Monitors", "Mixing Desk"];
const eventTypeOptions = ["Wedding", "Corporate Event", "Birthday Party", "Concert", "Festival", "Private Dinner", "Cocktail Hour", "Gala"];

export default function ArtistOnboardingPage() {
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
          <span>Step {step} of {totalSteps}</span>
          <span>{Math.round((step / totalSteps) * 100)}% complete</span>
        </div>
        <div className="h-2 rounded-full bg-gray-200">
          <div className="h-2 rounded-full bg-[#4F46E5] transition-all" style={{ width: `${(step / totalSteps) * 100}%` }} />
        </div>
      </div>

      {step === 1 && (
        <div className="animate-fade-in">
          <h1 className="text-2xl font-bold text-gray-900">Upload your photo &amp; cover</h1>
          <p className="mt-2 text-gray-500">First impressions matter. Add a profile photo and cover image.</p>
          <div className="mt-8 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Profile Photo</label>
              <div className="flex items-center gap-4">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-gray-300 bg-gray-50 text-gray-400">
                  <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0" /></svg>
                </div>
                <button type="button" className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">Upload Photo</button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Cover Photo</label>
              <div className="flex h-40 items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                <div className="text-center">
                  <svg className="mx-auto h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5" /></svg>
                  <p className="mt-2 text-sm text-gray-500">Click or drag to upload (1200x400 recommended)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="animate-fade-in">
          <h1 className="text-2xl font-bold text-gray-900">Tell us about you</h1>
          <p className="mt-2 text-gray-500">Help bookers understand who you are and what you offer.</p>
          <div className="mt-8 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700">Bio</label>
              <textarea rows={4} placeholder="Tell event planners about your musical style, experience, and what makes your performances special..." className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-1 focus:ring-[#4F46E5]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Location</label>
              <input type="text" placeholder="e.g. London, UK" className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-1 focus:ring-[#4F46E5]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Artists I sound like (up to 3)</label>
              <div className="mt-1 space-y-2">
                {[1, 2, 3].map((n) => (
                  <input key={n} type="text" placeholder={`Artist ${n}`} className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-1 focus:ring-[#4F46E5]" />
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Music Unions (optional)</label>
              <input type="text" placeholder="e.g. Musicians' Union, AFM" className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-1 focus:ring-[#4F46E5]" />
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="animate-fade-in">
          <h1 className="text-2xl font-bold text-gray-900">Create your first show</h1>
          <p className="mt-2 text-gray-500">Set up a show listing that bookers can browse and purchase. You can always add more later.</p>
          <div className="mt-8 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700">Show Name</label>
              <input type="text" placeholder="e.g. Jazz Quartet Evening Set" className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-1 focus:ring-[#4F46E5]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea rows={3} placeholder="Describe this show — what can the booker expect?" className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-1 focus:ring-[#4F46E5]" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Duration (hours)</label>
                <select className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none">
                  {[1, 2, 3, 4, 5, 6].map((h) => <option key={h} value={h}>{h} hour{h > 1 ? "s" : ""}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Band Size</label>
                <input type="number" min={1} max={20} defaultValue={1} className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Asking Price ($)</label>
              <input type="number" min={50} placeholder="350" className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-[#4F46E5] focus:outline-none focus:ring-1 focus:ring-[#4F46E5]" />
              <p className="mt-1 text-xs text-gray-400">Booker sees this price upfront. You receive 80% ($280 on a $350 show).</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Equipment you provide</label>
              <div className="mt-2 flex flex-wrap gap-2">
                {equipmentOptions.map((eq) => (
                  <label key={eq} className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs cursor-pointer hover:bg-gray-50">
                    <input type="checkbox" className="h-3.5 w-3.5 rounded border-gray-300 text-[#4F46E5]" />
                    {eq}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Suited for</label>
              <div className="mt-2 flex flex-wrap gap-2">
                {eventTypeOptions.map((et) => (
                  <label key={et} className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs cursor-pointer hover:bg-gray-50">
                    <input type="checkbox" className="h-3.5 w-3.5 rounded border-gray-300 text-[#4F46E5]" />
                    {et}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="animate-fade-in text-center py-12">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <svg className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
          </div>
          <h1 className="mt-6 text-2xl font-bold text-gray-900">You&apos;re all set!</h1>
          <p className="mt-3 text-gray-500">Your profile and first show are live. Bookers can now discover and book you on IOVIS.</p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <Link href="/artist/dashboard" className="rounded-xl bg-[#4F46E5] px-8 py-3 text-sm font-semibold text-white hover:bg-[#4338CA] transition-colors">
              Go to Dashboard
            </Link>
            <Link href="/artist/shows" className="text-sm text-[#4F46E5] hover:underline">
              Manage My Shows
            </Link>
          </div>
        </div>
      )}

      {step < 4 && (
        <div className="mt-8 flex justify-between">
          <button onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1}
            className="rounded-lg border border-gray-300 px-6 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-30 transition-colors">
            Back
          </button>
          <button onClick={() => setStep(step + 1)}
            className="rounded-lg bg-[#4F46E5] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#4338CA] transition-colors">
            {step === 3 ? "Finish Setup" : "Next"}
          </button>
        </div>
      )}
    </div>
  );
}
