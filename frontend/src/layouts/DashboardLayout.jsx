import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function DashboardLayout() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-layout-content">
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;