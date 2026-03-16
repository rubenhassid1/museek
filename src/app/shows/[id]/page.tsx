"use client";

import { use, useState } from "react";
import Link from "next/link";
import Image from "next/image";

/* ─── Types ────────────────────────────────────────────────────── */

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  eventType: string;
  text: string;
}

interface AddOn {
  name: string;
  price: number;
  description: string;
}

interface Show {
  name: string;
  artistId: string;
  artistName: string;
  artistAvatar: string;
  artistAvatarBg: string;
  artistLocation: string;
  artistVerified: boolean;
  artistResponseTime: string;
  description: string;
  bandSize: string;
  duration: string;
  repertoire: string;
  performanceType: string;
  askingPrice: number;
  images: string[];
  equipment: string[];
  suitedEventTypes: string[];
  addOns: AddOn[];
  reviews: Review[];
  rating: number;
  reviewCount: number;
  genres: string[];
}

/* ─── Inline Mock Data ─────────────────────────────────────────── */

const showsData: Record<string, Show> = {
  "1": {
    name: "The Jazz Collective Experience",
    artistId: "1",
    artistName: "Marcus Rivera Trio",
    artistAvatar: "MR",
    artistAvatarBg: "bg-indigo-600",
    artistLocation: "London, UK",
    artistVerified: true,
    artistResponseTime: "Under 1 hour",
    description:
      "An unforgettable evening of smooth jazz, swinging standards, and soulful improvisation. The Marcus Rivera Trio brings over 15 years of performance experience to every event, seamlessly blending classic jazz repertoire with modern arrangements. Perfect for creating an elegant atmosphere at weddings, corporate gatherings, and private celebrations. The trio adapts in real-time to the energy of the room, ensuring your guests are always entertained. We offer a tailored setlist consultation before every booking to match your vision perfectly.",
    bandSize: "3 musicians",
    duration: "3 hours (2 x 75-min sets + break)",
    repertoire: "200+ songs spanning jazz standards, bossa nova, soul, and modern pop jazz arrangements",
    performanceType: "Live acoustic performance with optional PA",
    askingPrice: 450,
    images: [
      "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop",
    ],
    equipment: ["PA System", "Microphones", "Stage Lighting", "Music Stands", "All Instruments"],
    suitedEventTypes: ["Wedding", "Corporate", "Private Party", "Restaurant", "Cocktail Hour", "Gala"],
    addOns: [
      { name: "Extra Hour", price: 120, description: "Add an additional hour of live performance." },
      { name: "Ceremony Set", price: 80, description: "30-minute acoustic set for wedding ceremonies." },
      { name: "Custom Song Learning", price: 50, description: "Learn and perform a special request song." },
    ],
    reviews: [
      {
        id: "r1",
        author: "Sarah & James",
        rating: 5,
        date: "Feb 2026",
        eventType: "Wedding",
        text: "Marcus and his trio were the highlight of our wedding reception. They read the room perfectly, transitioning from elegant dinner jazz to upbeat numbers that had everyone on the dance floor. Absolutely worth every penny!",
      },
      {
        id: "r2",
        author: "David Chen",
        rating: 5,
        date: "Jan 2026",
        eventType: "Corporate",
        text: "Booked the trio for our annual company gala. Professional from start to finish, the pre-event consultation ensured they matched our brand perfectly. Multiple clients complimented the music. Already rebooked for next year.",
      },
      {
        id: "r3",
        author: "Elena Vasquez",
        rating: 4,
        date: "Dec 2025",
        eventType: "Private Party",
        text: "Wonderful evening of music at our anniversary celebration. The bossa nova selections were gorgeous. Only minor note was they arrived a bit close to start time, but the performance itself was flawless.",
      },
    ],
    rating: 4.9,
    reviewCount: 47,
    genres: ["Jazz", "Bossa Nova", "Soul", "Standards"],
  },
  "2": {
    name: "Acoustic Soul Sessions",
    artistId: "2",
    artistName: "Lena Okafor",
    artistAvatar: "LO",
    artistAvatarBg: "bg-rose-500",
    artistLocation: "Manchester, UK",
    artistVerified: true,
    artistResponseTime: "Under 2 hours",
    description:
      "A captivating solo performance blending soul, R&B, and acoustic pop. Lena's rich, warm vocal style and masterful guitar work create an intimate atmosphere perfect for weddings, restaurant settings, and private events. With a repertoire spanning Ella Fitzgerald to Adele, she tailors every performance to your event's unique personality. Known for her ability to make large venues feel intimate and small gatherings feel magical.",
    bandSize: "Solo artist",
    duration: "2.5 hours (2 x 60-min sets + break)",
    repertoire: "150+ songs covering soul, R&B, jazz, acoustic pop, and Motown classics",
    performanceType: "Solo vocal and acoustic guitar",
    askingPrice: 320,
    images: [
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&h=400&fit=crop",
    ],
    equipment: ["Guitar Amp", "Vocal Microphone", "Small PA", "Guitar & Accessories"],
    suitedEventTypes: ["Wedding", "Restaurant", "Festival", "Private Party", "Ceremony", "Cocktail Hour"],
    addOns: [
      { name: "Ceremony Performance", price: 100, description: "Dedicated 30-min ceremony set with custom song." },
      { name: "Extra Set", price: 130, description: "Additional 60-minute set." },
      { name: "Duo Upgrade", price: 180, description: "Add a second musician (keys or percussion)." },
    ],
    reviews: [
      {
        id: "r1",
        author: "Hannah Moore",
        rating: 5,
        date: "Mar 2026",
        eventType: "Wedding",
        text: "Lena sang during our ceremony and first dance and it was pure magic. Her voice gave me chills. She also learned our first dance song specially for us. So grateful we found her on IOVIS.",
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
        text: "Hired Lena for my wife's 40th birthday. Great song selection and wonderful interaction with guests. She even took a few requests on the spot and nailed them. Would highly recommend.",
      },
    ],
    rating: 4.8,
    reviewCount: 34,
    genres: ["Soul", "R&B", "Acoustic Pop", "Motown"],
  },
  "3": {
    name: "Electric Strings Quartet",
    artistId: "3",
    artistName: "Quartetto Moderna",
    artistAvatar: "QM",
    artistAvatarBg: "bg-emerald-600",
    artistLocation: "Birmingham, UK",
    artistVerified: true,
    artistResponseTime: "Under 4 hours",
    description:
      "Where classical mastery meets contemporary cool. The Electric Strings Quartet reimagines modern chart hits through the lens of four exceptional classically-trained musicians. From Coldplay to Vivaldi, Dua Lipa to Debussy, this ensemble delivers a stunning visual and sonic experience that leaves audiences spellbound. With LED-lit bows and curated stage presence, they're as much a visual spectacle as they are a musical one.",
    bandSize: "4 musicians",
    duration: "2 hours (2 x 50-min sets + break)",
    repertoire: "120+ arrangements including classical, pop, rock, film scores, and electronic crossover",
    performanceType: "Electric & acoustic string quartet with visual performance",
    askingPrice: 680,
    images: [
      "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1508854710579-5cecc3a9ff17?w=600&h=400&fit=crop",
    ],
    equipment: ["All Instruments", "Music Stands", "LED Bow Lights"],
    suitedEventTypes: ["Corporate", "Gala", "Wedding", "Awards Night", "Fashion Show", "Luxury Event"],
    addOns: [
      { name: "LED Light Package", price: 150, description: "Full LED bow lights + ambient floor lighting." },
      { name: "Ceremony Set", price: 120, description: "40-minute pre-ceremony and ceremony performance." },
      { name: "Custom Arrangement", price: 200, description: "Commission a bespoke arrangement of any song." },
    ],
    reviews: [
      {
        id: "r1",
        author: "GlobeTech Events",
        rating: 5,
        date: "Mar 2026",
        eventType: "Corporate",
        text: "Quartetto Moderna performed at our tech conference gala dinner and absolutely stole the show. Their LED bow performance was stunning. Our CEO personally requested them for all future company events.",
      },
      {
        id: "r2",
        author: "Priya & Arun",
        rating: 5,
        date: "Feb 2026",
        eventType: "Wedding",
        text: "They played a custom arrangement of our song for the ceremony walk-in and we were both in tears. The evening set had guests filming and sharing all over social media. Truly exceptional.",
      },
      {
        id: "r3",
        author: "National Gallery Events",
        rating: 5,
        date: "Jan 2026",
        eventType: "Gala",
        text: "The perfect ensemble for our annual fundraising gala. They elevated the atmosphere from the moment they started playing. Professional, responsive during planning, and their performance was immaculate.",
      },
    ],
    rating: 5.0,
    reviewCount: 29,
    genres: ["Classical Crossover", "Contemporary", "Film Score", "Pop Strings"],
  },
  "4": {
    name: "Latin Fiesta Band",
    artistId: "4",
    artistName: "Carlos Vega Ensemble",
    artistAvatar: "CV",
    artistAvatarBg: "bg-amber-500",
    artistLocation: "Bristol, UK",
    artistVerified: true,
    artistResponseTime: "Under 3 hours",
    description:
      "Turn any event into a vibrant fiesta! The Carlos Vega Ensemble brings the infectious energy of Latin American music to the UK event scene. Featuring authentic salsa, cumbia, bachata, and Latin jazz, this 5-piece band guarantees a packed dance floor. Carlos and his musicians have performed at over 500 events across Europe, bringing decades of combined experience and an irresistible groove to every show.",
    bandSize: "5 musicians",
    duration: "3 hours (2 x 80-min sets + break)",
    repertoire: "180+ songs covering salsa, cumbia, bachata, reggaeton, Latin jazz, and Latin pop",
    performanceType: "Full band performance with dancers available as add-on",
    askingPrice: 550,
    images: [
      "https://images.unsplash.com/photo-1501612780327-45045538702b?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?w=600&h=400&fit=crop",
    ],
    equipment: ["Full PA System", "Stage Lighting", "All Instruments", "Wireless Mics", "DJ Backup System"],
    suitedEventTypes: ["Party", "Festival", "Corporate", "Wedding", "Birthday", "Cultural Event"],
    addOns: [
      { name: "Salsa Dancers (pair)", price: 250, description: "Professional salsa dancers to complement the band." },
      { name: "DJ After-Party Set", price: 150, description: "2 hours of Latin DJ set after the live performance." },
      { name: "Dance Lesson", price: 100, description: "30-minute group salsa lesson for your guests." },
    ],
    reviews: [
      {
        id: "r1",
        author: "Laura & Miguel",
        rating: 5,
        date: "Mar 2026",
        eventType: "Wedding",
        text: "Carlos and his band had every single guest dancing all night long. The energy was incredible! They even surprised us with a special bachata version of our first dance song. Best decision we made for our wedding.",
      },
      {
        id: "r2",
        author: "Bristol Latin Festival",
        rating: 5,
        date: "Feb 2026",
        eventType: "Festival",
        text: "The Carlos Vega Ensemble headlined our main stage and the crowd went absolutely wild. Professional sound, incredible musicianship, and Carlos really knows how to work a crowd. Already confirmed for next year.",
      },
      {
        id: "r3",
        author: "Jennifer Walsh",
        rating: 4,
        date: "Dec 2025",
        eventType: "Corporate",
        text: "Booked them for our company summer party and they were fantastic. The salsa lesson add-on was hilarious and a great team-building exercise. Only wish we had booked them for longer!",
      },
    ],
    rating: 4.7,
    reviewCount: 52,
    genres: ["Salsa", "Cumbia", "Bachata", "Latin Jazz"],
  },
  "5": {
    name: "Indie Folk Duo",
    artistId: "5",
    artistName: "Birch & Thorn",
    artistAvatar: "BT",
    artistAvatarBg: "bg-teal-600",
    artistLocation: "Edinburgh, UK",
    artistVerified: false,
    artistResponseTime: "Under 6 hours",
    description:
      "Birch & Thorn create hauntingly beautiful folk music that feels like a warm conversation by the fire. Featuring intricate fingerpicked guitar, soaring harmonies, and the gentle drone of a Celtic bouzouki, this Edinburgh-based duo is perfect for intimate celebrations and atmospheric events. Their original music has been featured on BBC Radio Scotland, and their covers breathe new life into folk, indie, and classic singer-songwriter material.",
    bandSize: "2 musicians",
    duration: "2 hours (2 x 50-min sets + break)",
    repertoire: "100+ songs including folk, indie, singer-songwriter, Celtic, and original compositions",
    performanceType: "Acoustic duo with vocal harmonies",
    askingPrice: 200,
    images: [
      "https://images.unsplash.com/photo-1485579149621-3123dd979885?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=600&h=400&fit=crop",
    ],
    equipment: ["Acoustic Instruments", "Small Vocal PA", "Mic Stands"],
    suitedEventTypes: ["Wedding", "Private Party", "Ceremony", "Pub", "Gallery", "Intimate Event"],
    addOns: [
      { name: "Extra Hour", price: 80, description: "Additional hour of acoustic performance." },
      { name: "Original Song Commission", price: 150, description: "A bespoke song written for your event." },
      { name: "Bouzouki Feature Set", price: 40, description: "Dedicated Celtic instrumental set." },
    ],
    reviews: [
      {
        id: "r1",
        author: "Fiona & Alistair",
        rating: 5,
        date: "Feb 2026",
        eventType: "Wedding",
        text: "Birch & Thorn played at our Highland wedding ceremony and it was absolutely perfect. Their harmonies echoing across the loch was a moment none of our guests will forget. They also wrote us an original song as a surprise!",
      },
      {
        id: "r2",
        author: "The Cairn Gallery",
        rating: 4,
        date: "Jan 2026",
        eventType: "Gallery",
        text: "Beautiful background music for our exhibition opening. They perfectly matched the mood of the artwork. Very unobtrusive when needed yet captivating when given the spotlight.",
      },
      {
        id: "r3",
        author: "Tom Richardson",
        rating: 5,
        date: "Dec 2025",
        eventType: "Private Party",
        text: "Hired them for a small 30th birthday gathering. They played all the favourites and had everyone singing along. Incredibly warm and down-to-earth people too. Would book again in a heartbeat.",
      },
    ],
    rating: 4.6,
    reviewCount: 21,
    genres: ["Folk", "Indie", "Celtic", "Singer-Songwriter"],
  },
  "6": {
    name: "DJ & Sax Combo",
    artistId: "6",
    artistName: "SaxWave",
    artistAvatar: "SW",
    artistAvatarBg: "bg-purple-600",
    artistLocation: "Leeds, UK",
    artistVerified: true,
    artistResponseTime: "Under 1 hour",
    description:
      "The ultimate party combination: a skilled DJ spinning the finest house, disco, and pop tracks while a live saxophonist adds soaring melodies and infectious energy over the top. SaxWave has taken the UK event scene by storm, bringing the Ibiza vibe to venues from London rooftops to Scottish castles. With intelligent lighting, seamless mixing, and a saxophonist who knows exactly when to peak the energy, this is guaranteed to be the most talked-about moment of your event.",
    bandSize: "2 performers",
    duration: "4 hours (continuous with DJ set)",
    repertoire: "500+ DJ tracks with live sax overlay, covering house, disco, pop, funk, and deep house",
    performanceType: "DJ set with live saxophone",
    askingPrice: 280,
    images: [
      "https://images.unsplash.com/photo-1504704911898-68304a7d2571?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&h=400&fit=crop",
    ],
    equipment: ["Full DJ Setup", "Pioneer CDJs", "Saxophone & Wireless System", "Intelligent Lighting Rig", "Subwoofer & PA"],
    suitedEventTypes: ["Party", "Corporate", "Club", "Wedding Evening", "Festival", "Rooftop Event"],
    addOns: [
      { name: "Bongo Player", price: 120, description: "Add live bongo percussion for extra energy." },
      { name: "Extra Hour", price: 80, description: "Extend the party with an additional hour." },
      { name: "LED Sax", price: 60, description: "Illuminated saxophone for visual wow factor." },
    ],
    reviews: [
      {
        id: "r1",
        author: "Deloitte Events Team",
        rating: 5,
        date: "Mar 2026",
        eventType: "Corporate",
        text: "SaxWave absolutely smashed our annual awards party. The moment the sax kicked in over the DJ set, the entire room erupted. We've never had so many people stay until the end of a company party. Unreal.",
      },
      {
        id: "r2",
        author: "Amy & Scott",
        rating: 5,
        date: "Feb 2026",
        eventType: "Wedding",
        text: "Best wedding evening entertainment ever. The DJ had brilliant taste and the sax player roamed around our guests which created such an amazing vibe. Everyone is still talking about it weeks later!",
      },
      {
        id: "r3",
        author: "Skybar Leeds",
        rating: 4,
        date: "Jan 2026",
        eventType: "Club",
        text: "SaxWave is our resident duo every Saturday night. They consistently pack the venue and create an incredible atmosphere. Professional, reliable, and the crowd absolutely loves them.",
      },
    ],
    rating: 4.8,
    reviewCount: 63,
    genres: ["House", "Disco", "Funk", "Deep House"],
  },
};

