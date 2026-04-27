import { useParams } from "react-router-dom";

export default function CollaborationManagementPage() {
  const { id } = useParams();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Manage Collaboration {id}</h1>
      <p>This page will allow Society Admins to edit or delete an existing collaboration request.</p>
      {/* Collaboration Management Form/Details will go here */}
    </div>
  );
}
