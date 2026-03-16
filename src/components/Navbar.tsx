"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import NotificationBell from "./NotificationBell";

export default function Navbar() {
  const { user, isAuthenticated, isArtist, isBooker, logout, switchRole } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href={isAuthenticated ? (isArtist ? "/artist/dashboard" : "/explore") : "/"} className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#4F46E5] text-white font-bold text-sm tracking-tight">
            IO
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-tight">IOVIS</span>
        </Link>

        {/* Center nav - Booker */}
        {isBooker && (
          <div className="hidden items-center gap-1 md:flex">
            <Link href="/explore" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors">
              Explore
            </Link>
            <Link href="/search" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors">
              Search
            </Link>
            <Link href="/bookings" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors">
              My Bookings
            </Link>
            <Link href="/planner" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors">
              Planner
            </Link>
            <Link href="/chat" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors">
              Messages
            </Link>
          </div>
        )}

        {/* Center nav - Artist */}
        {isArtist && (
          <div className="hidden items-center gap-1 md:flex">
            <Link href="/artist/dashboard" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors">
              Dashboard
            </Link>
            <Link href="/artist/shows" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors">
              My Shows
            </Link>
            <Link href="/artist/bookings" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors">
              Bookings
            </Link>
            <Link href="/artist/chat" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors">
              Messages
            </Link>
            <Link href="/artist/communities" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors">
              Community
            </Link>
          </div>
        )}

        {/* Not logged in */}
        {!isAuthenticated && (
          <div className="hidden items-center gap-1 md:flex">
            <Link href="/explore" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
              Explore
            </Link>
            <Link href="/search" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
              Find Musicians
            </Link>
          </div>
        )}

        {/* Right side */}
        <div className="flex items-center gap-2">
          {isAuthenticated && (
            <>
              <NotificationBell />
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 rounded-full border border-gray-200 p-1 pl-3 hover:shadow-md transition-shadow"
                >
                  <svg className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                  </svg>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4F46E5] text-xs font-bold text-white">
                    {user?.name?.split(" ").map(w => w[0]).join("").slice(0, 2)}
                  </div>
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-12 w-56 rounded-xl border border-gray-200 bg-white py-2 shadow-lg animate-fade-in">
                    <div className="border-b border-gray-100 px-4 py-2 mb-1">
                      <p className="font-medium text-sm text-gray-900">{user?.name}</p>
                      <p className="text-xs text-gray-500">{isArtist ? "Artist" : "Booker"}</p>
                    </div>
                    {isArtist && (
                      <>
                        <Link href="/artist/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" onClick={() => setProfileOpen(false)}>Edit Profile</Link>
                        <Link href="/artist/analytics" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" onClick={() => setProfileOpen(false)}>Analytics</Link>
                        <Link href="/artist/ads" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" onClick={() => setProfileOpen(false)}>Ads & Boosts</Link>
                        <Link href="/artist/calendar" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" onClick={() => setProfileOpen(false)}>Calendar</Link>
                        <Link href="/artist/verification" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" onClick={() => setProfileOpen(false)}>Verification</Link>
                      </>
                    )}
                    {isBooker && (
                      <>
                        <Link href="/planner" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" onClick={() => setProfileOpen(false)}>Planner Dashboard</Link>
                        <Link href="/bookings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50" onClick={() => setProfileOpen(false)}>My Bookings</Link>
                      </>
                    )}
                    <div className="border-t border-gray-100 mt-1 pt-1">
                      <button onClick={() => { switchRole(); setProfileOpen(false); }} className="w-full px-4 py-2 text-left text-sm text-[#4F46E5] hover:bg-indigo-50">
                        Switch to {isArtist ? "Booker" : "Artist"} View
                      </button>
                      <button onClick={() => { logout(); setProfileOpen(false); }} className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50">
                        Log Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {!isAuthenticated && (
            <div className="hidden items-center gap-2 md:flex">
              <Link href="/login" className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors">
                Log In
              </Link>
              <Link href="/signup" className="rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white hover:bg-[#4338CA] transition-colors">
                Sign Up Free
              </Link>
            </div>
          )}

          {/* Mobile menu toggle */}
          <button className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-3 md:hidden animate-fade-in">
          <div className="flex flex-col gap-1">
            {!isAuthenticated && (
              <>
                <Link href="/explore" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100" onClick={() => setMobileOpen(false)}>Explore</Link>
                <Link href="/search" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100" onClick={() => setMobileOpen(false)}>Find Musicians</Link>
                <hr className="my-2 border-gray-200" />
                <Link href="/login" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100" onClick={() => setMobileOpen(false)}>Log In</Link>
                <Link href="/signup" className="rounded-lg bg-[#4F46E5] px-3 py-2 text-center text-sm font-medium text-white" onClick={() => setMobileOpen(false)}>Sign Up Free</Link>
              </>
            )}
            {isBooker && (
              <>
                <Link href="/explore" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100" onClick={() => setMobileOpen(false)}>Explore</Link>
                <Link href="/search" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100" onClick={() => setMobileOpen(false)}>Search</Link>
                <Link href="/bookings" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100" onClick={() => setMobileOpen(false)}>My Bookings</Link>
                <Link href="/planner" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100" onClick={() => setMobileOpen(false)}>Planner</Link>
                <Link href="/chat" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100" onClick={() => setMobileOpen(false)}>Messages</Link>
              </>
            )}
            {isArtist && (
              <>
                <Link href="/artist/dashboard" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100" onClick={() => setMobileOpen(false)}>Dashboard</Link>
                <Link href="/artist/shows" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100" onClick={() => setMobileOpen(false)}>My Shows</Link>
                <Link href="/artist/bookings" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100" onClick={() => setMobileOpen(false)}>Bookings</Link>
                <Link href="/artist/chat" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100" onClick={() => setMobileOpen(false)}>Messages</Link>
                <Link href="/artist/communities" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100" onClick={() => setMobileOpen(false)}>Community</Link>
                <Link href="/artist/calendar" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100" onClick={() => setMobileOpen(false)}>Calendar</Link>
                <Link href="/artist/analytics" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100" onClick={() => setMobileOpen(false)}>Analytics</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
