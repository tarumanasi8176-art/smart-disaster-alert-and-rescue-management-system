import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Alerts from "./pages/Alerts";
import SOS from "./pages/SOS";
import Map from "./pages/Map";
import History from "./pages/History";
import RescueTeam from "./pages/RescueTeam";

function App() {
  return (
    <BrowserRouter>

      <Sidebar />

      <main className="ml-64 min-h-screen bg-gray-100 p-6">

        <Routes>

          <Route path="/" element={<Dashboard />} />

          <Route path="/alerts" element={<Alerts />} />

          <Route path="/sos" element={<SOS />} />

          <Route path="/map" element={<Map />} />

          <Route path="/history" element={<History />} />

          <Route
            path="/rescue-team"
            element={<RescueTeam />}
          />

        </Routes>

      </main>

    </BrowserRouter>
  );
}

export default App;