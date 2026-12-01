/**
 * Navbar.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Sticky responsive navbar with:
 *   • Full navigation links (Home, About, Destinations, Packages, Contact,
 *     Bookings, Admin)
 *   • Light / Dark theme toggle (sun / moon icon)
 *   • Mobile hamburger menu with slide-down drawer
 *   • Smooth transitions on all interactive elements
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaMountain, FaSun, FaMoon, FaBars, FaTimes } from "react-icons/fa";
import { useTheme } from "../contexts/ThemeContext";

// ─── nav items ──────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { to: "/",            label: "Home",         end: true },
  { to: "/about",       label: "About"         },
  { to: "/destinations",label: "Destinations"  },
  { to: "/packages",    label: "Packages"      },
  { to: "/contact",     label: "Contact"       },
  { to: "/bookings",    label: "Bookings"      },
  { to: "/admin",       label: "Admin"         },
];

function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  // ── active / inactive link classes ──────────────────────────────────────
  const linkClass = ({ isActive }) =>
    `whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
      isActive
        ? "bg-blue-600 text-white shadow-md"
        : isDark
          ? "text-slate-300 hover:bg-slate-700 hover:text-white"
          : "text-slate-700 hover:bg-blue-50 hover:text-blue-600"
    }`;

  // mobile variant — full-width rows
  const mobileLinkClass = ({ isActive }) =>
    `block w-full px-5 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
      isActive
        ? "bg-blue-600 text-white"
        : isDark
          ? "text-slate-300 hover:bg-slate-700 hover:text-white"
          : "text-slate-700 hover:bg-blue-50 hover:text-blue-600"
    }`;

  return (
    <nav
      className={`sticky top-0 z-50 w-full border-b backdrop-blur-md shadow-sm transition-colors duration-300 ${
        isDark
          ? "bg-slate-900/90 border-slate-700"
          : "bg-white/90 border-slate-200"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">

        {/* ── Logo ──────────────────────────────────────────────────────── */}
        <NavLink
          to="/"
          className="flex flex-shrink-0 items-center gap-3 whitespace-nowrap"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md">
            <FaMountain className="text-2xl" />
          </div>
          <div className="leading-tight">
            <h1
              className={`text-xl font-bold transition-colors duration-300 ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              SHARAZI TRAVELLER
            </h1>
            <p
              className={`text-xs font-medium tracking-wide transition-colors duration-300 ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              Gilgit Baltistan
            </p>
          </div>
        </NavLink>

        {/* ── Desktop Nav ───────────────────────────────────────────────── */}
        <div className="hidden lg:flex items-center gap-4">
          <div
            className={`flex flex-nowrap items-center gap-1 rounded-full border px-4 py-2 shadow-sm transition-colors duration-300 ${
              isDark
                ? "border-slate-700 bg-slate-800"
                : "border-slate-200 bg-white"
            }`}
          >
            {NAV_LINKS.map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end} className={linkClass}>
                {label}
              </NavLink>
            ))}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-sm transition-all duration-300 hover:scale-110 ${
              isDark
                ? "border-slate-600 bg-slate-800 text-yellow-400 hover:bg-slate-700"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {isDark ? <FaSun className="text-lg" /> : <FaMoon className="text-lg" />}
          </button>
        </div>

        {/* ── Mobile: theme toggle + hamburger ─────────────────────────── */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
              isDark
                ? "border-slate-600 bg-slate-800 text-yellow-400"
                : "border-slate-200 bg-white text-slate-600"
            }`}
          >
            {isDark ? <FaSun className="text-base" /> : <FaMoon className="text-base" />}
          </button>

          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-300 ${
              isDark
                ? "border-slate-600 bg-slate-800 text-white"
                : "border-slate-200 bg-white text-slate-700"
            }`}
          >
            {mobileOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* ── Mobile Drawer ─────────────────────────────────────────────────── */}
      {mobileOpen && (
        <div
          className={`lg:hidden border-t px-4 pb-5 pt-3 transition-colors duration-300 ${
            isDark
              ? "border-slate-700 bg-slate-900"
              : "border-slate-100 bg-white"
          }`}
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={mobileLinkClass}
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
