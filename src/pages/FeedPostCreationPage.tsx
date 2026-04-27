import { useParams } from "react-router-dom";

export default function FeedPostCreationPage() {
  const { societyId } = useParams();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Create New Feed Post {societyId && `for Society ${societyId}`}</h1>
      <p>This page will allow Society Admins to create new feed posts.</p>
      {/* Feed Post Creation Form will go here */}
    </div>
  );
}
