import React from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import { SocketProvider } from "./context/SocketContext.jsx";
import MarketingLayout from "./components/marketing/MarketingLayout.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import AppLayout from "./pages/app/AppLayout.jsx";
import ChatPage from "./pages/app/ChatPage.jsx";
import ProfilePage from "./pages/app/ProfilePage.jsx";
import SettingsPage from "./pages/app/SettingsPage.jsx";
import HomePage from "./pages/marketing/HomePage.jsx";
import FeaturesPage from "./pages/marketing/FeaturesPage.jsx";
import PricingPage from "./pages/marketing/PricingPage.jsx";
import SupportPage from "./pages/marketing/SupportPage.jsx";
import AboutPage from "./pages/marketing/AboutPage.jsx";
import FaqPage from "./pages/marketing/FaqPage.jsx";

function Protected({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center bg-slate-950 text-slate-200">
        <div className="text-sm text-slate-400">Loading…</div>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  return children;
}

export default function App() {
  const { token } = useAuth();

  return (
    <SocketProvider token={token}>
      <Routes>
        <Route element={<MarketingLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faq" element={<FaqPage />} />
        </Route>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        <Route
          path="/app"
          element={
            <Protected>
              <AppLayout />
            </Protected>
          }
        >
          <Route index element={<Navigate to="chat" replace />} />
          <Route path="chat" element={<ChatPage />} />
          <Route path="chat/:chatId" element={<ChatPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </SocketProvider>
  );
}

