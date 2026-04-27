import { Timestamp } from "firebase/firestore";
import type { Notification } from "../types";

const ts = (iso: string) => Timestamp.fromDate(new Date(iso));

export const notifications: Notification[] = [
  {
    id: "n1",
    userId: "u1",
    type: "event_reminder",
    title: "Event reminder: Ship Sprint 🚀",
    body: "Byte Club starts soon. Your seat is still available (UI demo).",
    read: false,
    actionUrl: "/event/e1",
    timeAgo: "10m",
    createdAt: ts("2026-03-31T08:10:00.000Z"),
  },
  {
    id: "n2",
    userId: "u1",
    type: "society_update",
    title: "Leaderboard update",
    body: "Stage & Soul climbed 2 places this week (mock).",
    read: true,
    timeAgo: "3h",
    createdAt: ts("2026-03-31T05:00:00.000Z"),
  },
  {
    id: "n3",
    userId: "u1",
    type: "collab_request",
    title: "Collab request: Designers needed",
    body: "A team recruitment post matches your interests (mock).",
    read: false,
    actionUrl: "/collaborations?tab=find",
    timeAgo: "6h",
    createdAt: ts("2026-03-31T02:00:00.000Z"),
  },
];

