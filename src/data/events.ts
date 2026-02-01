import type { Event } from "../types";

export const events: Event[] = [
  {
    id: "e1",
    societyId: "s1",
    title: "Ship Sprint: Build a mini product",
    dateLabel: "Sat, Feb 8",
    timeLabel: "6:00 PM",
    location: "Innovation Lab • Block C",
    description:
      "A 2-hour build sprint with random teams. Bring a laptop and a spicy idea. End with 60-second demos and tiny prizes.",
    bannerEmoji: "🚀",
    accent: "cyan",
    tags: ["Hack", "Teams", "Beginner-friendly"],
    urgency: "Starting soon",
    spotsLeft: 12
  },
  {
    id: "e2",
    societyId: "s2",
    title: "Open Mic Night: Volume 12",
    dateLabel: "Thu, Feb 13",
    timeLabel: "7:30 PM",
    location: "Auditorium Foyer",
    description:
      "Poetry, music, stand-up, storytelling. Sign-ups on the spot. Come perform or just hype your friends.",
    bannerEmoji: "🎤",
    accent: "pink",
    tags: ["Performance", "Music", "Comedy"],
    urgency: "Limited spots",
    spotsLeft: 8
  },
  {
    id: "e3",
    societyId: "s4",
    title: "Thrift Swap Pop-up",
    dateLabel: "Mon, Feb 17",
    timeLabel: "12:00 PM",
    location: "Main Quad",
    description:
      "Bring 2 items, swap for 2. Clothes, books, accessories. Bonus points for outfits with a backstory.",
    bannerEmoji: "🧺",
    accent: "amber",
    tags: ["Swap", "Sustainable", "Campus"],
    urgency: "Today"
  },
  {
    id: "e4",
    societyId: "s5",
    title: "Case Night: Startup strategy",
    dateLabel: "Wed, Feb 19",
    timeLabel: "5:30 PM",
    location: "Seminar Hall 2",
    description:
      "Work through a short startup strategy case in teams. Learn how to structure your approach and present crisply.",
    bannerEmoji: "🧩",
    accent: "violet",
    tags: ["Case", "Presentation", "Teams"]
  }
];

