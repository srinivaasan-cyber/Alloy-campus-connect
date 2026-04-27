import { Timestamp } from "firebase/firestore";
import type { User } from "../types";

const ts = (iso: string) => Timestamp.fromDate(new Date(iso));

export const mockUser: User = {
  uid: "u1",
  name: "Aarav Mehta",
  email: "aarav.mehta@campus.edu",
  college: "SRM Institute of Science and Technology",
  department: "Computer Science",
  bio: "Trying everything once. Building small things fast. Always down for collabs.",
  interests: ["Hackathons", "AI/ML", "Design", "Startups", "Volunteering"],
  avatarUrl: undefined,
  activityScore: 86,
  badges: [],
  joinedSocietyIds: ["s1", "s4", "s2"],
  eventHistory: [
    {
      eventId: "e1",
      role: "organizer",
      status: "attended",
      date: ts("2026-04-08T13:30:00.000Z"),
    },
    {
      eventId: "e2",
      role: "performer",
      status: "attended",
      date: ts("2026-04-13T13:30:00.000Z"),
    },
    {
      eventId: "e3",
      role: "volunteer",
      status: "attended",
      date: ts("2026-04-17T06:30:00.000Z"),
    },
  ],
  collaborationsJoined: ["co1", "co2"],
  credibilityScore: 92,
  isStartup: true,
  startupName: "Aarav Labs",
  createdAt: ts("2026-01-01T00:00:00.000Z"),

  // Legacy/UI-only fields still referenced by existing prototype pages
  id: "u1",
  handle: "@aarav.builds",
  year: "2nd Year",
  major: "Computer Science",
  collegeId: "c1",
  avatarEmoji: "🧑🏽‍💻",
  campusRank: 47,
  activityLevel: "High",
  nextBadges: [
    { label: "🚀 Builder", progress: 3, goal: 5, hint: "Join 2 more build events" },
    { label: "🌟 Spotlight", progress: 12, goal: 20, hint: "Get 8 more likes on posts" },
    { label: "🎯 Contributor", progress: 1, goal: 3, hint: "Comment on 2 more updates" },
  ],
};

