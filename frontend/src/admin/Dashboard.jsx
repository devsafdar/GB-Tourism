/**
 * Dashboard.jsx — Responsive admin dashboard
 *
 * Breakpoints:
 *   Mobile  (<sm)   → 1 column stat cards, booking cards stacked
 *   Tablet  (sm–lg) → 2 column stat cards, scrollable table
 *   Laptop  (lg–xl) → 4 column stat cards, chart + messages side-by-side
 *   Desktop (≥xl)   → same as laptop with more breathing room
 *
 * The bookings table is replaced by a card list on screens < md
 * to prevent horizontal overflow and tiny unreadable text.
 */

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaMapMarkedAlt,
  FaBoxOpen,
  FaClipboardList,
  FaEnvelope,
  FaArrowRight,
  FaCheckCircle,
  FaTimesCircle,
  FaDollarSign,
  FaCalendarAlt,
  FaUserAlt,
} from "react-icons/fa";
import { db } from "../utils/db";

// ─── Status badge ─────────────────────────────────────────────────────────────
const StatusBadge = ({ status }) => {
  const map = {
    Approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Cancelled: "bg-rose-50 text-rose-700 border-rose-200",
    Pending:  "bg-amber-50  text-amber-700  border-amber-200",
  };
  const dot = {
    Approved: "bg-emerald-500",
    Cancelled: "bg-rose-500",
    Pending:  "bg-amber-500 animate-pulse",
  };
  const cls   = map[status]  ?? map.Pending;
  const dotCls = dot[status] ?? dot.Pending;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${cls}`}>
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotCls}`} />
      {status}
    </span>
  );
};

// ─── Stat card ────────────────────────────────────────────────────────────────
const StatCard = ({ label, value, icon: Icon, iconBg, iconColor, hoverBg, hoverText }) => (
  <div className={`bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/60 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-300 flex items-center justify-between group`}>
    <div>
      <span className="block text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-wider">
        {label}
      </span>
      <span className="text-2xl sm:text-3xl font-extrabold text-slate-800 mt-1.5 block">
        {value}
      </span>
    </div>
    <div className={`${iconBg} ${iconColor} p-3.5 sm:p-4 rounded-2xl ${hoverBg} group-hover:text-white transition-all duration-300 shrink-0`}>
      <Icon size={20} />
    </div>
  </div>
);

