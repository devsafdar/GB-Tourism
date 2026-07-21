/**
 * AdminLayout.jsx
 * Responsive shell for the admin panel.
 *
 * Breakpoints:
 *   Mobile  (<lg)  → sidebar is a slide-in drawer toggled by hamburger in Topbar
 *   Desktop (≥lg)  → sidebar is always visible on the left
 *
 * The `sidebarOpen` state lives here and is passed as props so both
 * Topbar (toggle button) and Sidebar (close-on-link-click) can control it.
 */

import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../admin/components/Sidebar";
import Topbar  from "../admin/components/Topbar";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-100">

      {/* ── Mobile backdrop ──────────────────────────────────────────────── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar ──────────────────────────────────────────────────────── */}
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* ── Main area ────────────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col min-w-0">

        {/* Topbar */}
        <Topbar onMenuClick={() => setSidebarOpen((o) => !o)} />

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
