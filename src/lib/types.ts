export interface Musician {
  id: string;
  name: string;
  slug: string;
  genre: Genre;
  subGenres: string[];
  tagline: string;
  bio: string;
  location: string;
  pricePerHour: number;
  rating: number;
  reviewCount: number;
  images: string[];
  profileImage: string;
  isSuperMusician: boolean;
  responseTime: string;
  languages: string[];
  equipment: string[];
  eventTypes: string[];
  reviews: Review[];
  availability: string[];
}

export interface Review {
  id: string;
  author: string;
  authorImage: string;
  date: string;
  rating: number;
  comment: string;
  eventType: string;
}

export type Genre =
  | "Jazz"
  | "Rock"
  | "Classical"
  | "Pop"
  | "R&B"
  | "Electronic"
  | "Country"
  | "Latin"
  | "Hip-Hop"
  | "Folk"
  | "Blues"
  | "Reggae";

export interface SearchFilters {
  query: string;
  genre: Genre | "";
  location: string;
  minPrice: number;
  maxPrice: number;
  minRating: number;
  eventType: string;
  date: string;
}

export interface BookingRequest {
  musicianId: string;
  eventDate: string;
  eventTime: string;
  duration: number;
  eventType: string;
  venue: string;
  guestCount: number;
  message: string;
}
