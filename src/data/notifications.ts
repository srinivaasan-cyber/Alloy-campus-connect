import type { NotificationItem } from "../types";

export const notifications: NotificationItem[] = [
  {
    id: "n1",
    title: "New event: Ship Sprint 🚀",
    body: "Byte Club posted a new event happening this Saturday.",
    timeAgo: "10m",
    type: "event"
  },
  {
    id: "n2",
    title: "Leaderboard update",
    body: "Stage & Soul climbed 2 places this week.",
    timeAgo: "3h",
    type: "system"
  },
  {
    id: "n3",
    title: "Collab request: Designers needed",
    body: "A new collaboration post matches your interests.",
    timeAgo: "6h",
    type: "collab"
  }
];

