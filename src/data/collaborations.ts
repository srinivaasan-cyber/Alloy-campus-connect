import type { Collaboration } from "../types";

export const collaborations: Collaboration[] = [
  {
    id: "co1",
    title: "Looking for designers for a 48h hack sprint",
    postedBySocietyId: "s1",
    timeAgo: "3h",
    description:
      "We’re forming mixed squads for a mini product sprint. Need 2 UI/UX folks who can sketch flows fast and vibe with devs.",
    tags: ["Design", "Hackathon", "UI"]
  },
  {
    id: "co2",
    title: "Need performers for a collab reel (campus promo)",
    postedBySocietyId: "s2",
    timeAgo: "9h",
    description:
      "Short cinematic reel for fest week. Dance / drama / music — looking for 6–8 people, 2 rehearsals only.",
    tags: ["Performance", "Video", "Fest"]
  },
  {
    id: "co3",
    title: "Join our “Run for a Cause” initiative partners",
    postedBySocietyId: "s3",
    timeAgo: "1d",
    description:
      "We’re planning a charity run. Want societies to set up mini booths + activities. Fun + impact + community.",
    tags: ["Community", "Sports", "Charity"]
  }
];

