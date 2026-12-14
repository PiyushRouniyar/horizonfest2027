/**
 * Central configuration for Horizon Fest 2027 — Gaming & Esports Tournament.
 *
 * Replace the placeholder strings in `REGISTRATION_URLS` and `SOCIAL_URLS`
 * with your live Google Form URLs and official Instagram profile URL.
 * Any button using a configured https:// URL will automatically open in a new tab.
 */

export const REGISTRATION_URLS = {
  freeFire:
    "https://docs.google.com/forms/d/e/1FAIpQLSeTqUBZY-G8ITCgAV9QWOpMXdkT3RO0mu9xX_NmiUsrjfxPtQ/viewform?usp=header",
  pubgMobile: "https://forms.gle/Xs9WGfX31eEM38jm8",
  fc26: "https://forms.gle/RrCVNKXti5LPe3Az6",
  gta6: "https://forms.gle/nQNuXGkrUkhsvx2w5",
} as const;

export const SOCIAL_URLS = {
  instagram: "https://www.instagram.com/bic.ai_horizon/",
} as const;

/**
 * Returns true only when a real external HTTP/HTTPS URL has been supplied
 * in place of a bracketed placeholder constant.
 */
export function isConfiguredExternalUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed || trimmed.startsWith("[INSERT_")) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export interface FestivalDayItem {
  dayLabel: string;
  dateLabel: string;
  title: string;
  subtitle: string;
  isEsportsMain: boolean;
  tags: readonly string[];
}

export interface FestivalVibeItem {
  id: "tech" | "games" | "music" | "food";
  codeTag: string;
  label: string;
  detail: string;
}

export interface EventDetailsConfig {
  eventName: string;
  mainHeadingLines: [string, string];
  subheading: string;
  organizer: string;
  coOrganizerNote: string;
  organizerIntroLabel: string;
  institution: string;
  datesShort: string;
  datesFull: string;
  startTime: string;
  venueName: string;
  venueAddress: string;
  heroDescription: string;
  introHeading: string;
  introDescription: string;
  scheduleDays: readonly [FestivalDayItem, FestivalDayItem];
  festivalVibes: readonly FestivalVibeItem[];
  instagramHandle: string;
  instagramUrl: string;
  copyright: string;
}

export const EVENT_CONFIG: EventDetailsConfig = {
  eventName: "HORIZON FEST 2027",
  mainHeadingLines: ["HORIZON", "FEST 2027"],
  subheading: "The Ultimate Tech-Fest",
  organizer: "BIC AI HORIZON",
  coOrganizerNote: "AI Horizon × BIC DevCorps",
  organizerIntroLabel: "BIC AI HORIZON PRESENTS · TECH, ESPORTS & WINTER FEST",
  institution: "Biratnagar International College",
  datesShort: "1–2 JANUARY 2027 · 10 AM ONWARDS",
  datesFull: "1st & 2nd January 2027",
  startTime: "10 AM Onwards",
  venueName: "Biratnagar International College",
  venueAddress: "Bhrikuti Marg, Biratnagar-5",
  heroDescription:
    "Four games. One festival. Day 1 ignites with a 24-hour Hackathon, and Day 2 brings Horizon Fest to life — competitive esports, live music, food stalls, and pure winter campus energy.",
  introHeading: "CODE BY NIGHT. COMPETE BY DAY.",
  introDescription:
    "Horizon Fest 2027 fuses developer culture with competitive gaming and winter festival vibes at Biratnagar International College. Day 1 runs a 24-hour Hackathon, while Day 2 takes over campus with Esports Tournaments, AI-Fest, live music, and food stalls.",
  scheduleDays: [
    {
      dayLabel: "DAY 01",
      dateLabel: "1st January 2027",
      title: "24-Hour Hackathon",
      subtitle:
        "Overnight coding sprints, rapid prototyping, and AI engineering before festival day.",
      isEsportsMain: false,
      tags: ["Code & Build", "24h Hackathon", "10 AM Onwards"],
    },
    {
      dayLabel: "DAY 02",
      dateLabel: "2nd January 2027",
      title: "Horizon Fest · Esports & Carnival",
      subtitle:
        "Main Gaming Esports Tournament across 4 titles alongside AI-Fest, Pitch, Live Music & Food Stalls.",
      isEsportsMain: true,
      tags: ["Gaming Esports", "Music & Food Fest", "Pitch & AI-Fest"],
    },
  ],
  festivalVibes: [
    {
      id: "tech",
      codeTag: "01 // DEV",
      label: "Tech & Coding",
      detail: "24h Hackathon, AI-Fest & Project Showcase",
    },
    {
      id: "games",
      codeTag: "02 // ARENA",
      label: "Esports Battles",
      detail: "Free Fire, PUBG Mobile, FC 26 & GTA VI",
    },
    {
      id: "music",
      codeTag: "03 // STAGE",
      label: "Music & Vibes",
      detail: "Live beats, festival stage & crowd energy",
    },
    {
      id: "food",
      codeTag: "04 // FEST",
      label: "Food & Stalls",
      detail: "Winter street eats, snacks & campus hangout",
    },
  ],
  instagramHandle: "BIC AI HORIZON",
  instagramUrl: SOCIAL_URLS.instagram,
  copyright: "© 2027 Horizon Fest. All rights reserved.",
};