/* ─── Star Component ───────────────────────────────────────────── */

function Stars({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  const full = Math.floor(rating);
  const cls = size === "md" ? "h-5 w-5" : "h-4 w-4";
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

export default function ShowDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [activeEventFilter, setActiveEventFilter] = useState<string | null>(null);

  const show = showsData[id];

  if (!show) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Show not found</h1>
          <p className="mt-2 text-gray-500">We couldn&apos;t find the show you&apos;re looking for.</p>
          <Link href="/explore" className="mt-4 inline-block text-sm font-semibold text-indigo-600 hover:text-indigo-500">
            Back to Explore
          </Link>
        </div>
      </div>
    );
  }

  const filteredReviews = activeEventFilter
    ? show.reviews.filter((r) => r.eventType === activeEventFilter)
    : show.reviews;

  const uniqueEventTypes = [...new Set(show.reviews.map((r) => r.eventType))];

  return (
    <div className="min-h-screen bg-white">
      {/* ── Breadcrumb ─────────────────────────────────────────── */}
      <div className="border-b border-gray-100 bg-gray-50/50">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link href="/explore" className="hover:text-indigo-600">Explore</Link>
            <span>/</span>
            <span className="text-gray-900">{show.name}</span>
          </nav>
        </div>
      </div>

      {/* ── Image Gallery ──────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-2 overflow-hidden rounded-2xl sm:grid-cols-4 sm:grid-rows-2">
          <div className="relative col-span-1 row-span-2 aspect-[4/3] sm:col-span-2 sm:aspect-auto">
            <Image src={show.images[0]} alt={show.name} fill unoptimized className="object-cover" />
          </div>
          {show.images.slice(1).map((img, i) => (
            <div key={i} className="relative hidden aspect-[4/3] sm:block">
              <Image src={img} alt={`${show.name} photo ${i + 2}`} fill unoptimized className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* ── Two-Column Layout ──────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* ── LEFT COLUMN (2/3) ──────────────────────────────── */}
          <div className="lg:col-span-2">
            {/* Title & Artist */}
            <div className="border-b border-gray-100 pb-6">
              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">{show.name}</h1>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <Link href={`/artists/${show.artistId}`} className="flex items-center gap-2 transition-colors hover:text-indigo-600">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-full ${show.artistAvatarBg} text-xs font-bold text-white`}>
                    {show.artistAvatar}
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{show.artistName}</span>
                  {show.artistVerified && (
                    <svg className="h-4 w-4 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  )}
                </Link>
                <span className="text-sm text-gray-400">|</span>
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <Stars rating={show.rating} />
                  <span className="font-semibold">{show.rating}</span>
                  <span className="text-gray-400">({show.reviewCount} reviews)</span>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {show.genres.map((g) => (
                  <span key={g} className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">{g}</span>
                ))}
                {show.suitedEventTypes.slice(0, 4).map((e) => (
                  <span key={e} className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">{e}</span>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="border-b border-gray-100 py-6">
              <h2 className="text-lg font-bold text-gray-900">About This Show</h2>
              <p className="mt-3 leading-relaxed text-gray-600">{show.description}</p>
            </div>

            {/* Details Grid */}
            <div className="border-b border-gray-100 py-6">
              <h2 className="text-lg font-bold text-gray-900">Show Details</h2>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Band Size</p>
                  <p className="mt-1 text-sm font-semibold text-gray-900">{show.bandSize}</p>
                </div>
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Duration</p>
                  <p className="mt-1 text-sm font-semibold text-gray-900">{show.duration}</p>
                </div>
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Performance Type</p>
                  <p className="mt-1 text-sm font-semibold text-gray-900">{show.performanceType}</p>
                </div>
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Repertoire</p>
                  <p className="mt-1 text-sm font-semibold text-gray-900">{show.repertoire}</p>
                </div>
              </div>
            </div>

            {/* Equipment */}
            <div className="border-b border-gray-100 py-6">
              <h2 className="text-lg font-bold text-gray-900">Equipment Included</h2>
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {show.equipment.map((item) => (
                  <div key={item} className="flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2">
                    <svg className="h-4 w-4 flex-shrink-0 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    <span className="text-sm text-green-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Add-Ons */}
            <div className="border-b border-gray-100 py-6">
              <h2 className="text-lg font-bold text-gray-900">Available Add-Ons</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {show.addOns.map((addon) => (
                  <div key={addon.name} className="rounded-xl border border-gray-200 p-4 transition-shadow hover:shadow-md">
                    <div className="flex items-start justify-between">
                      <h3 className="text-sm font-semibold text-gray-900">{addon.name}</h3>
                      <span className="text-sm font-bold text-indigo-600">+&pound;{addon.price}</span>
                    </div>
                    <p className="mt-1 text-xs text-gray-500">{addon.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="py-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-900">
                  Reviews
                  <span className="ml-2 text-sm font-normal text-gray-400">({show.reviewCount})</span>
                </h2>
              </div>

              {/* Event Type Filter Tabs */}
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
                  <div key={review.id} className="rounded-xl border border-gray-100 bg-gray-50/50 p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Stars rating={review.rating} size="sm" />
                        <span className="text-sm font-semibold text-gray-900">{review.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-medium text-indigo-700">
                          {review.eventType}
                        </span>
                        <span className="text-xs text-gray-400">{review.date}</span>
                      </div>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN (1/3 sticky) ──────────────────────── */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Price Card */}
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
                <div className="p-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-gray-900">&pound;{show.askingPrice}</span>
                    <span className="text-sm text-gray-500">total price</span>
                  </div>
                  <div className="mt-1 flex items-center gap-1">
                    <Stars rating={show.rating} />
                    <span className="text-sm font-medium text-gray-700">{show.rating}</span>
                    <span className="text-sm text-gray-400">&middot; {show.reviewCount} reviews</span>
                  </div>

                  <div className="mt-6 space-y-3">
                    <Link
                      href={`/checkout/${id}`}
                      className="block w-full rounded-xl bg-indigo-600 px-4 py-3 text-center text-sm font-semibold text-white shadow-md transition-all hover:bg-indigo-700 hover:shadow-lg"
                    >
                      Buy This Show
                    </Link>
                    <Link
                      href="/chat"
                      className="block w-full rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-center text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-100"
                    >
                      Chat About This Show
                    </Link>
                    <button className="w-full rounded-xl border border-gray-200 px-4 py-3 text-center text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50">
                      Make an Offer
                    </button>
                  </div>

                  <p className="mt-4 text-center text-xs text-gray-400">
                    Price shown is the full price. No hidden fees.
                  </p>
                </div>

                {/* Artist Info */}
                <div className="border-t border-gray-100 bg-gray-50/50 p-6">
                  <Link href={`/artists/${show.artistId}`} className="flex items-center gap-3">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-full ${show.artistAvatarBg} text-sm font-bold text-white`}>
                      {show.artistAvatar}
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <span className="text-sm font-semibold text-gray-900">{show.artistName}</span>
                        {show.artistVerified && (
                          <svg className="h-4 w-4 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                      <p className="text-xs text-gray-500">{show.artistLocation}</p>
                    </div>
                  </Link>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div className="rounded-lg bg-white p-2 text-center">
                      <p className="text-xs text-gray-400">Response Time</p>
                      <p className="text-xs font-semibold text-gray-900">{show.artistResponseTime}</p>
                    </div>
                    <div className="rounded-lg bg-white p-2 text-center">
                      <p className="text-xs text-gray-400">Reviews</p>
                      <p className="text-xs font-semibold text-gray-900">{show.reviewCount}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Suited For */}
              <div className="rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="text-sm font-bold text-gray-900">Perfect For</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {show.suitedEventTypes.map((type) => (
                    <span key={type} className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                      {type}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
