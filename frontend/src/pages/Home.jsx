/**
 * Home.jsx — Hero page with full dark / light theme support.
 */

import { Link } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";

export default function Home() {
  const { isDark } = useTheme();

  return (
    <div className={`transition-colors duration-300 ${isDark ? "bg-slate-950" : "bg-white"}`}>

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1800&q=80')",
        }}
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/75" />

        {/* Content */}
        <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <p className="mb-6 uppercase tracking-[8px] text-yellow-400 text-sm font-semibold">
            Welcome to Northern Pakistan
          </p>

          <h1 className="max-w-5xl text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.15]">
            Discover the Beauty of
            <span className="mt-2 block bg-gradient-to-r from-yellow-300 via-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Gilgit Baltistan
            </span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg md:text-xl text-gray-200 leading-9">
            Journey through majestic mountains, turquoise lakes, breathtaking
            valleys, historic forts, and unforgettable adventures. Experience
            the untouched beauty and warm hospitality of Northern Pakistan.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link
              to="/packages"
              className="rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 px-8 py-4 font-bold text-black shadow-lg hover:from-yellow-300 hover:to-orange-300 hover:scale-105 transition-all duration-300"
            >
              Explore Packages
            </Link>
            <Link
              to="/bookings"
              className="rounded-full border-2 border-white px-8 py-4 font-semibold text-white hover:bg-white hover:text-black transition-all duration-300"
            >
              Book a Tour
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why GB Tourism ──────────────────────────────────────────────────── */}
      <section
        className={`py-20 transition-colors duration-300 ${
          isDark ? "bg-slate-900" : "bg-slate-50"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span
              className={`text-xs font-bold uppercase tracking-widest ${
                isDark ? "text-blue-400" : "text-blue-600"
              }`}
            >
              Why Choose Us
            </span>
            <h2
              className={`mt-2 text-3xl md:text-4xl font-extrabold ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              Your Adventure Starts Here
            </h2>
            <div className="mt-4 w-16 h-1 bg-blue-600 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { emoji: "🏔️", title: "Iconic Mountains",   text: "Five of the world's 8,000 m peaks including mighty K2." },
              { emoji: "🛡️", title: "Trusted Guides",     text: "Certified local experts with 10+ years of experience." },
              { emoji: "✈️", title: "Custom Packages",    text: "Tailored itineraries for solo, family, and group tours." },
              { emoji: "🌟", title: "5-Star Experience",  text: "Comfortable stays, gourmet food, and seamless travel." },
            ].map((card) => (
              <div
                key={card.title}
                className={`rounded-3xl p-6 text-center border hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 ${
                  isDark
                    ? "bg-slate-800 border-slate-700 hover:border-blue-700"
                    : "bg-white border-slate-200 hover:border-blue-200"
                }`}
              >
                <span className="text-5xl">{card.emoji}</span>
                <h3
                  className={`mt-4 font-bold text-lg ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}
                >
                  {card.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Call-to-action banner ────────────────────────────────────────────── */}
      <section
        className={`py-16 transition-colors duration-300 ${
          isDark ? "bg-slate-950" : "bg-white"
        }`}
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2
            className={`text-3xl md:text-4xl font-extrabold ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Ready for Your Dream Trip?
          </h2>
          <p
            className={`mt-4 text-base leading-relaxed max-w-2xl mx-auto ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Fill out our simple booking form and our team will craft a
            personalised itinerary just for you.
          </p>
          <Link
            to="/bookings"
            className="mt-8 inline-block rounded-full bg-gradient-to-r from-blue-600 to-blue-500 px-10 py-4 font-bold text-white shadow-lg shadow-blue-600/25 hover:from-blue-700 hover:to-blue-600 hover:scale-105 transition-all duration-300"
          >
            Book Now — It's Free
          </Link>
        </div>
      </section>
    </div>
  );
}
