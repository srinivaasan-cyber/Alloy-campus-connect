import RankRow from "../components/cards/RankRow";
import { Card } from "../components/ui/Card";
import { societies } from "../data";

export default function LeaderboardPage() {
  const ranked = [...societies].sort((a, b) => b.points - a.points);
  return (
    <div className="space-y-4">
      <Card className="p-4">
        <div className="text-sm font-semibold text-zinc-50">Weekly leaderboard</div>
        <div className="mt-1 text-sm text-zinc-300">
          Points are mock — based on activity, events, and community vibes.
        </div>
      </Card>
      <div className="space-y-3">
        {ranked.map((s, idx) => (
          <RankRow key={s.id} rank={idx + 1} society={s} />
        ))}
      </div>
    </div>
  );
}

