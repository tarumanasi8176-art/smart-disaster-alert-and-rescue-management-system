import { Link } from "react-router-dom";
import {
  FaHome,
  FaExclamationTriangle,
  FaFirstAid,
  FaMapMarkedAlt,
  FaHistory,
  FaUsers,
} from "react-icons/fa";

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-900 p-5 text-white">

      <h1 className="mb-8 text-xl font-bold">
        🚨 Disaster Alert
      </h1>

      <nav className="space-y-2">

        <Link
          to="/"
          className="flex items-center gap-3 rounded-lg p-3 hover:bg-slate-700"
        >
          <FaHome />
          Dashboard
        </Link>

        <Link
          to="/alerts"
          className="flex items-center gap-3 rounded-lg p-3 hover:bg-slate-700"
        >
          <FaExclamationTriangle />
          Alerts
        </Link>

        <Link
          to="/sos"
          className="flex items-center gap-3 rounded-lg p-3 hover:bg-slate-700"
        >
          <FaFirstAid />
          SOS & Rescue
        </Link>

        <Link
          to="/map"
          className="flex items-center gap-3 rounded-lg p-3 hover:bg-slate-700"
        >
          <FaMapMarkedAlt />
          Disaster Map
        </Link>

        <Link
          to="/history"
          className="flex items-center gap-3 rounded-lg p-3 hover:bg-slate-700"
        >
          <FaHistory />
          History
        </Link>

        <Link
          to="/rescue-team"
          className="flex items-center gap-3 rounded-lg p-3 hover:bg-slate-700"
        >
          <FaUsers />
          Rescue Team
        </Link>

      </nav>

    </aside>
  );
}

export default Sidebar;