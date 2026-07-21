/**
 * Admin.jsx — Admin login page with full dark / light theme support.
 */

import LoginForm from "../components/LoginForm";
import { useTheme } from "../contexts/ThemeContext";

export default function Admin() {
  const { isDark } = useTheme();

  return (
    <div
      className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
        isDark
          ? "bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800"
          : "bg-gradient-to-br from-blue-100 via-white to-indigo-100"
      }`}
    >
      <LoginForm />
    </div>
  );
}
