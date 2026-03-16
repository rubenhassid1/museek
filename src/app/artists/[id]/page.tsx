"use client";

import { use, useState } from "react";
import Link from "next/link";
import Image from "next/image";

/* ─── Types ────────────────────────────────────────────────────── */

interface ArtistShow {
  id: string;
  name: string;
  price: number;
  duration: string;
  eventTypes: string[];
  image: string;
}

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  eventType: string;
  text: string;
}

interface SimilarArtist {
  id: string;
  initials: string;
  name: string;
  genre: string;
  location: string;
  rating: number;
  bgColor: string;
  showCount: number;
}

interface Artist {
  name: string;
  avatarInitials: string;
  avatarBg: string;
  avatarText: string;
  coverPhoto: string;
  title: string;
  bio: string;
  genres: string[];
  location: string;
  linkInBio: string;
  musicUnions: string[];
  averageAudience: string;
  averageResponseTime: string;
  soundsLike: string[];
  badges: string[];
  isVerified: boolean;
  shows: ArtistShow[];
  reviews: Review[];
  pastBookingCount: number;
  backupAvailability: boolean;
  similarArtists: SimilarArtist[];
}

/* ─── Inline Mock Data ─────────────────────────────────────────── */

const artistsData: Record<string, Artist> = {
  "1": {
    name: "Marcus Rivera",
    avatarInitials: "MR",
    avatarBg: "bg-indigo-600",
    avatarText: "text-white",
    coverPhoto: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=1600&h=500&fit=crop",
    title: "Jazz Pianist & Bandleader",
    bio: "Marcus Rivera has been captivating audiences with his unique blend of jazz, soul, and bossa nova for over 15 years. A graduate of the Royal Academy of Music, Marcus has performed at iconic venues from Ronnie Scott's to the Montreux Jazz Festival. His trio is one of the most in-demand jazz acts in the UK, known for their ability to transform any event into an elegant, swinging celebration. When not performing, Marcus teaches jazz piano at the Guildhall School of Music and mentors emerging jazz musicians through the IOVIS community.",
    genres: ["Jazz", "Bossa Nova", "Soul", "Standards", "Latin Jazz"],
    location: "London, UK",
    linkInBio: "https://marcusriverajazz.com",
    musicUnions: ["Musicians' Union (MU)", "PRS for Music"],
    averageAudience: "50-300 guests",
    averageResponseTime: "Under 1 hour",
    soundsLike: ["Bill Evans", "Brad Mehldau", "Robert Glasper"],
    badges: ["Top Rated", "Super Responder", "100+ Bookings", "IOVIS Pick"],
    isVerified: true,
    shows: [
      {
        id: "1",
        name: "The Jazz Collective Experience",
        price: 450,
        duration: "3 hours",
        eventTypes: ["Wedding", "Corporate", "Private Party"],
        image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=600&h=400&fit=crop",
      },
      {
        id: "3",
        name: "Intimate Piano Lounge Set",
        price: 250,
        duration: "2 hours",
        eventTypes: ["Restaurant", "Cocktail Hour", "Hotel"],
        image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=600&h=400&fit=crop",
      },
      {
        id: "5",
        name: "Jazz & Brunch Experience",
        price: 350,
        duration: "2.5 hours",
        eventTypes: ["Brunch", "Cafe", "Private Event"],
        image: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=600&h=400&fit=crop",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Sarah & James",
        rating: 5,
        date: "Feb 2026",
        eventType: "Wedding",
        text: "Marcus and his trio were the highlight of our wedding reception. They read the room perfectly, transitioning from elegant dinner jazz to upbeat numbers that had everyone on the dance floor.",
      },
      {
        id: "r2",
        author: "David Chen",
        rating: 5,
        date: "Jan 2026",
        eventType: "Corporate",
        text: "Booked the trio for our annual company gala. Professional from start to finish. Multiple clients complimented the music. Already rebooked for next year.",
      },
      {
        id: "r3",
        author: "The Ivy Restaurant",
        rating: 5,
        date: "Dec 2025",
        eventType: "Restaurant",
        text: "Marcus has been our resident pianist for six months and our guests absolutely adore him. He creates the perfect ambient atmosphere while still wowing diners with his virtuosity.",
      },
    ],
    pastBookingCount: 147,
    backupAvailability: true,
    similarArtists: [
      { id: "3", initials: "EF", name: "Elise Fontaine", genre: "Jazz / Lounge", location: "London", rating: 4.9, bgColor: "bg-pink-500", showCount: 2 },
      { id: "5", initials: "BT", name: "Birch & Thorn", genre: "Folk / Acoustic", location: "Edinburgh", rating: 4.6, bgColor: "bg-teal-600", showCount: 2 },
      { id: "4", initials: "CV", name: "Carlos Vega", genre: "Latin Jazz", location: "Bristol", rating: 4.7, bgColor: "bg-amber-500", showCount: 3 },
    ],
  },
  "2": {
    name: "Lena Okafor",
    avatarInitials: "LO",
    avatarBg: "bg-rose-500",
    avatarText: "text-white",
    coverPhoto: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1600&h=500&fit=crop",
    title: "Soul Vocalist & Acoustic Guitarist",
    bio: "Lena Okafor's voice has been described as 'honey poured over velvet' by the Manchester Evening News. A self-taught musician who grew up singing in gospel choirs before studying music performance at BIMM Manchester, Lena has built a reputation as one of the North's most versatile and captivating performers. Her acoustic soul style seamlessly blends the warmth of Ella Fitzgerald with the modern sensibility of Lianne La Havas. Whether performing at an intimate wedding ceremony or commanding a festival stage, Lena's ability to connect with audiences is truly extraordinary.",
    genres: ["Soul", "R&B", "Acoustic Pop", "Gospel", "Motown"],
    location: "Manchester, UK",
    linkInBio: "https://lenaokafor.co.uk",
    musicUnions: ["Musicians' Union (MU)"],
    averageAudience: "20-200 guests",
    averageResponseTime: "Under 2 hours",
    soundsLike: ["Lianne La Havas", "Adele", "Ella Fitzgerald"],
    badges: ["Top Rated", "Wedding Specialist", "50+ Bookings"],
    isVerified: true,
    shows: [
      {
        id: "2",
        name: "Acoustic Soul Sessions",
        price: 320,
        duration: "2.5 hours",
        eventTypes: ["Wedding", "Restaurant", "Private Party"],
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop",
      },
      {
        id: "4",
        name: "Wedding Ceremony Set",
        price: 200,
        duration: "45 minutes",
        eventTypes: ["Wedding", "Ceremony", "Church"],
        image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&h=400&fit=crop",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Hannah Moore",
        rating: 5,
        date: "Mar 2026",
        eventType: "Wedding",
        text: "Lena sang during our ceremony and first dance and it was pure magic. Her voice gave me chills. She also learned our first dance song specially for us.",
      },
      {
        id: "r2",
        author: "The Ivy Restaurant",
        rating: 5,
        date: "Feb 2026",
        eventType: "Restaurant",
        text: "Lena performs at our venue monthly and guests constantly ask about her. She creates the perfect ambiance without being overbearing. Professional, punctual, and incredibly talented.",
      },
      {
        id: "r3",
        author: "Mark Phillips",
        rating: 4,
        date: "Jan 2026",
        eventType: "Private Party",
        text: "Hired Lena for my wife's 40th birthday. Great song selection and wonderful interaction with guests. She even took a few requests on the spot and nailed them.",
      },
    ],
    pastBookingCount: 68,
    backupAvailability: true,
    similarArtists: [
      { id: "1", initials: "MR", name: "Marcus Rivera", genre: "Jazz", location: "London", rating: 4.9, bgColor: "bg-indigo-600", showCount: 3 },
      { id: "5", initials: "BT", name: "Birch & Thorn", genre: "Folk / Indie", location: "Edinburgh", rating: 4.6, bgColor: "bg-teal-600", showCount: 2 },
      { id: "6", initials: "SW", name: "SaxWave", genre: "House / Sax", location: "Leeds", rating: 4.8, bgColor: "bg-purple-600", showCount: 2 },
    ],
  },
  "3": {
    name: "Quartetto Moderna",
    avatarInitials: "QM",
    avatarBg: "bg-emerald-600",
    avatarText: "text-white",
    coverPhoto: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1600&h=500&fit=crop",
    title: "Electric String Quartet",
    bio: "Quartetto Moderna is redefining what a string quartet can be. Formed by four classically-trained musicians from the Royal Birmingham Conservatoire, the ensemble fuses the precision and beauty of chamber music with the energy and spectacle of a stadium show. Their signature LED bow performances have gone viral on social media, amassing millions of views. From arranging Dua Lipa for four strings to reimagining Vivaldi with electronic loops, Quartetto Moderna brings a fresh, modern perspective to every event. They have performed for brands including Mercedes-Benz, Chanel, and Apple, and at venues from the Royal Albert Hall to private Mediterranean yachts.",
    genres: ["Classical Crossover", "Contemporary", "Pop Strings", "Film Score", "Electronic"],
    location: "Birmingham, UK",
    linkInBio: "https://quartettomoderna.com",
    musicUnions: ["Musicians' Union (MU)", "ISM (Incorporated Society of Musicians)"],
    averageAudience: "100-1000 guests",
    averageResponseTime: "Under 4 hours",
    soundsLike: ["Vitamin String Quartet", "2Cellos", "Clean Bandit"],
    badges: ["Top Rated", "Premium Act", "Corporate Favourite", "IOVIS Pick"],
    isVerified: true,
    shows: [
      {
        id: "3",
        name: "Electric Strings Quartet",
        price: 680,
        duration: "2 hours",
        eventTypes: ["Corporate", "Gala", "Wedding"],
        image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&h=400&fit=crop",
      },
      {
        id: "1",
        name: "Classical Ceremony Set",
        price: 400,
        duration: "1 hour",
        eventTypes: ["Wedding", "Ceremony", "Funeral"],
        image: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=600&h=400&fit=crop",
      },
      {
        id: "5",
        name: "Cocktail Hour Strings",
        price: 450,
        duration: "1.5 hours",
        eventTypes: ["Cocktail Hour", "Dinner", "Drinks Reception"],
        image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=600&h=400&fit=crop",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "GlobeTech Events",
        rating: 5,
        date: "Mar 2026",
        eventType: "Corporate",
        text: "Absolutely stole the show at our tech conference gala. Their LED bow performance was stunning. Our CEO personally requested them for all future events.",
      },
      {
        id: "r2",
        author: "Priya & Arun",
        rating: 5,
        date: "Feb 2026",
        eventType: "Wedding",
        text: "They played a custom arrangement of our song for the ceremony walk-in and we were both in tears. Truly exceptional musicians.",
      },
      {
        id: "r3",
        author: "National Gallery Events",
        rating: 5,
        date: "Jan 2026",
        eventType: "Gala",
        text: "The perfect ensemble for our annual fundraising gala. They elevated the atmosphere from the moment they started playing. Immaculate performance.",
      },
    ],
    pastBookingCount: 93,
    backupAvailability: false,
    similarArtists: [
      { id: "1", initials: "MR", name: "Marcus Rivera", genre: "Jazz", location: "London", rating: 4.9, bgColor: "bg-indigo-600", showCount: 3 },
      { id: "5", initials: "BT", name: "Birch & Thorn", genre: "Folk / Acoustic", location: "Edinburgh", rating: 4.6, bgColor: "bg-teal-600", showCount: 2 },
      { id: "2", initials: "LO", name: "Lena Okafor", genre: "Soul / R&B", location: "Manchester", rating: 4.8, bgColor: "bg-rose-500", showCount: 2 },
    ],
  },
  "4": {
    name: "Carlos Vega",
    avatarInitials: "CV",
    avatarBg: "bg-amber-500",
    avatarText: "text-white",
    coverPhoto: "https://images.unsplash.com/photo-1501612780327-45045538702b?w=1600&h=500&fit=crop",
    title: "Latin Bandleader & Percussionist",
    bio: "Born in Bogota and raised in Bristol, Carlos Vega bridges two musical worlds with infectious energy and authentic Latin rhythms. Having performed at over 500 events across Europe, Carlos leads a versatile ensemble that can scale from a fiery duo to a full 8-piece salsa orchestra. His mission is simple: get everyone dancing. A qualified salsa instructor as well as a performer, Carlos brings a unique interactive element to his shows, often pulling guests onto the dance floor for impromptu lessons. His band has performed at Glastonbury, Boomtown Fair, and for private clients including David Beckham and Ed Sheeran.",
    genres: ["Salsa", "Cumbia", "Bachata", "Latin Jazz", "Reggaeton"],
    location: "Bristol, UK",
    linkInBio: "https://carlosvegamusic.co.uk",
    musicUnions: ["Musicians' Union (MU)"],
    averageAudience: "100-500 guests",
    averageResponseTime: "Under 3 hours",
    soundsLike: ["Buena Vista Social Club", "Celia Cruz", "Marc Anthony"],
    badges: ["Festival Favourite", "100+ Bookings", "Dance Floor Guarantee"],
    isVerified: true,
    shows: [
      {
        id: "4",
        name: "Latin Fiesta Band",
        price: 550,
        duration: "3 hours",
        eventTypes: ["Party", "Festival", "Corporate"],
        image: "https://images.unsplash.com/photo-1501612780327-45045538702b?w=600&h=400&fit=crop",
      },
      {
        id: "2",
        name: "Latin Duo Acoustic",
        price: 280,
        duration: "2 hours",
        eventTypes: ["Restaurant", "Wedding", "Cocktail Hour"],
        image: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=600&h=400&fit=crop",
      },
      {
        id: "6",
        name: "Salsa Party Night",
        price: 700,
        duration: "4 hours",
        eventTypes: ["Party", "Festival", "Club Night"],
        image: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=600&h=400&fit=crop",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Laura & Miguel",
        rating: 5,
        date: "Mar 2026",
        eventType: "Wedding",
        text: "Carlos and his band had every single guest dancing all night long. The energy was incredible! Best decision we made for our wedding.",
      },
      {
        id: "r2",
        author: "Bristol Latin Festival",
        rating: 5,
        date: "Feb 2026",
        eventType: "Festival",
        text: "The Carlos Vega Ensemble headlined our main stage and the crowd went wild. Professional sound, incredible musicianship. Already confirmed for next year.",
      },
      {
        id: "r3",
        author: "Jennifer Walsh",
        rating: 4,
        date: "Dec 2025",
        eventType: "Corporate",
        text: "Booked them for our company summer party. The salsa lesson add-on was hilarious and a great team-building exercise. Fantastic entertainment.",
      },
    ],
    pastBookingCount: 203,
    backupAvailability: true,
    similarArtists: [
      { id: "1", initials: "MR", name: "Marcus Rivera", genre: "Jazz", location: "London", rating: 4.9, bgColor: "bg-indigo-600", showCount: 3 },
      { id: "6", initials: "SW", name: "SaxWave", genre: "House / Sax", location: "Leeds", rating: 4.8, bgColor: "bg-purple-600", showCount: 2 },
      { id: "2", initials: "LO", name: "Lena Okafor", genre: "Soul / Acoustic", location: "Manchester", rating: 4.8, bgColor: "bg-rose-500", showCount: 2 },
    ],
  },
  "5": {
    name: "Birch & Thorn",
    avatarInitials: "BT",
    avatarBg: "bg-teal-600",
    avatarText: "text-white",
    coverPhoto: "https://images.unsplash.com/photo-1485579149621-3123dd979885?w=1600&h=500&fit=crop",
    title: "Indie Folk Duo",
    bio: "Birch & Thorn are Edinburgh-based folk duo Catriona Birch and Jamie Thorn. Their hauntingly beautiful harmonies and intricate fingerpicked guitar have earned them a devoted following across Scotland and beyond. Featured on BBC Radio Scotland and nominated for a Scottish Folk Music Award, the duo weave traditional Celtic melodies with contemporary indie-folk storytelling. Their original music draws comparisons to The Staves and Fleet Foxes, while their reimagined covers bring a warmth and intimacy to every performance. They believe every event has a story, and their music becomes part of that narrative.",
    genres: ["Folk", "Indie", "Celtic", "Singer-Songwriter", "Acoustic"],
    location: "Edinburgh, UK",
    linkInBio: "https://birchandthorn.scot",
    musicUnions: ["Musicians' Union (MU)", "Traditional Music Forum Scotland"],
    averageAudience: "20-150 guests",
    averageResponseTime: "Under 6 hours",
    soundsLike: ["The Staves", "Fleet Foxes", "Bon Iver"],
    badges: ["BBC Featured", "Wedding Specialist", "Original Music"],
    isVerified: false,
    shows: [
      {
        id: "5",
        name: "Indie Folk Duo",
        price: 200,
        duration: "2 hours",
        eventTypes: ["Wedding", "Private Party", "Pub"],
        image: "https://images.unsplash.com/photo-1485579149621-3123dd979885?w=600&h=400&fit=crop",
      },
      {
        id: "1",
        name: "Highland Ceremony Set",
        price: 150,
        duration: "45 minutes",
        eventTypes: ["Wedding", "Ceremony", "Church"],
        image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=600&h=400&fit=crop",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Fiona & Alistair",
        rating: 5,
        date: "Feb 2026",
        eventType: "Wedding",
        text: "Birch & Thorn played at our Highland wedding and it was perfection. Their harmonies echoing across the loch was magical. They wrote us an original song too!",
      },
      {
        id: "r2",
        author: "The Cairn Gallery",
        rating: 4,
        date: "Jan 2026",
        eventType: "Gallery",
        text: "Beautiful background music for our exhibition opening. They perfectly matched the mood of the artwork. Very professional and adaptable.",
      },
      {
        id: "r3",
        author: "Tom Richardson",
        rating: 5,
        date: "Dec 2025",
        eventType: "Private Party",
        text: "Hired them for a small 30th birthday. They had everyone singing along. Incredibly warm and down-to-earth people. Would book again in a heartbeat.",
      },
    ],
    pastBookingCount: 42,
    backupAvailability: true,
    similarArtists: [
      { id: "2", initials: "LO", name: "Lena Okafor", genre: "Soul / Acoustic", location: "Manchester", rating: 4.8, bgColor: "bg-rose-500", showCount: 2 },
      { id: "1", initials: "MR", name: "Marcus Rivera", genre: "Jazz", location: "London", rating: 4.9, bgColor: "bg-indigo-600", showCount: 3 },
      { id: "4", initials: "CV", name: "Carlos Vega", genre: "Latin", location: "Bristol", rating: 4.7, bgColor: "bg-amber-500", showCount: 3 },
    ],
  },
  "6": {
    name: "SaxWave",
    avatarInitials: "SW",
    avatarBg: "bg-purple-600",
    avatarText: "text-white",
    coverPhoto: "https://images.unsplash.com/photo-1504704911898-68304a7d2571?w=1600&h=500&fit=crop",
    title: "DJ & Live Saxophone Duo",
    bio: "SaxWave is the explosive collaboration between DJ Kai Peters and saxophonist Zara Mwangi. What started as a chance jam session at a Leeds rooftop bar has evolved into one of the UK's most sought-after party acts. Kai brings ten years of club DJ experience, seamlessly blending house, disco, funk, and pop, while Zara's saxophone adds a live, visceral energy that no speaker system can replicate. Together they've performed at Ministry of Sound, Pacha Ibiza, and for brands including Red Bull, Nike, and Google. Their mission: make every event feel like the best night of your life.",
    genres: ["House", "Disco", "Funk", "Deep House", "Pop"],
    location: "Leeds, UK",
    linkInBio: "https://saxwave.co.uk",
    musicUnions: ["Musicians' Union (MU)"],
    averageAudience: "100-2000 guests",
    averageResponseTime: "Under 1 hour",
    soundsLike: ["Lovely Laura & Ben Santiago", "Goldfish", "Klingande"],
    badges: ["Super Responder", "200+ Bookings", "Dance Floor Guarantee", "IOVIS Pick"],
    isVerified: true,
    shows: [
      {
        id: "6",
        name: "DJ & Sax Combo",
        price: 280,
        duration: "4 hours",
        eventTypes: ["Party", "Corporate", "Club"],
        image: "https://images.unsplash.com/photo-1504704911898-68304a7d2571?w=600&h=400&fit=crop",
      },
      {
        id: "2",
        name: "Sunset Sessions",
        price: 350,
        duration: "3 hours",
        eventTypes: ["Rooftop", "Beach", "Pool Party"],
        image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&h=400&fit=crop",
      },
    ],
    reviews: [
      {
        id: "r1",
        author: "Deloitte Events Team",
        rating: 5,
        date: "Mar 2026",
        eventType: "Corporate",
        text: "SaxWave absolutely smashed our annual awards party. The moment the sax kicked in, the entire room erupted. We've never had so many people stay until the end.",
      },
      {
        id: "r2",
        author: "Amy & Scott",
        rating: 5,
        date: "Feb 2026",
        eventType: "Wedding",
        text: "Best wedding evening entertainment ever. The DJ had brilliant taste and the sax player roamed around our guests creating an amazing vibe. Still being talked about!",
      },
      {
        id: "r3",
        author: "Skybar Leeds",
        rating: 4,
        date: "Jan 2026",
        eventType: "Club",
        text: "SaxWave is our resident duo every Saturday night. They consistently pack the venue and create an incredible atmosphere. Professional, reliable, crowd favourites.",
      },
    ],
    pastBookingCount: 231,
    backupAvailability: false,
    similarArtists: [
      { id: "4", initials: "CV", name: "Carlos Vega", genre: "Latin", location: "Bristol", rating: 4.7, bgColor: "bg-amber-500", showCount: 3 },
      { id: "1", initials: "MR", name: "Marcus Rivera", genre: "Jazz", location: "London", rating: 4.9, bgColor: "bg-indigo-600", showCount: 3 },
      { id: "2", initials: "LO", name: "Lena Okafor", genre: "Soul / Acoustic", location: "Manchester", rating: 4.8, bgColor: "bg-rose-500", showCount: 2 },
    ],
  },
};

