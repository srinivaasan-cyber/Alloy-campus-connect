import type { Timestamp } from "firebase/firestore";

// Legacy/UI-only types kept for compatibility with existing prototype pages.
export type College = {
  id: string;
  name: string;
  city: string;
};

// USER
export interface Badge {
  id: string;
  name: string;
  description: string;
  iconName: string;
  earnedAt: Timestamp;
}

export interface EventParticipation {
  eventId: string;
  role: "attendee" | "volunteer" | "organizer" | "performer" | "startup";
  status: "registered" | "attended" | "missed" | "cancelled";
  date: Timestamp;
}

export interface User {
  uid: string;
  name: string;
  email: string;
  college: string;
  department: string;
  bio: string;
  interests: string[];
  avatarUrl?: string;
  activityScore: number;
  badges: Badge[];
  joinedSocietyIds: string[];
  eventHistory: EventParticipation[];
  collaborationsJoined: string[];
  credibilityScore: number;
  isStartup: boolean;
  startupName?: string;
  createdAt: Timestamp;

  // Legacy/UI-only fields still used by existing prototype pages
  id?: string;
  handle?: string;
  year?: string;
  major?: string;
  collegeId?: string;
  avatarEmoji?: string;
  campusRank?: number;
  activityLevel?: "Low" | "Medium" | "High";
  nextBadges?: Array<{
    label: string;
    progress: number;
    goal: number;
    hint: string;
  }>;
}

// SOCIETY / CLUB
export interface Society {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  college: string;
  coverImageUrl: string;
  logoUrl: string;
  memberCount: number;
  activityScore: number;
  points: number;
  labels: string[];
  adminIds: string[];
  memberIds: string[];
  socialLinks: { platform: string; url: string }[];
  sponsorIds: string[];
  createdAt: Timestamp;

  // Legacy/UI-only fields still used by existing prototype pages
  coverEmoji: string;
  accent: "pink" | "cyan" | "violet" | "lime" | "amber";
  highlights: string[];
  weeklyJoins: number;
  growth7dPct: number;
  membersCount: number;
}

// EVENT
export interface VolunteerRole {
  id: string;
  eventId: string;
  title: string;
  description: string;
  skillsRequired: string[];
  spotsTotal: number;
  spotsFilled: number;
  applicants: string[];
  filledBy: string[];
  status: "open" | "filled" | "closed";
}

export interface StartupApplication {
  userId: string;
  startupName: string;
  pitch: string;
  appliedAt: Timestamp;
}

export interface StartupSlot {
  id: string;
  eventId: string;
  type:
    | "food"
    | "games"
    | "merchandise"
    | "tech_setup"
    | "photography"
    | "refreshments"
    | "other";
  title: string;
  description: string;
  fee?: number;
  revenueShare?: number;
  spotsTotal: number;
  spotsFilled: number;
  applicants: StartupApplication[];
  filledBy?: string;
  status: "open" | "filled" | "closed";
}

export interface Sponsorship {
  id: string;
  societyId: string;
  sponsorName: string;
  sponsorType: "brand" | "local_business" | "alumni" | "corporate";
  contactEmail: string;
  dealType: "cash" | "in_kind" | "both";
  dealValue?: number;
  description: string;
  benefits: string[];
  status: "proposed" | "negotiating" | "confirmed" | "completed" | "rejected";
  eventId?: string;
  proposedAt: Timestamp;
  confirmedAt?: Timestamp;

  // Legacy/UI-only fields (optional)
  postedBySocietyId?: string;
}

export interface EventSponsorship {
  id: string;
  sponsorshipId: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  societyId: string;
  college: string;
  date: Timestamp;
  endDate: Timestamp;
  location: string;
  coverImageUrl: string;
  tags: string[];
  category: string;
  maxAttendees?: number;
  rsvpCount: number;
  attendeeIds: string[];
  volunteerRoles: VolunteerRole[];
  startupSlots: StartupSlot[];
  sponsorships: EventSponsorship[];
  status: "upcoming" | "ongoing" | "completed" | "cancelled";
  createdAt: Timestamp;

  // Legacy/UI-only fields used by current Event cards/lists
  bannerEmoji: string;
  accent: Society["accent"];
  dateLabel?: string;
  timeLabel?: string;
  urgency?: "Starting soon" | "Limited spots" | "Today";
  spotsLeft?: number;
}

// COLLABORATION POST (the board)
export interface Collaboration {
  id: string;
  type: "team_recruitment" | "event_volunteer" | "startup_participation" | "project" | "general";
  title: string;
  description: string;
  postedBy: string; // user ID
  societyId?: string;
  eventId?: string;
  rolesNeeded: string[];
  skillTags: string[];
  deadline?: Timestamp;
  applicants: string[];
  status: "open" | "closed";
  createdAt: Timestamp;

  // Legacy/UI-only fields still used by current CollabCard
  postedBySocietyId?: string;
  timeAgo?: string;
  tags: string[];
}

// MARKETPLACE ITEM (equipment rental + selling)
export interface MarketplaceItem {
  id: string;
  type: "rental" | "sale";
  category:
    | "camera"
    | "audio"
    | "lighting"
    | "display"
    | "furniture"
    | "decoration"
    | "costume"
    | "other";
  title: string;
  description: string;
  imageUrl: string;
  price: number; // per day for rental, flat for sale
  currency: "INR";
  ownerId: string;
  ownerType: "user" | "society";
  college: string;
  availability: "available" | "rented" | "sold";
  condition: "new" | "like_new" | "good" | "fair";
  tags: string[];
  savedBy: string[];
  createdAt: Timestamp;

  // Legacy/UI-only fields still used by current MerchCard
  name: string;
  priceLabel: string;
  emoji: string;
  societyId: string;
  accent: Society["accent"];
}

// NOTIFICATION
export interface Notification {
  id: string;
  userId: string;
  type:
    | "event_reminder"
    | "collab_request"
    | "society_update"
    | "sponsorship_update"
    | "marketplace_inquiry"
    | "badge_earned"
    | "volunteer_accepted"
    | "startup_slot_approved";
  title: string;
  body: string;
  read: boolean;
  actionUrl?: string;
  createdAt: Timestamp;

  // Legacy/UI-only fields still used by current NotificationRow
  timeAgo?: string;
  typeLabel?: "event" | "society" | "collab" | "system";
}

// MARKETING CAMPAIGN
export interface MarketingCampaign {
  id: string;
  societyId: string;
  eventId?: string;
  type: "featured_event" | "countdown" | "poll" | "highlight" | "banner_ad";
  title: string;
  content: string;
  targetInterests: string[];
  targetDepartments: string[];
  startDate: Timestamp;
  endDate: Timestamp;
  impressions: number;
  clicks: number;
  status: "draft" | "active" | "completed";
  createdAt: Timestamp;

  // Legacy/UI-only fields (if needed later)
  coverImageUrl?: string;
}

export interface StartupSlotPitch {
  startupName: string;
  pitch: string;
}

export type UserProfile = User;

export type FeedPost = {
  id: string;
  societyId: string;
  authorLabel: string;
  timeAgo: string;
  content: string;
  mediaEmoji?: string;
  likeCount: number;
  commentCount: number;
};

export type NotificationItem = Notification;

export type MerchItem = MarketplaceItem;

