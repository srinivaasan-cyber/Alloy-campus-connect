import type { Society } from "../types";

export const societies: Society[] = [
  {
    id: "s1",
    name: "Byte Club",
    category: "Tech",
    tagline: "Build fast. Ship smarter.",
    description:
      "A hands-on community for builders — hack nights, project squads, and workshops that go from idea → demo in a week.",
    membersCount: 482,
    coverEmoji: "🧠",
    accent: "cyan",
    highlights: ["Hack nights weekly", "Open-source squads", "Mentor hours"],
    points: 1240
  },
  {
    id: "s2",
    name: "Stage & Soul",
    category: "Cultural",
    tagline: "Perform. Create. Repeat.",
    description:
      "Drama, improv, spoken word — we vibe on stage energy and make room for first-timers and pros alike.",
    membersCount: 311,
    coverEmoji: "🎭",
    accent: "pink",
    highlights: ["Open-mic Fridays", "Annual fest production", "Workshop collabs"],
    points: 980
  },
  {
    id: "s3",
    name: "Campus Runners",
    category: "Sports",
    tagline: "Morning miles, midnight motivation.",
    description:
      "A supportive running crew for every pace. Track workouts, community runs, and occasional snack-fueled marathons (short ones).",
    membersCount: 267,
    coverEmoji: "🏃‍♀️",
    accent: "lime",
    highlights: ["5K Saturdays", "Strava challenges", "Recovery sessions"],
    points: 860
  },
  {
    id: "s4",
    name: "Eco Circle",
    category: "Community",
    tagline: "Small actions. Big impact.",
    description:
      "Clean-ups, swap events, sustainability drives — make campus greener while meeting people who actually recycle.",
    membersCount: 221,
    coverEmoji: "🌿",
    accent: "amber",
    highlights: ["Monthly clean-ups", "Thrift swaps", "Green talks"],
    points: 790
  },
  {
    id: "s5",
    name: "Case Clash",
    category: "Academic",
    tagline: "Pitch. Defend. Win.",
    description:
      "Case competitions, consulting sprints, and pitch decks with actual feedback. Great for sharpening presentation game.",
    membersCount: 194,
    coverEmoji: "📊",
    accent: "violet",
    highlights: ["Case study nights", "Mock interviews", "Team matching"],
    points: 720
  }
];

