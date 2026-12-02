
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="dashboard-layout">
      <button
        type="button"
        className="mobile-menu-btn"
        onClick={() => setSidebarOpen(true)}
        aria-label="Open navigation menu"
      >
        ☰
      </button>

      <Sidebar
        isOpen={sidebarOpen}
        onClose={closeSidebar}
      />

      <main className="dashboard-layout-content">
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;
