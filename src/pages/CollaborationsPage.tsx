import CollaborationCard from "../components/cards/CollaborationCard";
import { Card } from "../components/ui/Card";
import { collaborations, societies } from "../data";

export default function CollaborationsPage() {
  return (
    <div className="space-y-4">
      <Card className="p-4">
        <div className="text-sm font-semibold text-zinc-50">Collaboration board</div>
        <div className="mt-1 text-sm text-zinc-300">
          Find people to build, perform, run, or organize with.
        </div>
      </Card>

      <div className="space-y-3">
        {collaborations.map((c) => {
          const society = societies.find((s) => s.id === c.postedBySocietyId)!;
          return <CollaborationCard key={c.id} collab={c} society={society} />;
        })}
      </div>
    </div>
  );
}

