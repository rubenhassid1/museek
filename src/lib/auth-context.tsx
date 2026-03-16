"use client";

import React, { createContext, useState, useCallback, useMemo, useEffect } from "react";
import type { User, UserRole, Artist, Booker } from "./types";

// ─── Mock Users ──────────────────────────────────────────────

const mockArtistUser: Artist = {
  id: "artist-1",
  name: "Marcus Rivera",
  email: "marcus@iovis.com",
  role: "artist",
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
  joinedDate: "2024-06-15",
  badges: [
    { type: "verified", label: "Verified", icon: "✓", earnedAt: "2024-07-01" },
    { type: "bookings_10", label: "10 Bookings", icon: "🎵", earnedAt: "2024-11-20" },
    { type: "super_responsive", label: "Super Responsive", icon: "⚡", earnedAt: "2024-09-10" },
  ],
  isVerified: true,
  coverPhoto: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&h=400&fit=crop",
  title: "Latin Jazz & Soul Vocalist",
  bio: "Versatile vocalist blending Latin jazz, soul, and R&B. From intimate cocktail hours to high-energy celebrations, I bring the perfect vibe to every event.",
  linkInBio: "https://marcusrivera.com",
  genres: ["Latin Jazz", "Soul", "R&B", "Bossa Nova", "Funk"],
  location: "Los Angeles, CA",
  musicUnions: ["AFM Local 47"],
  averageAudience: 150,
  averageResponseTime: "< 1 hour",
  responseTimeMinutes: 45,
  soundsLike: ["Michael Bublé", "Luis Miguel", "D'Angelo"],
  shows: [],
  pastBookingCount: 14,
  totalEarnings: 18200,
  profileViews: 1240,
  backupAvailability: true,
  verificationStatus: "verified",
  connectedCalendar: "google",
  blockedDates: [],
  analytics: {
    profileViews: 1240,
    productPageViews: 890,
    inquiriesReceived: 62,
    confirmedBookings: 14,
    clickToInquiryRatio: 6.9,
    inquiryToBookingRatio: 22.6,
    topConvertingPricePoint: 1200,
    audienceDemographics: {
      topLocations: [
        { name: "Los Angeles", percentage: 45 },
        { name: "San Diego", percentage: 20 },
        { name: "Orange County", percentage: 15 },
      ],
      topEventTypes: [
        { name: "Corporate", percentage: 35 },
        { name: "Wedding", percentage: 30 },
        { name: "Private Party", percentage: 20 },
      ],
    },
    viewsByUserType: { artists: 310, bookers: 930 },
    monthlyData: [
      { month: "Oct", views: 180, bookings: 2, revenue: 2400 },
      { month: "Nov", views: 220, bookings: 3, revenue: 3600 },
      { month: "Dec", views: 310, bookings: 4, revenue: 5200 },
      { month: "Jan", views: 260, bookings: 2, revenue: 2800 },
      { month: "Feb", views: 270, bookings: 3, revenue: 4200 },
    ],
  },
};

const mockBookerUser: Booker = {
  id: "booker-1",
  name: "Alex Morgan",
  email: "alex@brightevent.com",
  role: "booker",
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
  joinedDate: "2024-08-10",
  badges: [
    { type: "bookings_5", label: "5 Bookings", icon: "🎉", earnedAt: "2025-01-15" },
  ],
  isVerified: false,
  companyName: "Bright Events",
  eventTypes: ["Corporate", "Wedding", "Festival", "Private Party"],
  locationPreference: "Los Angeles, CA",
  budgetRange: [500, 5000],
  totalSpent: 8400,
  bookingCount: 6,
  favouritedArtists: ["artist-1", "artist-2", "artist-3"],
  eventBriefs: [],
};

// ─── Context ─────────────────────────────────────────────────

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isArtist: boolean;
  isBooker: boolean;
  login: (role: UserRole) => void;
  logout: () => void;
  switchRole: () => void;
}

const STORAGE_KEY = "iovis_role";

export const AuthContext = createContext<AuthContextValue>({
  user: null,
  isAuthenticated: false,
  isArtist: false,
  isBooker: false,
  login: () => {},
  logout: () => {},
  switchRole: () => {},
});

// ─── Provider ────────────────────────────────────────────────

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const loginWithRole = useCallback((role: UserRole) => {
    const nextUser = role === "artist" ? mockArtistUser : mockBookerUser;
    setUser(nextUser);
    try {
      localStorage.setItem(STORAGE_KEY, role);
    } catch {
      // SSR or localStorage unavailable — silently ignore
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const switchRole = useCallback(() => {
    setUser((prev) => {
      if (!prev) return null;
      const nextRole: UserRole = prev.role === "artist" ? "booker" : "artist";
      const nextUser = nextRole === "artist" ? mockArtistUser : mockBookerUser;
      try {
        localStorage.setItem(STORAGE_KEY, nextRole);
      } catch {
        // ignore
      }
      return nextUser;
    });
  }, []);

  // Auto-login from persisted role on mount
  useEffect(() => {
    try {
      const savedRole = localStorage.getItem(STORAGE_KEY) as UserRole | null;
      if (savedRole === "artist" || savedRole === "booker") {
        loginWithRole(savedRole);
      }
    } catch {
      // SSR or localStorage unavailable
    }
  }, [loginWithRole]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user !== null,
      isArtist: user?.role === "artist",
      isBooker: user?.role === "booker",
      login: loginWithRole,
      logout,
      switchRole,
    }),
    [user, loginWithRole, logout, switchRole],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ─── Hook ────────────────────────────────────────────────────

export function useAuth(): AuthContextValue {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
