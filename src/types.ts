export type College = {
  id: string;
  name: string;
  city: string;
};

export type Society = {
  id: string;
  name: string;
  category: "Tech" | "Cultural" | "Sports" | "Community" | "Academic";
  tagline: string;
  description: string;
  membersCount: number;
  coverEmoji: string;
  accent: "pink" | "cyan" | "violet" | "lime" | "amber";
  highlights: string[];
  points: number;
};

export type Event = {
  id: string;
  societyId: string;
  title: string;
  dateLabel: string;
  timeLabel: string;
  location: string;
  description: string;
  bannerEmoji: string;
  accent: Society["accent"];
  tags: string[];
};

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

export type Collaboration = {
  id: string;
  title: string;
  postedBySocietyId: string;
  timeAgo: string;
  description: string;
  tags: string[];
};

export type NotificationItem = {
  id: string;
  title: string;
  body: string;
  timeAgo: string;
  type: "event" | "society" | "collab" | "system";
};

export type MerchItem = {
  id: string;
  societyId: string;
  name: string;
  priceLabel: string;
  emoji: string;
  accent: Society["accent"];
};

export type UserProfile = {
  id: string;
  name: string;
  handle: string;
  year: string;
  major: string;
  collegeId: string;
  bio: string;
  avatarEmoji: string;
  joinedSocietyIds: string[];
  badges: string[];
};

