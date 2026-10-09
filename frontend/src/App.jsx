import "./App.css";
import { BrowserRouter } from "react-router-dom";
import { useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";

function AppContent() {
  const location = useLocation();

  const publicPages = [
    "/",
    "/login",
    "/register",
  ];

  const showNavbar = publicPages.includes(location.pathname);

  return (
    <>
      {showNavbar && <Navbar />}

      <AppRoutes />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;