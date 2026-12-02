import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";

import Dashboard from "../pages/Dashboard";
import Alerts from "../pages/Alerts";
import Rescue from "../pages/Rescue";
import Monitoring from "../pages/Monitoring";
import Profile from "../pages/Profile";
import AdminDashboard from "../pages/AdminDashboard";
import EmergencyMap from "../pages/EmergencyMap";
import Notifications from "../pages/Notifications";
import AlertDetails from "../pages/AlertDetails";
import Help from "../pages/Help";
import EmergencyRequest from "../pages/EmergencyRequest";
import ForgotPassword from "../pages/ForgotPassword";
import ManageUsers from "../pages/ManageUsers";
import ManageRescueTeams from "../pages/ManageRescueTeams";

import DashboardLayout from "../layouts/DashboardLayout";

function AppRoutes() {
  return (
    <Routes>
      {/* =========================
          PUBLIC PAGES
          ========================= */}

      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/forgot-password" element={<ForgotPassword />} />


      {/* =========================
          MAIN APPLICATION
          ========================= */}

      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/alerts" element={<Alerts />} />

        <Route path="/alerts/:id" element={<AlertDetails />} />

        <Route path="/rescue" element={<Rescue />} />

        <Route path="/monitoring" element={<Monitoring />} />

        <Route
           path="/admin/sensors"
          element={<Navigate to="/monitoring" replace />}
        />

        <Route path="/emergency-map" element={<EmergencyMap />} />

        {/* Redirect old map URL to the correct route */}
        <Route path="/map" element={<Navigate to="/emergency-map" replace />} />

        <Route path="/notifications" element={<Notifications />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/help" element={<Help />} />

        <Route
          path="/emergency-request"
          element={<EmergencyRequest />}
        />


        {/* =========================
            ADMIN PAGES
            ========================= */}

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin/users"
          element={<ManageUsers />}
        />

        <Route
          path="/admin/rescue-teams"
          element={<ManageRescueTeams />}
        />
      </Route>
    </Routes>
  );
}

export default AppRoutes;