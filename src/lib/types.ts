// ─── User Types ──────────────────────────────────────────────
export type UserRole = "artist" | "booker";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar: string;
  joinedDate: string;
  badges: Badge[];
  isVerified: boolean;
}

export interface Artist extends User {
  role: "artist";
  coverPhoto: string;
  title: string; // 30 chars max
  bio: string;
  linkInBio: string;
  genres: string[]; // up to 5
  location: string;
  musicUnions: string[];
  averageAudience: number;
  averageResponseTime: string;
  responseTimeMinutes: number;
  soundsLike: string[]; // up to 3
  shows: Show[];
  pastBookingCount: number;
  totalEarnings: number;
  profileViews: number;
  backupAvailability: boolean;
  verificationStatus: "none" | "pending" | "verified";
  connectedCalendar: string | null;
  blockedDates: string[];
  analytics: ArtistAnalytics;
}

export interface Booker extends User {
  role: "booker";
  companyName: string;
  eventTypes: string[];
  locationPreference: string;
  budgetRange: [number, number];
  totalSpent: number;
  bookingCount: number;
  favouritedArtists: string[];
  eventBriefs: EventBrief[];
}

// ─── Shows / Products ───────────────────────────────────────
export type ShowType = "fixed" | "ticketed";
export type RepertoireType = "covers" | "originals" | "both";
export type PerformanceType = "standing" | "seated" | "both";

export interface Show {
  id: string;
  artistId: string;
  type: ShowType;
  name: string;
  description: string;
  bandSize: number;
  duration: number; // hours
  repertoire: RepertoireType;
  performanceType: PerformanceType;
  askingPrice: number;
  media: MediaItem[];
  equipment: string[];
  suitedEventTypes: string[];
  addOns: AddOn[];
  discount: string | null;
  reviews: Review[];
  reviewCount: number;
  rating: number;
  // Ticketed show fields
  ticketPrice?: number;
  seatLimit?: number;
  pricingTiers?: PricingTier[];
  eventDate?: string;
  eventTime?: string;
  venue?: string;
  ticketsSold?: number;
}

export interface AddOn {
  id: string;
  name: string;
  price: number;
  description: string;
}

export interface MediaItem {
  type: "image" | "video";
  url: string;
  thumbnail?: string;
}

export interface PricingTier {
  name: string;
  price: number;
  seats: number;
}

// ─── Bookings & Offers ──────────────────────────────────────
export type BookingStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "declined";

export type PurchasePath = "fixed" | "chat" | "offer";

export interface Booking {
  id: string;
  showId: string;
  show: Show;
  artistId: string;
  artist: Pick<Artist, "id" | "name" | "avatar" | "location" | "genres">;
  bookerId: string;
  booker: Pick<Booker, "id" | "name" | "avatar" | "companyName">;
  status: BookingStatus;
  purchasePath: PurchasePath;
  eventDate: string;
  eventTime: string;
  duration: number;
  location: string;
  eventType: string;
  guestCount: number;
  totalPrice: number;
  artistPayout: number; // 80%
  iovisCommission: number; // 20%
  addOns: AddOn[];
  notes: string;
  createdAt: string;
  paymentStatus: "held" | "released" | "refunded" | "cancelled";
  backupArtists: BackupArtist[];
  review?: Review;
}

export interface OfferObject {
  id: string;
  chatId: string;
  artistId: string;
  bookerId: string;
  price: number;
  date: string;
  time: string;
  duration: number;
  location: string;
  addOns: AddOn[];
  customTerms: string;
  status: "pending" | "accepted" | "declined" | "expired";
  createdAt: string;
  expiresAt: string;
}

export interface BackupArtist {
  artistId: string;
  artistName: string;
  artistAvatar: string;
  genre: string;
  price: number;
  rating: number;
  available: boolean;
}

// ─── Reviews ────────────────────────────────────────────────
export interface Review {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  showId: string;
  rating: number;
  comment: string;
  eventType: string;
  date: string;
  bookerBadge?: string;
}

