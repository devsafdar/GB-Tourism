/**
 * PublicLayout.jsx
 * Wraps all public-facing pages with the Navbar.
 * The ThemeProvider lives in main.jsx so dark-mode classes
 * are applied to <html> regardless of which layout is active.
 */

import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function PublicLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