/* ─── Star Component ───────────────────────────────────────────── */

function Stars({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" | "xs" }) {
  const full = Math.floor(rating);
  const cls = size === "md" ? "h-5 w-5" : size === "xs" ? "h-3 w-3" : "h-4 w-4";
  return (
    <span className="inline-flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className={`${cls} ${i < full ? "text-amber-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  );
}

/* ─── Page ─────────────────────────────────────────────────────── */

export default function ArtistProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [activeEventFilter, setActiveEventFilter] = useState<string | null>(null);

  const artist = artistsData[id];

  if (!artist) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Artist not found</h1>
          <p className="mt-2 text-gray-500">We couldn&apos;t find the artist you&apos;re looking for.</p>
          <Link href="/explore" className="mt-4 inline-block text-sm font-semibold text-indigo-600 hover:text-indigo-500">
            Back to Explore
          </Link>
        </div>
      </div>
    );
  }

  const avgRating = artist.reviews.reduce((sum, r) => sum + r.rating, 0) / artist.reviews.length;
  const uniqueEventTypes = [...new Set(artist.reviews.map((r) => r.eventType))];
  const filteredReviews = activeEventFilter
    ? artist.reviews.filter((r) => r.eventType === activeEventFilter)
    : artist.reviews;

  return (
    <div className="min-h-screen bg-white">
      {/* ── Cover Photo ────────────────────────────────────────── */}
      <div className="relative h-48 sm:h-64 lg:h-80">
        <Image src={artist.coverPhoto} alt={`${artist.name} cover`} fill unoptimized className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>

      {/* ── Profile Header ─────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="-mt-16 relative z-10 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:gap-6">
          <div className={`flex h-28 w-28 items-center justify-center rounded-2xl border-4 border-white ${artist.avatarBg} text-3xl font-bold ${artist.avatarText} shadow-lg sm:h-32 sm:w-32`}>
            {artist.avatarInitials}
          </div>
          <div className="flex-1 pb-2">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">{artist.name}</h1>
              {artist.isVerified && (
                <svg className="h-6 w-6 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              )}
            </div>
            <p className="mt-1 text-sm text-gray-600">{artist.title}</p>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                {artist.location}
              </span>
              <span className="flex items-center gap-1">
                <Stars rating={avgRating} />
                <span className="font-medium text-gray-700">{avgRating.toFixed(1)}</span>
                <span className="text-gray-400">({artist.reviews.length} reviews)</span>
              </span>
            </div>
          </div>
        </div>

        {/* Genre Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {artist.genres.map((g) => (
            <span key={g} className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">{g}</span>
          ))}
        </div>

        {/* ── Sounds Like, Badges, Stats ───────────────────────── */}
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {/* Sounds Like */}
          <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-5">
            <h3 className="text-sm font-bold text-gray-900">Artists I Sound Like</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {artist.soundsLike.map((a) => (
                <span key={a} className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-700">{a}</span>
              ))}
            </div>
          </div>

          {/* Badges */}
          <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-5">
            <h3 className="text-sm font-bold text-gray-900">Badges</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {artist.badges.map((b) => (
                <span key={b} className="inline-flex items-center gap-1 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
                  <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                  </svg>
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-5">
            <h3 className="text-sm font-bold text-gray-900">Stats</h3>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <p className="text-xl font-bold text-indigo-600">{artist.pastBookingCount}</p>
                <p className="text-xs text-gray-500">Past Bookings</p>
              </div>
              <div>
                <p className="text-xl font-bold text-indigo-600">{artist.averageResponseTime}</p>
                <p className="text-xs text-gray-500">Response Time</p>
              </div>
              <div>
                <p className="text-xl font-bold text-indigo-600">{artist.averageAudience}</p>
                <p className="text-xs text-gray-500">Avg. Audience</p>
              </div>
              <div>
                <p className="text-xl font-bold text-indigo-600">{artist.backupAvailability ? "Yes" : "No"}</p>
                <p className="text-xs text-gray-500">Backup Available</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bio & Unions ─────────────────────────────────────── */}
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-lg font-bold text-gray-900">About {artist.name}</h2>
            <p className="mt-3 leading-relaxed text-gray-600">{artist.bio}</p>
            {artist.linkInBio && (
              <a
                href={artist.linkInBio}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-500"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-1.135a4.5 4.5 0 00-1.242-7.244l-4.5-4.5a4.5 4.5 0 00-6.364 6.364L4.47 8.153" />
                </svg>
                {artist.linkInBio.replace("https://", "")}
              </a>
            )}
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900">Music Unions & Memberships</h3>
            <div className="mt-3 space-y-2">
              {artist.musicUnions.map((union) => (
                <div key={union} className="flex items-center gap-2 rounded-lg bg-gray-50 p-3">
                  <svg className="h-4 w-4 flex-shrink-0 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                  <span className="text-sm text-gray-700">{union}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Shows ────────────────────────────────────────────── */}
        <div className="mt-12 border-t border-gray-100 pt-8">
          <h2 className="text-xl font-bold text-gray-900">Shows by {artist.name}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {artist.shows.map((show) => (
              <Link
                key={show.id}
                href={`/shows/${show.id}`}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-lg"
              >
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image src={show.image} alt={show.name} fill unoptimized className="object-cover transition-transform duration-300 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-gray-900">{show.name}</h3>
                  <div className="mt-2 flex items-center gap-3 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {show.duration}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {show.eventTypes.map((type) => (
                      <span key={type} className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-600">{type}</span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-gray-50 pt-3">
                    <span className="text-xl font-bold text-indigo-600">&pound;{show.price}</span>
                    <span className="text-xs font-semibold text-indigo-600 opacity-0 transition-opacity group-hover:opacity-100">
                      View Show &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Make an Offer */}
          <div className="mt-8 flex justify-center">
            <button className="inline-flex items-center gap-2 rounded-xl border-2 border-indigo-600 bg-white px-8 py-3 text-sm font-semibold text-indigo-600 transition-all hover:bg-indigo-50">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
              </svg>
              Make an Offer to {artist.name}
            </button>
          </div>
        </div>

        {/* ── Reviews ──────────────────────────────────────────── */}
        <div className="mt-12 border-t border-gray-100 pt-8">
          <h2 className="text-xl font-bold text-gray-900">
            Reviews
            <span className="ml-2 text-base font-normal text-gray-400">({artist.reviews.length})</span>
          </h2>

          {/* Event Type Filter */}
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={() => setActiveEventFilter(null)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                !activeEventFilter ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              All
            </button>
            {uniqueEventTypes.map((type) => (
              <button
                key={type}
                onClick={() => setActiveEventFilter(type)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  activeEventFilter === type ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="mt-4 space-y-4">
            {filteredReviews.map((review) => (
              <div key={review.id} className="rounded-xl border border-gray-100 bg-gray-50/50 p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Stars rating={review.rating} />
                    <span className="text-sm font-semibold text-gray-900">{review.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">{review.eventType}</span>
                    <span className="text-xs text-gray-400">{review.date}</span>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{review.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Similar Artists ──────────────────────────────────── */}
        <div className="mt-12 border-t border-gray-100 pb-20 pt-8">
          <h2 className="text-xl font-bold text-gray-900">Similar Artists</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {artist.similarArtists.map((sim) => (
              <Link
                key={sim.id}
                href={`/artists/${sim.id}`}
                className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:shadow-lg"
              >
                <div className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full ${sim.bgColor} text-lg font-bold text-white`}>
                  {sim.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-bold text-gray-900">{sim.name}</h3>
                  <p className="text-xs text-gray-500">{sim.genre} &middot; {sim.location}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <Stars rating={sim.rating} size="xs" />
                    <span className="text-xs font-medium text-gray-600">{sim.rating}</span>
                    <span className="text-xs text-gray-400">&middot; {sim.showCount} shows</span>
                  </div>
                </div>
                <svg className="h-5 w-5 text-gray-300 transition-colors group-hover:text-indigo-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
