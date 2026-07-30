// Page404.jsx
import { Link } from "react-router-dom";
import {
  FaHome,
  FaMountain,
  FaCompass,
  FaExclamationTriangle,
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function Page404() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50 dark:bg-slate-950 px-4 py-6">
      {/* Background Blur */}
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl animate-pulse"></div>
      <div className="absolute top-1/3 right-20 h-32 w-32 rounded-full bg-emerald-400/20 blur-2xl"></div>

      {/* Floating Icons */}
      <FaMountain className="absolute top-10 left-10 text-cyan-300 text-5xl opacity-20 animate-bounce" />
      <FaCompass className="absolute bottom-10 right-16 text-sky-400 text-4xl opacity-20 animate-spin slow-spin" />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-2xl w-full rounded-2xl border border-white/30 dark:border-slate-700 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl shadow-2xl overflow-hidden"
      >
        {/* Top Gradient */}
        <div className="h-2 bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-500"></div>

        <div className="px-6 py-8 text-center">
          {/* Icon */}
          <motion.div
            animate={{
              rotate: [0, -10, 10, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 shadow-xl mb-3"
          >
            <FaExclamationTriangle className="text-white text-2xl" />
          </motion.div>

          {/* 404 */}
          <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-cyan-500 via-blue-600 to-emerald-500 bg-clip-text text-transparent">
            404
          </h1>

          {/* Heading */}
          <h2 className="mt-2 text-xl md:text-2xl font-bold text-slate-800 dark:text-white">
            Oops! Page Not Found
          </h2>

          {/* Description */}
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300 max-w-md mx-auto">
            The page you're looking for doesn't exist or may have been moved.
            Let's guide you back to explore the breathtaking beauty of
            Gilgit-Baltistan.
          </p>

          {/* Buttons */}
          <div className="mt-5 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2.5 text-white text-sm font-semibold shadow-lg transition duration-300 hover:scale-105 hover:shadow-cyan-500/40"
            >
              <FaHome />
              Back to Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="rounded-xl border border-slate-300 dark:border-slate-700 px-6 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 transition duration-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Go Back
            </button>
          </div>

          {/* Divider */}
          <div className="my-5 flex items-center justify-center">
            <div className="h-px w-16 bg-slate-300 dark:bg-slate-700"></div>
            <div className="mx-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 p-2">
              <FaMountain className="text-white text-base" />
            </div>
            <div className="h-px w-16 bg-slate-300 dark:bg-slate-700"></div>
          </div>

          {/* Footer Text */}
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Lost in the mountains? No worries — every great journey starts with
            finding the right path.
          </p>
        </div>
      </motion.div>

      {/* Custom Animation */}
      <style>{`
        .slow-spin {
          animation: spin 10s linear infinite;
        }
      `}</style>
    </div>
  );
}
