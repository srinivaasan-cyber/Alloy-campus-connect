import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import type { FeedPost, Society } from "../../types";
import { accentBg, accentText } from "../../utils/accent";
import { cn } from "../../utils/cn";
import { Card } from "../ui/Card";
import { Chip } from "../ui/Chip";
import { IconButton } from "../ui/IconButton";
import { PlaceholderMedia } from "../ui/PlaceholderMedia";

export default function FeedPostCard({
  post,
  society,
}: {
  post: FeedPost;
  society: Society;
}) {
  const [liked, setLiked] = useState(false);
  const likeCount = useMemo(
    () => post.likeCount + (liked ? 1 : 0),
    [post.likeCount, liked],
  );

  return (
    <Card className="overflow-hidden">
      <div className="p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-50 text-lg">
                {society.coverEmoji}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Link
                    to={`/society/${society.id}`}
                    className="truncate text-sm font-semibold text-gray-900 hover:underline"
                  >
                    {post.authorLabel}
                  </Link>
                  <span className="text-xs text-gray-600">• {post.timeAgo}</span>
                </div>
                <div className="mt-0.5 flex gap-2">
                  <Chip className={cn("ring-1", accentBg(society.accent), accentText(society.accent))}>
                    {society.category}
                  </Chip>
                </div>
              </div>
            </div>
          </div>

          <IconButton aria-label="More options" title="More">
            ⋯
          </IconButton>
        </div>

        <div className="mt-3 text-sm leading-relaxed text-gray-900">
          {post.content}
        </div>
      </div>

      {post.mediaEmoji ? (
        <div className="px-4 pb-4">
          <PlaceholderMedia
            emoji={post.mediaEmoji}
            accent={society.accent}
            className="h-44 w-full"
            label="Photo placeholder"
          />
        </div>
      ) : null}

      <div className="flex items-center justify-between border-t border-gray-200 px-4 py-3">
        <button
          onClick={() => setLiked((v) => !v)}
          className={cn(
            "flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold transition hover:bg-gray-50 active:scale-[0.98]",
            liked ? "bg-blue-600 text-white border-blue-600" : "text-gray-900",
          )}
        >
          <span>♥</span>
          <span>{likeCount}</span>
        </button>
        <button className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-900 transition hover:bg-gray-50 active:scale-[0.98]">
          💬 <span>{post.commentCount}</span>
        </button>
        <button className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-900 transition hover:bg-gray-50 active:scale-[0.98]">
          ↗ <span>Share</span>
        </button>
      </div>
    </Card>
  );
}