// ─── Dashboard ────────────────────────────────────────────────────────────────
const Dashboard = () => {
  const [stats, setStats] = useState({
    destinations: 0,
    packages: 0,
    bookings: 0,
    messages: 0,
    revenue: 0,
  });
  const [recentBookings, setRecentBookings] = useState([]);
  const [recentMessages, setRecentMessages] = useState([]);

  const loadData = () => {
    const dests = db.getDestinations();
    const pkgs  = db.getPackages();
    const bks   = db.getBookings();
    const msgs  = db.getMessages();

    const rev = bks
      .filter((b) => b.status === "Approved")
      .reduce((sum, b) => sum + (Number(b.total_price) || 0), 0);

    setStats({
      destinations: dests.length,
      packages:     pkgs.length,
      bookings:     bks.length,
      messages:     msgs.length,
      revenue:      rev,
    });

    setRecentBookings(
      [...bks]
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .slice(0, 5)
    );
    setRecentMessages(
      [...msgs]
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .slice(0, 4)
    );
  };

  useEffect(() => { loadData(); }, []);

  const handleBookingAction = (id, status) => {
    db.updateBookingStatus(id, status);
    loadData();
  };

  // ── Stat cards config ──────────────────────────────────────────────────────
  const statCards = [
    {
      label:     "Destinations",
      value:     stats.destinations,
      icon:      FaMapMarkedAlt,
      iconBg:    "bg-emerald-50",
      iconColor: "text-emerald-600",
      hoverBg:   "group-hover:bg-emerald-600",
    },
    {
      label:     "Tour Packages",
      value:     stats.packages,
      icon:      FaBoxOpen,
      iconBg:    "bg-blue-50",
      iconColor: "text-blue-600",
      hoverBg:   "group-hover:bg-blue-600",
    },
    {
      label:     "Total Bookings",
      value:     stats.bookings,
      icon:      FaClipboardList,
      iconBg:    "bg-violet-50",
      iconColor: "text-violet-600",
      hoverBg:   "group-hover:bg-violet-600",
    },
    {
      label:     "Feedbacks",
      value:     stats.messages,
      icon:      FaEnvelope,
      iconBg:    "bg-amber-50",
      iconColor: "text-amber-600",
      hoverBg:   "group-hover:bg-amber-600",
    },
  ];

  // ──────────────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-6 sm:space-y-8">

      {/* ── Stat Cards ──────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </div>

      {/* ── Chart + Messages ────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">

        {/* Booking analytics chart */}
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/60 shadow-sm lg:col-span-2">

          {/* Chart header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-800">
                Booking Analytics
              </h3>
              <p className="text-xs text-slate-400 font-semibold mt-0.5">
                Historical booking performance overview
              </p>
            </div>
            <div className="sm:text-right">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Estimated Revenue
              </span>
              <span className="text-lg sm:text-xl font-extrabold text-emerald-600">
                ${stats.revenue.toLocaleString()} USD
              </span>
            </div>
          </div>

          {/* SVG Line Chart — fully fluid */}
          <div className="relative w-full bg-slate-50 rounded-2xl border border-slate-100 p-3 sm:p-4">
            {/* Horizontal grid lines */}
            <div className="absolute inset-x-4 top-4 bottom-10 flex flex-col justify-between pointer-events-none">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="w-full border-t border-slate-200/50" />
              ))}
            </div>

            <svg
              className="w-full z-10 overflow-visible"
              viewBox="0 0 500 160"
              preserveAspectRatio="none"
              style={{ height: "clamp(140px, 25vw, 220px)" }}
            >
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#10b981" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0"    />
                </linearGradient>
              </defs>

              {/* Vertical grid */}
              {[50, 150, 250, 350, 450].map((x) => (
                <line key={x} x1={x} y1="10" x2={x} y2="150" stroke="#f1f5f9" strokeWidth="2" />
              ))}

              {/* Area fill */}
              <path
                d="M 50 150 L 50 110 L 150 130 L 250 60 L 350 40 L 450 80 L 450 150 Z"
                fill="url(#chartGrad)"
              />

              {/* Line */}
              <path
                d="M 50 110 L 150 130 L 250 60 L 350 40 L 450 80"
                fill="none"
                stroke="#059669"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Dots */}
              {[[50, 110], [150, 130], [250, 60], [350, 40], [450, 80]].map(([cx, cy]) => (
                <circle
                  key={`${cx}-${cy}`}
                  cx={cx} cy={cy} r="5"
                  fill="#ffffff"
                  stroke="#059669"
                  strokeWidth="3"
                />
              ))}
            </svg>

            {/* Month labels */}
            <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 px-4 sm:px-6 uppercase tracking-wider mt-1">
              {["Apr", "May", "Jun", "Jul", "Aug"].map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Recent messages widget */}
        <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200/60 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-800">
                Recent Feedbacks
              </h3>
              <p className="text-xs text-slate-400 font-semibold mt-0.5">
                Inbox inquiries overview
              </p>
            </div>
            <Link
              to="/dashboard/messages"
              className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 hover:underline whitespace-nowrap"
            >
              View Inbox <FaArrowRight size={9} />
            </Link>
          </div>

          <div className="space-y-3 flex-1">
            {recentMessages.length === 0 ? (
              <p className="text-sm text-slate-400 italic text-center py-8">
                No messages received yet.
              </p>
            ) : (
              recentMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="p-3 bg-slate-50 hover:bg-slate-100/80 rounded-2xl border border-slate-100 flex flex-col gap-1.5 transition"
                >
                  <div className="flex justify-between items-center gap-2">
                    <span className="font-bold text-slate-700 text-xs truncate">
                      {msg.name}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400 shrink-0">
                      {new Date(msg.created_at).toLocaleDateString(undefined, {
                        month: "short",
                        day:   "numeric",
                      })}
                    </span>
                  </div>
                  <span className="font-bold text-slate-800 text-xs line-clamp-1">
                    {msg.subject}
                  </span>
                  <p className="text-slate-500 text-[11px] line-clamp-2 leading-relaxed">
                    {msg.message}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* ── Recent Bookings ──────────────────────────────────────────────── */}
      <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-5 sm:p-6">

        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-800">
              Recent Customer Bookings
            </h3>
            <p className="text-xs text-slate-400 font-semibold mt-0.5">
              Quick status management controls
            </p>
          </div>
          <Link
            to="/dashboard/bookings"
            className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 hover:underline self-start sm:self-auto"
          >
            View All <FaArrowRight size={9} />
          </Link>
        </div>

        {recentBookings.length === 0 ? (
          <p className="text-sm text-slate-400 italic text-center py-10">
            No bookings found yet.
          </p>
        ) : (
          <>
            {/* ── Desktop table (md and up) ──────────────────────────────── */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-bold text-xs uppercase tracking-wider">
                    <th className="pb-4 pl-4">Customer</th>
                    <th className="pb-4">Package</th>
                    <th className="pb-4">Date</th>
                    <th className="pb-4 text-center">People</th>
                    <th className="pb-4">Price</th>
                    <th className="pb-4 text-center">Status</th>
                    <th className="pb-4 text-right pr-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-sm">
                  {recentBookings.map((bk) => (
                    <tr
                      key={bk.id}
                      className="hover:bg-slate-50/50 transition-colors group"
                    >
                      <td className="py-4 pl-4">
                        <span className="font-bold text-slate-800 block truncate max-w-[140px]">
                          {bk.customer_name}
                        </span>
                        <span className="text-xs text-slate-400 truncate max-w-[140px] block">
                          {bk.customer_email}
                        </span>
                      </td>
                      <td className="py-4 font-semibold text-slate-700 max-w-[140px]">
                        <span className="truncate block">{bk.package_name}</span>
                      </td>
                      <td className="py-4 text-slate-500 font-medium whitespace-nowrap">
                        {new Date(bk.booking_date).toLocaleDateString(undefined, {
                          year:  "numeric",
                          month: "short",
                          day:   "numeric",
                        })}
                      </td>
                      <td className="py-4 text-center text-slate-600 font-semibold">
                        {bk.persons}
                      </td>
                      <td className="py-4 text-slate-800 font-extrabold whitespace-nowrap">
                        ${bk.total_price}
                      </td>
                      <td className="py-4 text-center">
                        <StatusBadge status={bk.status} />
                      </td>
                      <td className="py-4 text-right pr-4">
                        {bk.status === "Pending" ? (
                          <div className="flex gap-2 justify-end">
                            <button
                              onClick={() => handleBookingAction(bk.id, "Approved")}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition shadow shadow-emerald-600/10"
                            >
                              <FaCheckCircle size={11} /> Approve
                            </button>
                            <button
                              onClick={() => handleBookingAction(bk.id, "Cancelled")}
                              className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition shadow shadow-rose-600/10"
                            >
                              <FaTimesCircle size={11} /> Cancel
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400 italic font-medium">
                            Completed
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* ── Mobile cards (< md) ────────────────────────────────────── */}
            <div className="md:hidden space-y-4">
              {recentBookings.map((bk) => (
                <div
                  key={bk.id}
                  className="bg-slate-50 rounded-2xl border border-slate-100 p-4 flex flex-col gap-3"
                >
                  {/* Name + status */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-bold text-slate-800 text-sm truncate">
                        {bk.customer_name}
                      </p>
                      <p className="text-xs text-slate-400 truncate">
                        {bk.customer_email}
                      </p>
                    </div>
                    <StatusBadge status={bk.status} />
                  </div>

                  {/* Package */}
                  <div className="flex items-center gap-2 text-xs text-slate-600 font-semibold">
                    <FaBoxOpen className="text-slate-400 shrink-0" size={12} />
                    <span className="truncate">{bk.package_name}</span>
                  </div>

                  {/* Date + people + price */}
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="bg-white rounded-xl p-2.5 text-center border border-slate-100">
                      <FaCalendarAlt className="text-slate-400 mx-auto mb-1" size={11} />
                      <span className="font-semibold text-slate-600 block leading-tight">
                        {new Date(bk.booking_date).toLocaleDateString(undefined, {
                          month: "short",
                          day:   "numeric",
                        })}
                      </span>
                    </div>
                    <div className="bg-white rounded-xl p-2.5 text-center border border-slate-100">
                      <FaUserAlt className="text-slate-400 mx-auto mb-1" size={11} />
                      <span className="font-semibold text-slate-600 block">
                        {bk.persons} {bk.persons === 1 ? "Person" : "People"}
                      </span>
                    </div>
                    <div className="bg-white rounded-xl p-2.5 text-center border border-slate-100">
                      <FaDollarSign className="text-slate-400 mx-auto mb-1" size={11} />
                      <span className="font-extrabold text-slate-800 block">
                        ${bk.total_price}
                      </span>
                    </div>
                  </div>

                  {/* Action buttons */}
                  {bk.status === "Pending" && (
                    <div className="flex gap-2 pt-1">
                      <button
                        onClick={() => handleBookingAction(bk.id, "Approved")}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition"
                      >
                        <FaCheckCircle size={11} /> Approve
                      </button>
                      <button
                        onClick={() => handleBookingAction(bk.id, "Cancelled")}
                        className="flex-1 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition"
                      >
                        <FaTimesCircle size={11} /> Cancel
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
