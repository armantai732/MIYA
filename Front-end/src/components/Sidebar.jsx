
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaTachometerAlt,
  FaBuilding,
  FaUsers,
  FaCalendarAlt,
  FaHeart,
  FaBookOpen,
  FaShoppingBag,
  FaNewspaper,
  FaEnvelope,
  FaCog,
  FaUserCircle,
  FaSignOutAlt,
  FaChevronRight,
  FaMosque,
  FaTimes,
} from "react-icons/fa";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: <FaTachometerAlt />, hasArrow: false },
  { id: "users", label: "Users", icon: <FaUsers />, hasArrow: true },
  { id: "appointments", label: "Appointments", icon: <FaCalendarAlt />, hasArrow: true },
  { id: "donations", label: "Donations", icon: <FaHeart />, hasArrow: true },
  { id: "settings", label: "Settings", icon: <FaCog />, hasArrow: false },
  { id: "profile", label: "Profile", icon: <FaUserCircle />, hasArrow: false },
  { id: "logout", label: "Logout", icon: <FaSignOutAlt />, hasArrow: false },
];

function Sidebar({
  activeNav,
  setActiveNav,
  sidebarOpen,
  setSidebarOpen,
}) {
  const navigate = useNavigate();

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // LOGOUT FUNCTION
  const handleLogout = () => {
    // Clear all authentication data
    localStorage.clear();
    sessionStorage.clear();

    // Close modal and sidebar
    setShowLogoutModal(false);
    setSidebarOpen(false);

    // Redirect to login page
    navigate("/auth", { replace: true });
  };

  return (
    <>
      {/* MOBILE SIDEBAR BACKDROP */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
        />
      )}

      {/* LEFT SIDEBAR */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-[228px] shrink-0 bg-gradient-to-b from-[#083c25] via-[#06311e] to-[#042315] text-white flex flex-col justify-between transition-transform duration-300 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div>
          {/* BRAND HEADER */}
          <div className="px-4 pt-4 pb-3 border-b border-white/10 text-center">
            <div className="mx-auto w-28 h-12 flex items-center justify-center text-[#e6c364]">
              <FaMosque className="text-3xl drop-shadow" />
            </div>

            <h2 className="font-serif text-lg font-bold tracking-wide text-[#fffdf6] leading-tight">
              Sufi Portal
            </h2>

            <p className="text-[11px] text-emerald-100/75 mt-0.5">
              Admin Panel
            </p>
          </div>

          {/* NAVIGATION */}
          <nav className="px-2.5 py-3 space-y-1">
            {navItems.map((item) => {
              const isActive = activeNav === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === "logout") {
                      setShowLogoutModal(true);
                      setSidebarOpen(false);
                      return;
                    }

                    setActiveNav(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-[13px] font-medium transition-all ${
                    isActive
                      ? "bg-[#f3c64f] text-[#092b1b] font-semibold shadow-sm"
                      : "text-emerald-50/85 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`text-sm ${
                        isActive
                          ? "text-[#092b1b]"
                          : "text-emerald-200/80"
                      }`}
                    >
                      {item.icon}
                    </span>

                    <span>{item.label}</span>
                  </span>

                  {item.badge && (
                    <span className="ml-auto inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1.5 text-[11px] font-bold text-white">
                      {item.badge}
                    </span>
                  )}

                  {item.hasArrow && !item.badge && (
                    <FaChevronRight
                      className={`text-[10px] ${
                        isActive
                          ? "text-[#092b1b]"
                          : "text-emerald-200/50"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* BOTTOM QUOTE */}
        <div className="px-4 py-4 border-t border-white/10 text-center">
          <p className="font-serif italic text-xs text-[#e8cf86] leading-relaxed">
            Spiritual Peace
            <br />
            Begins Here...
          </p>
        </div>
      </aside>

      {/* LOGOUT CONFIRMATION MODAL */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4">

          <div className="w-full max-w-sm rounded-2xl bg-[#fcfbf7] p-6 shadow-2xl">

            {/* CLOSE BUTTON */}
            <div className="flex justify-end">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="text-stone-400 hover:text-red-600 transition"
              >
                <FaTimes size={18} />
              </button>
            </div>

            {/* ICON */}
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
              <FaSignOutAlt className="text-2xl" />
            </div>

            {/* TITLE */}
            <h2 className="text-center text-xl font-bold text-[#0c3622]">
              Confirm Logout
            </h2>

            <p className="mt-2 text-center text-sm text-stone-600">
              Are you sure you want to logout from your account?
              You will need to login again to access your dashboard.
            </p>

            {/* ACTION BUTTONS */}
            <div className="mt-6 flex gap-3">

              <button
                type="button"
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 rounded-lg border border-stone-300 py-2.5 text-sm font-semibold text-stone-700 hover:bg-stone-100 transition"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="flex-1 rounded-lg bg-red-600 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition"
              >
                Yes, Logout
              </button>

            </div>

          </div>
        </div>
      )}
    </>
  );
}

export default Sidebar;
