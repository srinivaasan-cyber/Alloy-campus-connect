import type { FeedPost } from "../types";

export const feedPosts: FeedPost[] = [
  {
    id: "p1",
    societyId: "s1",
    authorLabel: "Byte Club",
    timeAgo: "2h",
    content:
      "Hack Night was unreal. Next week: mini product sprint + speed team matching. Bring ideas, leave with a demo.",
    mediaEmoji: "🖼️",
    likeCount: 312,
    commentCount: 48
  },
  {
    id: "p2",
    societyId: "s2",
    authorLabel: "Stage & Soul",
    timeAgo: "5h",
    content:
      "Casting call for the fest production is open. If you’ve never acted before — that’s literally perfect. Come try.",
    mediaEmoji: "🎬",
    likeCount: 221,
    commentCount: 36
  },
  {
    id: "p3",
    societyId: "s4",
    authorLabel: "Eco Circle",
    timeAgo: "1d",
    content:
      "We’re doing a thrift swap pop-up. Bring two items, take two. Campus drip, but sustainable.",
    mediaEmoji: "🧥",
    likeCount: 184,
    commentCount: 22
  }
];

