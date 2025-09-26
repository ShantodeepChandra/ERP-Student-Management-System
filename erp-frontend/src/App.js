import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "./pages/Landing/LandingPage";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";

import StudentDashboard from "./pages/Student/Dashboard";
import FacultyDashboard from "./pages/Faculty/Dashboard";
import HODDashboard from "./pages/HOD/Dashboard";
import PlacementDashboard from "./pages/PlacementOfficer/Dashboard";
import WardenDashboard from "./pages/Warden/Dashboard";
import AccountantDashboard from "./pages/Accountant/Dashboard";
import Admin1Dashboard from "./pages/Admin1/Dashboard";
import Admin2Dashboard from "./pages/Admin2/Dashboard";

import { useAuth } from "./hooks/useAuth";

export function roleToPath(role) {
  switch (role) {
    case "student": return "/student/dashboard";
    case "faculty": return "/faculty/dashboard";
    case "hod": return "/hod/dashboard";
    case "placement_officer": return "/placement/dashboard";
    case "warden_boys":
    case "warden_girls": return "/warden/dashboard";
    case "accountant": return "/accountant/dashboard";
    case "admin1": return "/admin1/dashboard";
    case "admin2": return "/admin2/dashboard";
    default: return "/";
  }
}

function App() {
  const { user } = useAuth();

  return (
    <div>
      
      <main style={{ paddingTop: 72 }}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* dashboards */}
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/faculty/dashboard" element={<FacultyDashboard />} />
          <Route path="/hod/dashboard" element={<HODDashboard />} />
          <Route path="/placement/dashboard" element={<PlacementDashboard />} />
          <Route path="/warden/dashboard" element={<WardenDashboard />} />
          <Route path="/accountant/dashboard" element={<AccountantDashboard />} />
          <Route path="/admin1/dashboard" element={<Admin1Dashboard />} />
          <Route path="/admin2/dashboard" element={<Admin2Dashboard />} />

          {/* fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
