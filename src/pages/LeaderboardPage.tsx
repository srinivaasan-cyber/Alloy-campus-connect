import RankRow from "../components/cards/RankRow";
import { Card } from "../components/ui/Card";
import { useSocieties } from "../hooks/useSocieties";

export default function LeaderboardPage() {
  const { societies, loading, error } = useSocieties();
  const ranked = [...societies].sort((a, b) => b.points - a.points);
  return (
    <div className="space-y-4">
      <Card className="p-4">
        <div className="text-sm font-semibold text-gray-900">Weekly leaderboard</div>
        <div className="mt-1 text-sm text-gray-600">
          Points are mock — based on activity, events, and community vibes.
        </div>
      </Card>
      <div className="space-y-3">
        {loading
          ? Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} className="animate-pulse p-4">
                <div className="h-4 w-40 rounded bg-gray-200" />
              </Card>
            ))
          : null}
        {error && !loading ? (
          <Card className="p-4">
            <div className="text-sm font-semibold text-gray-900">Failed to load leaderboard</div>
          </Card>
        ) : null}
        {!loading && !error && ranked.map((s, idx) => (
          <RankRow key={s.id} rank={idx + 1} society={s} />
        ))}
      </div>
    </div>
  );
}

