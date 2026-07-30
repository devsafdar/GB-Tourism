import { NavLink, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaMapMarkedAlt,
  FaBoxOpen,
  FaClipboardList,
  FaEnvelope,
  FaCog,
  FaSignOutAlt,
  FaMountain,
  FaTimes,
} from "react-icons/fa";
import { db } from "../../utils/db";

const Sidebar = ({ open, onClose }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out?")) {
      db.logout();
      navigate("/admin");
    }
  };

  // Close sidebar on mobile when a link is clicked
  const handleNavClick = () => {
    if (onClose) onClose();
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3.5 px-6 py-4 text-sm font-semibold transition-all duration-300 border-l-4 ${
      isActive
        ? "bg-slate-900/40 text-emerald-400 border-emerald-500"
        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border-transparent"
    }`;

  return (
    // <aside
    //   className={`
    //     fixed top-0 left-0 z-40 h-full w-64
    //     bg-slate-950 text-slate-100 flex flex-col border-r border-slate-900
    //     transform transition-transform duration-300 ease-in-out
    //     ${open ? "translate-x-0" : "-translate-x-full"}
    //     lg:static lg:translate-x-0 lg:z-auto lg:h-auto lg:min-h-screen
    //   `}
    // >
    <aside
      className={`
    fixed top-0 left-0 z-40 h-screen w-64
    bg-slate-950 text-slate-100 flex flex-col border-r border-slate-900
    transform transition-transform duration-300 ease-in-out
    ${open ? "translate-x-0" : "-translate-x-full"}
    lg:translate-x-0
  `}
    >
      {/* ── Brand Header ──────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-3 px-6 py-7 border-b border-slate-900">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-green-600 to-emerald-500 text-white p-2.5 rounded-xl shadow-lg shadow-green-500/10 shrink-0">
            <FaMountain size={20} />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-wide text-white leading-none">
              GB TOURISM
            </h1>
            <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest mt-1 block">
              Management Panel
            </span>
          </div>
        </div>

        {/* Close button — mobile only */}
        <button
          onClick={onClose}
          className="lg:hidden text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
          aria-label="Close sidebar"
        >
          <FaTimes size={16} />
        </button>
      </div>

      {/* ── Navigation ────────────────────────────────────────────────────── */}
      <nav className="flex-1 py-6 flex flex-col justify-between overflow-y-auto">
        <div className="space-y-1">
          <NavLink
            to="/dashboard"
            end
            className={navLinkClass}
            onClick={handleNavClick}
          >
            <FaTachometerAlt size={16} /> Dashboard
          </NavLink>
          <NavLink
            to="/dashboard/destinations"
            className={navLinkClass}
            onClick={handleNavClick}
          >
            <FaMapMarkedAlt size={16} /> Destinations
          </NavLink>
          <NavLink
            to="/dashboard/packages"
            className={navLinkClass}
            onClick={handleNavClick}
          >
            <FaBoxOpen size={16} /> Packages
          </NavLink>
          <NavLink
            to="/dashboard/bookings"
            className={navLinkClass}
            onClick={handleNavClick}
          >
            <FaClipboardList size={16} /> Bookings
          </NavLink>
          <NavLink
            to="/dashboard/messages"
            className={navLinkClass}
            onClick={handleNavClick}
          >
            <FaEnvelope size={16} /> Messages
          </NavLink>
          <NavLink
            to="/dashboard/settings"
            className={navLinkClass}
            onClick={handleNavClick}
          >
            <FaCog size={16} /> Settings
          </NavLink>
        </div>

        {/* Logout */}
        <div className="px-4 mt-6">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3.5 text-sm font-semibold rounded-xl text-red-400 hover:text-white hover:bg-red-950/40 border border-transparent hover:border-red-900/30 transition-all duration-300 cursor-pointer"
          >
            <FaSignOutAlt size={16} />
            Sign Out
          </button>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