// ─── Chat ───────────────────────────────────────────────────
export interface Chat {
  id: string;
  artistId: string;
  bookerId: string;
  artistName: string;
  artistAvatar: string;
  bookerName: string;
  bookerAvatar: string;
  showId?: string;
  showName?: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: Message[];
}

export interface Message {
  id: string;
  senderId: string;
  senderRole: UserRole;
  content: string;
  timestamp: string;
  type: "text" | "offer" | "system";
  offer?: OfferObject;
}

// ─── Notifications ──────────────────────────────────────────
export type NotificationType =
  | "booking_request"
  | "booking_confirmed"
  | "booking_declined"
  | "booking_cancelled"
  | "new_message"
  | "payment_released"
  | "new_review"
  | "gig_reminder"
  | "work_offer"
  | "backup_suggestion"
  | "artist_response_timeout";

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
  link: string;
}

// ─── Calendar ───────────────────────────────────────────────
export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  duration: number;
  type: "booking" | "blocked" | "available";
  bookingId?: string;
  color: string;
}

// ─── Communities ────────────────────────────────────────────
export type CommunityType = "genre" | "city" | "instrument";

export interface Community {
  id: string;
  name: string;
  type: CommunityType;
  description: string;
  memberCount: number;
  icon: string;
  posts: CommunityPost[];
}

export interface CommunityPost {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
  likes: number;
  replies: number;
  type: "discussion" | "collaboration" | "announcement";
  // Collaboration fields
  roleNeeded?: string;
  genre?: string;
  city?: string;
  date?: string;
  isPaid?: boolean;
  isFilled?: boolean;
}

// ─── Badges ─────────────────────────────────────────────────
export type BadgeType =
  | "early_supporter"
  | "bookings_5"
  | "bookings_10"
  | "bookings_25"
  | "bookings_50"
  | "verified"
  | "super_responsive"
  | "last_minute";

export interface Badge {
  type: BadgeType;
  label: string;
  icon: string;
  earnedAt: string;
}

// ─── Analytics ──────────────────────────────────────────────
export interface ArtistAnalytics {
  profileViews: number;
  productPageViews: number;
  inquiriesReceived: number;
  confirmedBookings: number;
  clickToInquiryRatio: number;
  inquiryToBookingRatio: number;
  topConvertingPricePoint: number;
  audienceDemographics: {
    topLocations: { name: string; percentage: number }[];
    topEventTypes: { name: string; percentage: number }[];
  };
  viewsByUserType: { artists: number; bookers: number };
  monthlyData: { month: string; views: number; bookings: number; revenue: number }[];
}

// ─── Event Planner Dashboard ────────────────────────────────
export interface EventBrief {
  id: string;
  name: string;
  eventType: string;
  genre: string;
  budget: number;
  location: string;
  notes: string;
  createdAt: string;
}

// ─── Ads & Boosts ───────────────────────────────────────────
export interface Ad {
  id: string;
  showId: string;
  showName: string;
  budget: number;
  spent: number;
  clicks: number;
  costPerClick: number;
  status: "active" | "paused" | "ended";
  startDate: string;
  endDate: string;
}

export interface Boost {
  id: string;
  showId: string;
  showName: string;
  startDate: string;
  endDate: string;
  status: "active" | "ended";
  impressions: number;
}

// ─── Search & Filters ──────────────────────────────────────
export interface SearchFilters {
  query: string;
  genre: string;
  location: string;
  minBudget: number;
  maxBudget: number;
  eventType: string;
  date: string;
  bandSize: string;
  equipmentIncluded: boolean;
  minRating: number;
}

// ─── Rewards ────────────────────────────────────────────────
export interface Reward {
  id: string;
  title: string;
  description: string;
  target: number;
  current: number;
  reward: string;
  completed: boolean;
}

// ─── Cancellation ───────────────────────────────────────────
export interface CancellationPolicy {
  rule: string;
  description: string;
}
