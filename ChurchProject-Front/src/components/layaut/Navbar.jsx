/*
 * NavBar components src\components\layaut\Navbar.jsx
 */

import { NavLink } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { PowerIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import { logout } from "../../services/authService";
import { Settings } from "lucide-react";

import { useAuth } from "../../context/AuthContext";

import { Church, User, Users, Calendar } from "lucide-react";

export default function Navbar() {
  const storedUser = localStorage.getItem("user");
  const parsedUser = storedUser ? JSON.parse(storedUser) : null;
  const [user, setUser] = useState(parsedUser?.userName ?? "Desconocido");

  const [openMenu, setOpenMenu] = useState(null);
  const [locked, setLocked] = useState(false);

  const menuRef = useRef(null);

  const navigate = useNavigate();

  const { logout } = useAuth();


  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenu(null);
        setLocked(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMouseEnter = () => {
    if (!locked) setOpenMenu("modules");
  };

  const handleMouseLeave = () => {
    if (!locked) setOpenMenu(null);
  };

  const handleModulesClick = () => {
    if (openMenu === "modules" && locked) {
      setOpenMenu(null);
      setLocked(false);
    } else {
      setOpenMenu("modules");
      setLocked(true);
    }
  };

  const onLogout = () => {
    logout(); 
    navigate("/"), { replace: true };
  };

  const handleCloseMenu = () => setOpenMenu(null);

  return (
    <header className="bg-blue-900 px-4 py-2 shadow">
      <nav className="flex items-center justify-between">
        <NavLink to="/home" className="flex items-center gap-3 text-white">
          <img src="/iglesia.png" alt="ICE ChurchApp" className="h-10 w-10" />
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-semibold">
              Church Membership Management
            </span>
            <div className="flex gap-2 pl-5">
              <span className="text-[11px] opacity-70">v1.0.1</span>
              <span className="text-[11px] opacity-70">
                Dev. SalvaSion - By Carlos Palisa
              </span>
            </div>
          </div>
        </NavLink>

        <div className="flex items-center gap-6">
          <NavLink
            to="/members"
            className="flex items-center gap-2 text-white hover:opacity-80"
          >
            <Users className="w-5 h-5" />
            <span className="text-sm">Miembros</span>
          </NavLink>

          <NavLink
            to="/churches"
            className="flex items-center gap-2 text-white hover:opacity-80"
          >
            <Church className="w-5 h-5" />
            <span className="text-sm">Iglesias</span>
          </NavLink>

          <NavLink
            to="/event"
            className="flex items-center gap-2 text-white hover:opacity-80"
          >
            <Calendar className="w-5 h-5" />
            <span className="text-sm">Eventos</span>
          </NavLink>

          <div
            ref={menuRef}
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button
              onClick={handleModulesClick}
              className="flex items-center gap-2 text-white hover:opacity-80"
            >
              <Settings className="w-5 h-5" />
              <span className="text-sm">Configuración ▾</span>
            </button>

            {openMenu === "modules" && (
              <div className="absolute top-full right-0 mt-2 w-64 bg-white text-blue-900 rounded-xl shadow-lg z-50">
                <div
                  className="px-4 py-2 text-xs font-semibold text-gray-500"
                  onClick={handleCloseMenu}
                >
                  MÓDULOS
                </div>

                <NavLink
                  to="/activity"
                  className="block px-4 py-2 hover:bg-gray-100"
                  onClick={handleCloseMenu}
                >
                  Actividades
                </NavLink>

                <NavLink
                  to="/department"
                  className="block px-4 py-2 hover:bg-gray-100"
                  onClick={handleCloseMenu}
                >
                  Departamentos
                </NavLink>

                <NavLink
                  to="/service"
                  className="block px-4 py-2 hover:bg-gray-100"
                  onClick={handleCloseMenu}
                >
                  Servicios / Iglesia
                </NavLink>

                <NavLink
                  to="/familyGroup"
                  className="block px-4 py-2 hover:bg-gray-100"
                  onClick={handleCloseMenu}
                >
                  Grupo Familiar
                </NavLink>

                <div className="border-t my-2"></div>

                <div className="px-4 py-2 text-xs font-semibold text-gray-500">
                  ADMINISTRACIÓN
                </div>

                <NavLink
                  to="/user"
                  className="block px-4 py-2 hover:bg-gray-100"
                  onClick={handleCloseMenu}
                >
                  Usuarios
                </NavLink>

                <NavLink
                  to="/roles"
                  className="block px-4 py-2 hover:bg-gray-100"
                  onClick={handleCloseMenu}
                >
                  Roles
                </NavLink>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full">
            <User className="w-4 h-4 text-white" />
            <span className="text-sm text-white font-medium">{user}</span>
          </div>

          <button
            onClick={onLogout}
            className="flex items-center gap-1 text-white hover:opacity-80"
          >
            <PowerIcon className="h-5 w-5" />
          </button>
        </div>
      </nav>
    </header>
  );
}
