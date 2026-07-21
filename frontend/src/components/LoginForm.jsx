/**
 * LoginForm.jsx — Admin login form with full dark / light theme support.
 */

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaMountain,
  FaLock,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { db } from "../utils/db";
import { useTheme } from "../contexts/ThemeContext";

export default function LoginForm() {
  const navigate = useNavigate();
  const { isDark } = useTheme();

  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd]   = useState(false);
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  useEffect(() => {
    if (db.isAuthenticated()) navigate("/dashboard");
  }, [navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      const result = db.login(email, password);
      setLoading(false);
      if (result.success) {
        navigate("/dashboard");
      } else {
        setError(result.message || "Invalid email or password.");
      }
    }, 600);
  };

  const cardCls = isDark
    ? "bg-slate-900/80 border-slate-700/50"
    : "bg-white/80 border-slate-200/50";

  const inputCls = isDark
    ? "border-slate-600 bg-slate-800 text-white placeholder:text-slate-500 focus:border-green-500 focus:ring-green-500/10"
    : "border-slate-200 bg-slate-50/50 text-slate-900 focus:border-green-600 focus:ring-green-600/10";

  const labelCls = isDark ? "text-slate-300" : "text-slate-700";
  const subCls   = isDark ? "text-slate-400"  : "text-slate-500";

  return (
    <div
      className={`w-full max-w-md backdrop-blur-xl border rounded-3xl shadow-2xl p-8 transition-all duration-300 ${cardCls}`}
    >
      {/* Logo */}
      <div className="flex flex-col items-center mb-8">
        <div className="bg-gradient-to-tr from-green-600 to-emerald-500 text-white p-4 rounded-2xl shadow-lg shadow-green-500/20 hover:scale-105 transition-transform duration-300">
          <FaMountain size={32} />
        </div>

        <h2
          className={`text-3xl font-extrabold mt-5 bg-gradient-to-r bg-clip-text text-transparent ${
            isDark
              ? "from-white via-emerald-300 to-green-400"
              : "from-slate-900 via-emerald-800 to-green-900"
          }`}
        >
          Admin Gateway
        </h2>

        <p className={`mt-2 text-center text-sm font-medium ${subCls}`}>
          Sign in to manage the GB Tourism platform
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 text-red-700 dark:text-red-400 text-sm font-semibold animate-pulse flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-600 shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-6">
        {/* Email */}
        <div>
          <label className={`block font-semibold mb-2 text-sm ${labelCls}`}>
            Email Address
          </label>
          <div className="relative group">
            <FaEnvelope
              className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
                isDark ? "text-slate-500 group-focus-within:text-green-400" : "text-slate-400 group-focus-within:text-green-600"
              }`}
            />
            <input
              type="email"
              placeholder="admin@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full border rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:ring-4 transition-all ${inputCls}`}
              required
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className={`block font-semibold mb-2 text-sm ${labelCls}`}>
            Password
          </label>
          <div className="relative group">
            <FaLock
              className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
                isDark ? "text-slate-500 group-focus-within:text-green-400" : "text-slate-400 group-focus-within:text-green-600"
              }`}
            />
            <input
              type={showPwd ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full border rounded-2xl py-3.5 pl-12 pr-12 outline-none focus:ring-4 transition-all ${inputCls}`}
              required
            />
            <button
              type="button"
              onClick={() => setShowPwd((s) => !s)}
              className={`absolute right-4 top-1/2 -translate-y-1/2 transition-colors ${
                isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              {showPwd ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
            </button>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-green-700 to-emerald-600 hover:from-green-800 hover:to-emerald-700 text-white py-3.5 rounded-2xl font-bold transition duration-300 shadow-lg shadow-green-700/20 hover:shadow-xl hover:shadow-green-700/30 disabled:opacity-75 flex justify-center items-center gap-2"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            "Authenticate"
          )}
        </button>
      </form>

      {/* Demo credentials */}
      <div
        className={`mt-8 p-5 rounded-2xl text-xs relative overflow-hidden border ${
          isDark
            ? "bg-emerald-900/20 border-emerald-800 text-slate-400"
            : "bg-emerald-50/50 border-emerald-100 text-slate-600"
        }`}
      >
        <div className="absolute right-0 top-0 w-24 h-24 bg-emerald-200/20 rounded-full blur-2xl pointer-events-none" />
        <p
          className={`font-bold mb-2 flex items-center gap-1.5 ${
            isDark ? "text-emerald-400" : "text-emerald-800"
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Demo Access Credentials
        </p>
        <div className={`flex flex-col gap-1 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
          <p>
            Email:{" "}
            <span className={`font-semibold ${isDark ? "text-slate-200" : "text-slate-800"}`}>
              admin@gmail.com
            </span>
          </p>
          <p>
            Password:{" "}
            <span className={`font-semibold ${isDark ? "text-slate-200" : "text-slate-800"}`}>
              123456
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
