import { Link } from "react-router-dom";
import SocietyCard from "../components/cards/SocietyCard";
import { Card } from "../components/ui/Card";
import { Chip } from "../components/ui/Chip";
import { Button } from "../components/ui/Button";
import { mockUser, societies } from "../data";
import { ProgressBar } from "../components/ui/ProgressBar";

export default function ProfilePage() {
  const joined = societies.filter((s) => mockUser.joinedSocietyIds.includes(s.id));

  return (
    <div className="space-y-4">
      <Card className="p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-3xl">
            {mockUser.avatarEmoji}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-lg font-extrabold text-zinc-50">{mockUser.name}</div>
            <div className="text-sm text-zinc-300">
              {mockUser.handle} • {mockUser.year} • {mockUser.major}
            </div>
            <div className="mt-2 text-sm text-zinc-200">{mockUser.bio}</div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
            <div className="text-xs font-semibold text-zinc-300">Campus Rank</div>
            <div className="mt-1 text-2xl font-extrabold text-zinc-50">#{mockUser.campusRank}</div>
            <div className="mt-1 text-xs text-zinc-400">This week</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
            <div className="text-xs font-semibold text-zinc-300">Activity Level</div>
            <div className="mt-1 text-2xl font-extrabold text-zinc-50">{mockUser.activityLevel}</div>
            <div className="mt-1 text-xs text-zinc-400">Keep it up</div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {mockUser.badges.map((b) => (
            <Chip key={b}>{b}</Chip>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="text-sm font-semibold text-zinc-50">Next badge unlocks</div>
            <div className="text-xs font-semibold text-zinc-300">Progress</div>
          </div>
          <div className="mt-3 space-y-3">
            {mockUser.nextBadges.map((b) => (
              <div key={b.label} className="rounded-2xl border border-white/10 bg-zinc-950/40 p-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-semibold text-zinc-50">{b.label}</div>
                  <div className="text-xs font-semibold text-zinc-300">
                    {b.progress}/{b.goal}
                  </div>
                </div>
                <div className="mt-2">
                  <ProgressBar value={b.progress} max={b.goal} />
                </div>
                <div className="mt-2 text-xs text-zinc-400">{b.hint}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button variant="secondary">Edit profile (UI)</Button>
          <Link to="/notifications" className="w-full">
            <Button className="w-full">Notifications</Button>
          </Link>
        </div>
      </Card>

      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold text-zinc-50">Joined societies</div>
        <Link to="/societies" className="text-xs font-semibold text-zinc-300 hover:underline">
          Browse →
        </Link>
      </div>

      <div className="space-y-3">
        {joined.map((s) => (
          <SocietyCard key={s.id} society={s} />
        ))}
      </div>

      <Card className="p-4">
        <div className="text-sm font-semibold text-zinc-50">Badges (static)</div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {["🎯 Contributor", "💡 Idea Machine", "🌟 Spotlight", "🚀 Builder", "🎤 Performer", "🌿 Green Champ"].map(
            (b) => (
              <div
                key={b}
                className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center text-xs font-semibold text-zinc-200"
              >
                {b}
              </div>
            ),
          )}
        </div>
      </Card>
    </div>
  );
}

