/**
 * App.jsx — Root router configuration for GB Tourism.
 */

import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

import PublicLayout  from "./layouts/PublicLayout";
import AdminLayout   from "./layouts/AdminLayout";

// Public Pages
import Home         from "./pages/Home";
import About        from "./pages/About";
import Destinations from "./pages/Destinations";
import Packages     from "./pages/Packages";
import Contact      from "./pages/Contact";
import Bookings     from "./pages/Bookings";
import Admin        from "./pages/Admin";

// Admin Pages
import Dashboard            from "./admin/Dashboard";
import DestinationManagement from "./admin/DestinationManagement";
import PackageManagement    from "./admin/PackageManagement";
import BookingManagement    from "./admin/BookingManagement";
import MessageManagement    from "./admin/MessageManagement";
import Settings             from "./admin/Settings";

function App() {
  return (
    <Routes>
      {/* ── Public Routes ─────────────────────────────────────────────── */}
      <Route element={<PublicLayout />}>
        <Route path="/"             element={<Home />}         />
        <Route path="/about"        element={<About />}        />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/packages"     element={<Packages />}     />
        <Route path="/contact"      element={<Contact />}      />
        <Route path="/bookings"     element={<Bookings />}     />
      </Route>

      {/* ── Admin Login ───────────────────────────────────────────────── */}
      <Route path="/admin" element={<Admin />} />

      {/* ── Admin Dashboard (Protected) ───────────────────────────────── */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index                 element={<Dashboard />}             />
        <Route path="destinations"   element={<DestinationManagement />} />
        <Route path="packages"       element={<PackageManagement />}     />
        <Route path="bookings"       element={<BookingManagement />}     />
        <Route path="messages"       element={<MessageManagement />}     />
        <Route path="settings"       element={<Settings />}              />
      </Route>

      {/* ── Catch-all ─────────────────────────────────────────────────── */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
