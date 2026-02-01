import type { UserProfile } from "../types";

export const mockUser: UserProfile = {
  id: "u1",
  name: "Aarav Mehta",
  handle: "@aarav.builds",
  year: "2nd Year",
  major: "Computer Science",
  collegeId: "c1",
  bio: "Trying everything once. Building small things fast. Always down for collabs.",
  avatarEmoji: "🧑🏽‍💻",
  joinedSocietyIds: ["s1", "s4"],
  badges: ["🔥 Streak 7d", "🤝 Collab Starter", "🏆 Top Supporter"],
  campusRank: 47,
  activityLevel: "High",
  nextBadges: [
    { label: "🚀 Builder", progress: 3, goal: 5, hint: "Join 2 more build events" },
    { label: "🌟 Spotlight", progress: 12, goal: 20, hint: "Get 8 more likes on posts" },
    { label: "🎯 Contributor", progress: 1, goal: 3, hint: "Comment on 2 more updates" }
  ]
};

