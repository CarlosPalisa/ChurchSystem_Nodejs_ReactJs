import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";

export default function Layout() {
  const location = useLocation();

  const hideNavbar = location.pathname === "/" || location.pathname === "/home";

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      {!hideNavbar && <Navbar />}

      {/* Contenido */}
      <main className="flex-1 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
}



