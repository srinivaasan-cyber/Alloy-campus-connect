import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";

import LoginPage from "./pages/LoginPage";
import CollegeSelectionPage from "./pages/CollegeSelectionPage";
import VerificationPage from "./pages/VerificationPage";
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

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<LoginPage />} />
      <Route path="/college-selection" element={<CollegeSelectionPage />} />
      <Route path="/verification" element={<VerificationPage />} />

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
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

