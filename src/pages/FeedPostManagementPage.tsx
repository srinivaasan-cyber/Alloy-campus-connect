import { useParams } from "react-router-dom";

export default function FeedPostManagementPage() {
  const { id } = useParams();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Manage Feed Post {id}</h1>
      <p>This page will allow Society Admins to edit or delete an existing feed post.</p>
      {/* Feed Post Management Form/Details will go here */}
    </div>
  );
}
