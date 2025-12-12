import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { AppShell } from "./components/AppShell";
import { Landing } from "./pages/Landing";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { Onboarding } from "./pages/Onboarding";

import { Dashboard } from "./pages/Dashboard";
import { Records } from "./pages/Records";
import { AIAssistant } from "./pages/AIAssistant";
import { HealthWallet } from "./pages/HealthWallet";
import { Permissions } from "./pages/Permissions";
import { NGOPortal } from "./pages/NGOPortal";
import { DoctorPortal } from "./pages/DoctorPortal";
import { Analytics } from "./pages/Analytics";
import { Settings } from "./pages/Settings";

import { Toaster } from "./components/ui/toaster";

// ---------------------------
// Helper components
// ---------------------------

// Requires login only
function RequireAuth({ children }) {
  const isAuthenticated = localStorage.getItem("vitatrust_authenticated") === "true";
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

// Requires login + onboarding
function RequireOnboard({ children }) {
  const isAuthenticated = localStorage.getItem("vitatrust_authenticated") === "true";
  const isOnboarded = localStorage.getItem("vitatrust_onboarded") === "true";

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!isOnboarded) return <Navigate to="/onboarding" replace />;

  return children;
}

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Onboarding */}
        <Route
          path="/onboarding"
          element={
            <RequireAuth>
              <Onboarding />
            </RequireAuth>
          }
        />

        {/* Protected Routes (inside AppShell) */}
        <Route
          path="/dashboard"
          element={
            <RequireOnboard>
              <AppShell>
                <Dashboard />
              </AppShell>
            </RequireOnboard>
          }
        />

        <Route
          path="/records"
          element={
            <RequireOnboard>
              <AppShell>
                <Records />
              </AppShell>
            </RequireOnboard>
          }
        />

        <Route
          path="/ai-assistant"
          element={
            <RequireOnboard>
              <AppShell>
                <AIAssistant />
              </AppShell>
            </RequireOnboard>
          }
        />

        <Route
          path="/health-wallet"
          element={
            <RequireOnboard>
              <AppShell>
                <HealthWallet />
              </AppShell>
            </RequireOnboard>
          }
        />

        <Route
          path="/permissions"
          element={
            <RequireOnboard>
              <AppShell>
                <Permissions />
              </AppShell>
            </RequireOnboard>
          }
        />

        <Route
          path="/ngo-portal"
          element={
            <RequireOnboard>
              <AppShell>
                <NGOPortal />
              </AppShell>
            </RequireOnboard>
          }
        />

        <Route
          path="/doctor-portal"
          element={
            <RequireOnboard>
              <AppShell>
                <DoctorPortal />
              </AppShell>
            </RequireOnboard>
          }
        />

        <Route
          path="/analytics"
          element={
            <RequireOnboard>
              <AppShell>
                <Analytics />
              </AppShell>
            </RequireOnboard>
          }
        />

        <Route
          path="/settings"
          element={
            <RequireOnboard>
              <AppShell>
                <Settings />
              </AppShell>
            </RequireOnboard>
          }
        />
      </Routes>

      <Toaster />
    </Router>
  );
}
