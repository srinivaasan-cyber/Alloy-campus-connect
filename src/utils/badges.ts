import { Timestamp } from "firebase/firestore";
import type { Badge, Collaboration, Event, User } from "../types";

const earnedAt = Timestamp.fromDate(new Date("2026-03-31T00:00:00.000Z"));

export const BADGES: Record<
  | "builder"
  | "volunteer"
  | "performer"
  | "organizer"
  | "contributor"
  | "startup",
  Badge
> = {
  builder: {
    id: "badge_builder",
    name: "Builder",
    description: "You help ship and kickstart collaborations that turn ideas into demos.",
    iconName: "🔨",
    earnedAt,
  },
  volunteer: {
    id: "badge_volunteer",
    name: "Volunteer",
    description: "You applied and showed up to support event execution.",
    iconName: "🙋",
    earnedAt,
  },
  performer: {
    id: "badge_performer",
    name: "Performer",
    description: "You participated in cultural/arts events and brought the energy.",
    iconName: "🎤",
    earnedAt,
  },
  organizer: {
    id: "badge_organizer",
    name: "Organizer",
    description: "You coordinated and led event roles end-to-end.",
    iconName: "📋",
    earnedAt,
  },
  contributor: {
    id: "badge_contributor",
    name: "Contributor",
    description: "You’re an active member across multiple societies.",
    iconName: "🤝",
    earnedAt,
  },
  startup: {
    id: "badge_startup",
    name: "Startup",
    description: "You pitched and participated as a startup in event opportunities.",
    iconName: "🚀",
    earnedAt,
  },
};

export function computeEarnedBadges(user: User, events: Event[], collabs: Collaboration[]): Badge[] {
  const badges: Badge[] = [];

  // Builder: posted at least 1 collaboration
  if (collabs.some((c) => c.postedBy === user.uid)) badges.push(BADGES.builder);

  // Volunteer: applied to at least 1 volunteer role
  if (user.eventHistory.some((e) => e.role === "volunteer")) badges.push(BADGES.volunteer);

  // Performer: participated in a cultural/arts event
  const culturalEvents = events.filter((e) => e.category === "Cultural" || e.category === "Arts");
  if (user.eventHistory.some((e) => culturalEvents.map((c) => c.id).includes(e.eventId)))
    badges.push(BADGES.performer);

  // Organizer: has organized an event (role === 'organizer')
  if (user.eventHistory.some((e) => e.role === "organizer")) badges.push(BADGES.organizer);

  // Contributor: joined 3+ societies
  if (user.joinedSocietyIds.length >= 3) badges.push(BADGES.contributor);

  // Startup: applied for a startup slot
  if (user.isStartup) badges.push(BADGES.startup);

  // De-dupe by id
  const seen = new Set<string>();
  return badges.filter((b) => {
    if (seen.has(b.id)) return false;
    seen.add(b.id);
    return true;
  });
}

