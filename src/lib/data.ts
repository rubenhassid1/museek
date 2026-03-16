// Shared constants used across the platform

export const genres = [
  "Jazz",
  "Rock",
  "Classical",
  "Pop",
  "R&B",
  "Electronic",
  "Country",
  "Latin",
  "Hip-Hop",
  "Folk",
  "Blues",
  "Reggae",
] as const;

export const eventTypes = [
  "Wedding",
  "Corporate Event",
  "Birthday Party",
  "Concert",
  "Festival",
  "Private Dinner",
  "Cocktail Hour",
  "Gala",
  "Bar/Club Night",
  "Memorial",
] as const;

export const equipmentOptions = [
  "PA System",
  "Stage Lighting",
  "Wireless Mics",
  "Backline",
  "Fog Machine",
  "Monitors",
  "Mixing Desk",
  "LED Lighting",
  "Laser Effects",
  "DJ Controller",
  "Amplifiers",
  "Music Stands",
] as const;

export const cancellationPolicies = [
  {
    rule: "Less than 24 hours before event",
    description:
      "No refund. If both parties agree, refunded as IOVIS credits only.",
  },
  {
    rule: "Artist cancels at any time",
    description: "Deal cancelled, transaction fully reversed.",
  },
  {
    rule: "Artist cancels less than 48 hours before",
    description:
      "IOVIS may impose sanctions including rating reduction, temporary suspension, or permanent removal.",
  },
  {
    rule: "Either party cancels more than 48 hours before",
    description: "Booking cancelled, full payment cancelled.",
  },
  {
    rule: "Artist fails to deliver agreed service",
    description: "Full payment refunded to booker.",
  },
];
