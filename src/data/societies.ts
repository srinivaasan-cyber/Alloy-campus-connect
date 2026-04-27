import { Timestamp } from "firebase/firestore";
import type { Society } from "../types";

const ts = (iso: string) => Timestamp.fromDate(new Date(iso));
const college = "SRM Institute of Science and Technology";

export const societies: Society[] = [
  {
    id: "s1",
    name: "Byte Club",
    category: "Tech",
    college,
    tagline: "Build fast. Ship smarter.",
    description:
      "A hands-on community for builders — hack nights, project squads, and workshops that go from idea → demo in a week.",
    membersCount: 482,
    coverImageUrl: "https://placehold.co/600x400?text=Byte+Club",
    logoUrl: "https://placehold.co/200x200?text=BC",
    memberCount: 482,
    activityScore: 88,
    points: 1240,
    labels: ["Trending", "Top this week"],
    adminIds: ["u1"],
    memberIds: ["u1", "u4", "u7"],
    socialLinks: [
      { platform: "Instagram", url: "https://example.com/byte-club" },
      { platform: "LinkedIn", url: "https://example.com/byte-club-linkedin" },
    ],
    sponsorIds: [],
    createdAt: ts("2025-11-01T00:00:00.000Z"),

    // Legacy/UI-only fields still referenced by existing prototype pages
    coverEmoji: "🧠",
    accent: "cyan",
    highlights: ["Hack nights weekly", "Open-source squads", "Mentor hours"],
    weeklyJoins: 68,
    growth7dPct: 14,
  },
  {
    id: "s2",
    name: "Stage & Soul",
    category: "Cultural",
    college,
    tagline: "Perform. Create. Repeat.",
    description:
      "Drama, improv, spoken word — we vibe on stage energy and make room for first-timers and pros alike.",
    membersCount: 311,
    coverImageUrl: "https://placehold.co/600x400?text=Stage+%26+Soul",
    logoUrl: "https://placehold.co/200x200?text=S%26S",
    memberCount: 311,
    activityScore: 76,
    points: 980,
    labels: ["Fastest growing", "Top this week"],
    adminIds: ["u1"],
    memberIds: ["u1", "u2", "u3"],
    socialLinks: [{ platform: "YouTube", url: "https://example.com/stage-soul" }],
    sponsorIds: [],
    createdAt: ts("2025-10-05T00:00:00.000Z"),

    // Legacy/UI-only fields
    coverEmoji: "🎭",
    accent: "pink",
    highlights: ["Open-mic Fridays", "Annual fest production", "Workshop collabs"],
    weeklyJoins: 54,
    growth7dPct: 18,
  },
  {
    id: "s3",
    name: "Campus Runners",
    category: "Sports",
    college,
    tagline: "Morning miles, midnight motivation.",
    description:
      "A supportive running crew for every pace. Track workouts, community runs, and occasional snack-fueled marathons (short ones).",
    membersCount: 267,
    coverImageUrl: "https://placehold.co/600x400?text=Campus+Runners",
    logoUrl: "https://placehold.co/200x200?text=CR",
    memberCount: 267,
    activityScore: 63,
    points: 860,
    labels: ["Trending"],
    adminIds: ["u5"],
    memberIds: ["u5", "u6"],
    socialLinks: [{ platform: "Strava", url: "https://example.com/campus-runners" }],
    sponsorIds: [],
    createdAt: ts("2025-08-12T00:00:00.000Z"),

    // Legacy/UI-only fields
    coverEmoji: "🏃‍♀️",
    accent: "lime",
    highlights: ["5K Saturdays", "Strava challenges", "Recovery sessions"],
    weeklyJoins: 37,
    growth7dPct: 9,
  },
  {
    id: "s4",
    name: "Eco Circle",
    category: "Community",
    college,
    tagline: "Small actions. Big impact.",
    description:
      "Clean-ups, swap events, sustainability drives — make campus greener while meeting people who actually recycle.",
    membersCount: 221,
    coverImageUrl: "https://placehold.co/600x400?text=Eco+Circle",
    logoUrl: "https://placehold.co/200x200?text=EC",
    memberCount: 221,
    activityScore: 71,
    points: 790,
    labels: ["Top this week"],
    adminIds: ["u6"],
    memberIds: ["u6", "u8", "u1"],
    socialLinks: [{ platform: "Instagram", url: "https://example.com/eco-circle" }],
    sponsorIds: [],
    createdAt: ts("2025-09-10T00:00:00.000Z"),

    // Legacy/UI-only fields
    coverEmoji: "🌿",
    accent: "amber",
    highlights: ["Monthly clean-ups", "Thrift swaps", "Green talks"],
    weeklyJoins: 29,
    growth7dPct: 11,
  },
  {
    id: "s5",
    name: "Case Clash",
    category: "Academic",
    college,
    tagline: "Pitch. Defend. Win.",
    description:
      "Case competitions, consulting sprints, and pitch decks with actual feedback. Great for sharpening presentation game.",
    membersCount: 194,
    coverImageUrl: "https://placehold.co/600x400?text=Case+Clash",
    logoUrl: "https://placehold.co/200x200?text=CC",
    memberCount: 194,
    activityScore: 58,
    points: 720,
    labels: ["Fastest growing"],
    adminIds: ["u9"],
    memberIds: ["u9", "u10"],
    socialLinks: [{ platform: "LinkedIn", url: "https://example.com/case-clash" }],
    sponsorIds: [],
    createdAt: ts("2025-07-20T00:00:00.000Z"),

    // Legacy/UI-only fields
    coverEmoji: "📊",
    accent: "violet",
    highlights: ["Case study nights", "Mock interviews", "Team matching"],
    weeklyJoins: 22,
    growth7dPct: 8,
  },
];

