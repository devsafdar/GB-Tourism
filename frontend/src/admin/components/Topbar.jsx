/**
 * Topbar.jsx
 * Responsive admin topbar.
 *
 * Added: hamburger menu button (mobile only) that calls onMenuClick
 * to toggle the Sidebar drawer in AdminLayout.
 */

import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaChevronDown,
  FaBell,
  FaBars,
} from "react-icons/fa";
import { db } from "../../utils/db";

const Topbar = ({ onMenuClick }) => {
  const navigate     = useNavigate();
  const location     = useLocation();
  const dropdownRef  = useRef(null);

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [admin, setAdmin]               = useState({
    name: "Admin",
    email: "admin@gmail.com",
    avatar: "",
  });

  const loadProfile = () => {
    const profile = db.getAdminProfile();
    if (profile) setAdmin(profile);
  };

  useEffect(() => {
    loadProfile();
    window.addEventListener("profileUpdated", loadProfile);
    return () => window.removeEventListener("profileUpdated", loadProfile);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out?")) {
      db.logout();
      navigate("/admin");
    }
  };

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === "/dashboard")                   return "Dashboard Overview";
    if (path.includes("/destinations"))          return "Manage Destinations";
    if (path.includes("/packages"))              return "Manage Tour Packages";
    if (path.includes("/bookings"))              return "Manage Bookings";
    if (path.includes("/messages"))              return "Feedback Messages";
    if (path.includes("/settings"))              return "Account Settings";
    return "Admin Panel";
  };

  return (
    <header className="bg-white border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between sticky top-0 z-30 shadow-sm shadow-slate-100 gap-4">

      {/* ── Left: hamburger (mobile) + page title ──────────────────────── */}
      <div className="flex items-center gap-3 min-w-0">

        {/* Hamburger — only visible on mobile/tablet */}
        <button
          onClick={onMenuClick}
          className="lg:hidden flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors shrink-0"
          aria-label="Open navigation menu"
        >
          <FaBars size={16} />
        </button>

        <div className="min-w-0">
          <h1 className="text-base sm:text-xl font-bold text-slate-800 leading-tight truncate">
            {getPageTitle()}
          </h1>
          <p className="text-xs text-slate-400 font-semibold mt-0.5 hidden sm:block">
            Welcome back to your control center
          </p>
        </div>
      </div>

      {/* ── Right: notifications + profile ─────────────────────────────── */}
      <div className="flex items-center gap-3 sm:gap-4 shrink-0">

        {/* Notification bell */}
        <button className="relative text-slate-400 hover:text-slate-600 transition-colors p-2 rounded-full hover:bg-slate-50 cursor-pointer">
          <FaBell size={18} />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white" />
        </button>

        {/* Divider — hide on very small screens */}
        <div className="hidden sm:block w-px h-6 bg-slate-200" />

        {/* Profile dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen((o) => !o)}
            className="flex items-center gap-2 sm:gap-3 hover:bg-slate-50/80 p-1.5 sm:pr-3 rounded-2xl transition-all duration-300 border border-slate-100 hover:border-slate-200/50 cursor-pointer"
          >
            {/* Avatar */}
            {admin.avatar ? (
              <img
                src={admin.avatar}
                alt={admin.name}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl object-cover ring-2 ring-emerald-500/10"
              />
            ) : (
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm shrink-0">
                {admin.name.charAt(0)}
              </div>
            )}

            {/* Name + role — hidden on mobile */}
            <div className="text-left hidden md:block leading-none">
              <span className="block text-sm font-bold text-slate-700">{admin.name}</span>
              <span className="text-[10px] text-slate-400 font-semibold mt-0.5 block">
                Administrator
              </span>
            </div>

            <FaChevronDown
              size={11}
              className={`hidden sm:block text-slate-400 transition-transform duration-300 ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown menu */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-3 w-52 bg-white border border-slate-150 rounded-2xl shadow-xl py-2 z-50">
              {/* Profile summary */}
              <div className="px-4 py-3.5 border-b border-slate-100">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                  Logged In As
                </span>
                <span className="text-sm font-bold text-slate-800 truncate block mt-0.5">
                  {admin.name}
                </span>
                <span className="text-xs text-slate-500 truncate block">
                  {admin.email}
                </span>
              </div>

              <div className="p-1 space-y-0.5">
                <button
                  onClick={() => { setDropdownOpen(false); navigate("/dashboard/settings"); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-semibold rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors text-left cursor-pointer"
                >
                  <FaUser size={13} className="text-slate-400" /> My Profile
                </button>
                <button
                  onClick={() => { setDropdownOpen(false); navigate("/dashboard/settings"); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-semibold rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors text-left cursor-pointer"
                >
                  <FaCog size={13} className="text-slate-400" /> Settings
                </button>
              </div>

              <div className="border-t border-slate-100 my-1" />

              <div className="p-1">
                <button
                  onClick={() => { setDropdownOpen(false); handleLogout(); }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-semibold rounded-xl text-red-500 hover:text-white hover:bg-red-500 transition-colors text-left cursor-pointer"
                >
                  <FaSignOutAlt size={13} /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