export interface GameConfig {
  id: "free-fire" | "pubg-mobile" | "fc26" | "gta6";
  slotCode: string;
  title: string;
  eyebrow: string;
  formatBadge: string;
  gearTag: string;
  description: string;
  registrationType: string;
  teamSize: string;
  feeLabel: string;
  isFreeEntry: boolean;
  ctaLabel: string;
  registrationUrl: string;
  configConstantName: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition: string;
}

export const GAMES_CONFIG: readonly GameConfig[] = [
  {
    id: "free-fire",
    slotCode: "TITLE 01",
    title: "Free Fire",
    eyebrow: "Battle Royale · Squads",
    formatBadge: "4V4 / SQUAD DROP",
    gearTag: "Tactical Characters & Pistols",
    description: "Bring your squad, sharpen your aim, and fight for victory.",
    registrationType: "Team registration",
    teamSize: "4 players per team",
    feeLabel: "NPR 200 per team",
    isFreeEntry: false,
    ctaLabel: "REGISTER FOR FREE FIRE",
    registrationUrl: REGISTRATION_URLS.freeFire,
    configConstantName: "REGISTRATION_URLS.freeFire",
    imageSrc: "/images/game-free-fire.jpg",
    imageAlt: "Free Fire official Awakened Kelly tactical combat artwork",
    imagePosition: "object-[72%_18%]",
  },
  {
    id: "pubg-mobile",
    slotCode: "TITLE 02",
    title: "PUBG Mobile",
    eyebrow: "Survival Arena · Squads",
    formatBadge: "SQUAD SURVIVAL",
    gearTag: "Level-3 Armor & Assault Rifles",
    description: "Drop in with your squad and prove your survival skills.",
    registrationType: "Team registration",
    teamSize: "4 players per team",
    feeLabel: "NPR 200 per team",
    isFreeEntry: false,
    ctaLabel: "REGISTER FOR PUBG MOBILE",
    registrationUrl: REGISTRATION_URLS.pubgMobile,
    configConstantName: "REGISTRATION_URLS.pubgMobile",
    imageSrc: "/images/game-pubg-mobile.png",
    imageAlt: "PUBG Mobile armored battleground squad key artwork",
    imagePosition: "object-[50%_20%]",
  },
  {
    id: "fc26",
    slotCode: "TITLE 03",
    title: "EA SPORTS FC 26",
    eyebrow: "Football · Duo Matchup",
    formatBadge: "2V2 KNOCKOUT",
    gearTag: "Match Ball & Floodlit Pitch",
    description: "Take control of the pitch and compete for football supremacy.",
    registrationType: "Team registration",
    teamSize: "2 players per team",
    feeLabel: "NPR 100 per team",
    isFreeEntry: false,
    ctaLabel: "REGISTER FOR FC 26",
    registrationUrl: REGISTRATION_URLS.fc26,
    configConstantName: "REGISTRATION_URLS.fc26",
    imageSrc: "/images/game-fc26.jpg",
    imageAlt:
      "EA SPORTS FC 26 Cristiano Ronaldo and Portugal squad celebrating under stadium floodlights",
    imagePosition: "object-[50%_18%]",
  },
  {
    id: "gta6",
    slotCode: "TITLE 04",
    title: "GTA VI",
    eyebrow: "Open-World · Solo Showcase",
    formatBadge: "SOLO CHALLENGE",
    gearTag: "Muscle Cars & Vice City Action",
    description:
      "Step into the action and experience the ultimate gaming challenge.",
    registrationType: "Individual registration",
    teamSize: "Solo participation",
    feeLabel: "FREE ENTRY",
    isFreeEntry: true,
    ctaLabel: "REGISTER FOR GTA VI",
    registrationUrl: REGISTRATION_URLS.gta6,
    configConstantName: "REGISTRATION_URLS.gta6",
    imageSrc: "/images/game-gta6.jpg",
    imageAlt: "Grand Theft Auto VI official Jason and Lucia Vice City artwork",
    imagePosition: "object-[58%_16%]",
  },
];

export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Games", href: "#games" },
  { label: "Event Details", href: "#event-details" },
  { label: "Contact", href: "#contact" },
] as const;
