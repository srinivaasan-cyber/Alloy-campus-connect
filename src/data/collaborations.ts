import { Timestamp } from "firebase/firestore";
import type { Collaboration } from "../types";

const ts = (iso: string) => Timestamp.fromDate(new Date(iso));

export const collaborations: Collaboration[] = [
  {
    id: "co1",
    type: "team_recruitment",
    title: "Looking for designers for a 48h hack sprint",
    postedBy: "u1",
    societyId: "s1",
    rolesNeeded: ["2x UI/UX Designer", "1x Motion Designer"],
    skillTags: ["Design", "UI", "Prototyping"],
    deadline: ts("2026-04-10T00:00:00.000Z"),
    applicants: [],
    status: "open",
    createdAt: ts("2026-04-01T00:00:00.000Z"),

    // Legacy/UI-only fields still referenced by current prototype cards
    postedBySocietyId: "s1",
    timeAgo: "3h",
    description:
      "We’re forming mixed squads for a mini product sprint. Need 2 UI/UX folks who can sketch flows fast and vibe with devs.",
    tags: ["Design", "Hackathon", "UI"],
  },
  {
    id: "co2",
    type: "event_volunteer",
    title: "Need performers for a collab reel (campus promo)",
    postedBy: "u2",
    societyId: "s2",
    eventId: "e2",
    rolesNeeded: ["Video Performer", "Dance / Drama Artist", "2x Backstage Crew"],
    skillTags: ["Performance", "Video", "Fest"],
    applicants: [],
    status: "open",
    createdAt: ts("2026-04-01T12:00:00.000Z"),

    // Legacy/UI-only fields
    postedBySocietyId: "s2",
    timeAgo: "9h",
    description:
      "Short cinematic reel for fest week. Dance / drama / music — looking for 6–8 people, 2 rehearsals only.",
    tags: ["Performance", "Video", "Fest"],
  },
  {
    id: "co3",
    type: "project",
    title: "Join our “Run for a Cause” initiative partners",
    postedBy: "u3",
    societyId: "s3",
    rolesNeeded: ["Booth Partner", "Activity Lead", "Volunteers x 10"],
    skillTags: ["Community", "Sports", "Event Ops"],
    applicants: [],
    status: "open",
    createdAt: ts("2026-04-02T00:00:00.000Z"),

    // Legacy/UI-only fields
    postedBySocietyId: "s3",
    timeAgo: "1d",
    description:
      "We’re planning a charity run. Want societies to set up mini booths + activities. Fun + impact + community.",
    tags: ["Community", "Sports", "Charity"],
  },
  {
    id: "co4",
    type: "startup_participation",
    title: "Startup pitch: snacks + quick refreshments for the crowd",
    postedBy: "u4",
    societyId: "s4",
    eventId: "e3",
    rolesNeeded: ["Startup Slot (Food/Refreshments)"],
    skillTags: ["Commerce", "Operations", "Student Startup"],
    applicants: [],
    status: "open",
    createdAt: ts("2026-04-03T00:00:00.000Z"),

    // Legacy/UI-only fields
    postedBySocietyId: "s4",
    timeAgo: "6h",
    description:
      "Looking for a startup team to run a food stall / refreshment counter. We’ll handle logistics; you handle the crowd experience.",
    tags: ["Startups", "Food", "Volunteers"],
  },
];

