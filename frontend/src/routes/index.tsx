import { Navigate, Route, Routes } from "react-router-dom";

import GuestRoute from "../components/GuestRoute";
import ProtectedRoute from "../components/ProtectedRoute";
import RoleRedirect from "../components/RoleRedirect";
import AuthLayout from "../layouts/AuthLayout";
import SidebarLayout from "../layouts/SidebarLayout";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import AdminDashboard from "../pages/dashboards/AdminDashboard";
import MaintenanceDashboard from "../pages/dashboards/MaintenanceDashboard";
import ResidentDashboard from "../pages/dashboards/ResidentDashboard";
import SecurityDashboard from "../pages/dashboards/SecurityDashboard";
import AdminComplaintsPage from "../pages/maintenance/AdminComplaintsPage";
import AssignedTasksPage from "../pages/maintenance/AssignedTasksPage";
import CreateRequestPage from "../pages/maintenance/CreateRequestPage";
import MyRequestsPage from "../pages/maintenance/MyRequestsPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<SidebarLayout />}>
          <Route index element={<RoleRedirect />} />
          <Route element={<ProtectedRoute allowedRoles={["resident"]} />}>
            <Route path="resident" element={<ResidentDashboard />} />
            <Route path="resident/requests" element={<MyRequestsPage />} />
            <Route path="resident/requests/new" element={<CreateRequestPage />} />
          </Route>
          <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
            <Route path="admin" element={<AdminDashboard />} />
            <Route path="admin/complaints" element={<AdminComplaintsPage />} />
          </Route>
          <Route element={<ProtectedRoute allowedRoles={["maintenance"]} />}>
            <Route path="maintenance" element={<MaintenanceDashboard />} />
            <Route path="maintenance/tasks" element={<AssignedTasksPage />} />
          </Route>
          <Route element={<ProtectedRoute allowedRoles={["security"]} />}>
            <Route path="security" element={<SecurityDashboard />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
