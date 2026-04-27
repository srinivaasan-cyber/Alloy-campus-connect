import { useParams } from "react-router-dom";

export default function EventManagementPage() {
  const { id } = useParams();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Manage Event {id}</h1>
      <p>This page will allow Society Admins to edit or delete an existing event.</p>
      {/* Event Management Form/Details will go here */}
    </div>
  );
}
