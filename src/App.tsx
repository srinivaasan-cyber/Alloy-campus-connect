import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";

import LoginPage from "./pages/LoginPage";
import CollegeSelectionPage from "./pages/CollegeSelectionPage";
import VerifyPage from "./pages/VerifyPage";
import ProfileDetailsPage from "./pages/ProfileDetailsPage";
import HomePage from "./pages/HomePage";
import SocietiesPage from "./pages/SocietiesPage";
import SocietyDetailPage from "./pages/SocietyDetailPage";
import EventsPage from "./pages/EventsPage";
import EventDetailPage from "./pages/EventDetailPage";
import CollaborationsPage from "./pages/CollaborationsPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import ProfilePage from "./pages/ProfilePage";
import NotificationsPage from "./pages/NotificationsPage";
import MarketplacePage from "./pages/MarketplacePage";
import SocietyManagementPage from "./pages/SocietyManagementPage";
import EventCreationPage from "./pages/EventCreationPage";
import EventManagementPage from "./pages/EventManagementPage";
import FeedPostCreationPage from "./pages/FeedPostCreationPage";
import FeedPostManagementPage from "./pages/FeedPostManagementPage";
import CollaborationCreationPage from "./pages/CollaborationCreationPage";
import CollaborationManagementPage from "./pages/CollaborationManagementPage";
import MarketplaceItemCreationPage from "./pages/MarketplaceItemCreationPage";
import MarketplaceItemManagementPage from "./pages/MarketplaceItemManagementPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import VolunteerBoardPage from "./pages/VolunteerBoardPage";
import StartupSlotBoardPage from "./pages/StartupSlotBoardPage";
import EditProfilePage from "./pages/EditProfilePage";
import ActivityTimelinePage from "./pages/ActivityTimelinePage";
import SponsorshipCreationPage from "./pages/SponsorshipCreationPage";
import SponsorshipDetailPage from "./pages/SponsorshipDetailPage";
import MarketingCampaignCreationPage from "./pages/MarketingCampaignCreationPage";
import CampaignDetailPage from "./pages/CampaignDetailPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<LoginPage />} />
      <Route path="/college-selection" element={<CollegeSelectionPage />} />
      <Route path="/verify" element={<VerifyPage />} />
      <Route path="/profile-details" element={<ProfileDetailsPage />} />

      <Route element={<MainLayout />}>
        <Route path="/home" element={<HomePage />} />
        <Route path="/societies" element={<SocietiesPage />} />
        <Route path="/society/:id" element={<SocietyDetailPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/event/:id" element={<EventDetailPage />} />
        <Route path="/collaborations" element={<CollaborationsPage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/marketplace" element={<MarketplacePage />} />

        <Route path="/society-manage/:id?" element={<SocietyManagementPage />} />
        <Route path="/society/:societyId/event-create" element={<EventCreationPage />} />
        <Route path="/event-manage/:id" element={<EventManagementPage />} />
        <Route path="/society/:societyId/post-create" element={<FeedPostCreationPage />} />
        <Route path="/post-manage/:id" element={<FeedPostManagementPage />} />
        <Route path="/collaborations/create" element={<CollaborationCreationPage />} />
        <Route path="/collaboration-manage/:id" element={<CollaborationManagementPage />} />
        <Route path="/marketplace/create" element={<MarketplaceItemCreationPage />} />
        <Route path="/marketplace-manage/:id" element={<MarketplaceItemManagementPage />} />
        <Route path="/admin" element={<AdminDashboardPage />} />

        <Route path="/collaborations/volunteers" element={<VolunteerBoardPage />} />
        <Route path="/collaborations/startup-slots" element={<StartupSlotBoardPage />} />

        <Route path="/profile/edit" element={<EditProfilePage />} />
        <Route path="/profile/activity" element={<ActivityTimelinePage />} />

        <Route path="/sponsorships/create" element={<SponsorshipCreationPage />} />
        <Route path="/sponsorships/:id" element={<SponsorshipDetailPage />} />

        <Route path="/marketing/create" element={<MarketingCampaignCreationPage />} />
        <Route path="/marketing/:id" element={<CampaignDetailPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}


