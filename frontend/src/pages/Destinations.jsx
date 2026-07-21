import { useState, useEffect } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { IoCloseCircle } from "react-icons/io5";
import { db } from "../utils/db";
import { useTheme } from "../contexts/ThemeContext";

export default function Destinations() {
  const { isDark } = useTheme();
  const [destinations, setDestinations] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const VISIBLE = 4;

  useEffect(() => {
    setDestinations(db.getDestinations());
  }, []);

  const visible = showAll ? destinations : destinations.slice(0, VISIBLE);

  const bg = isDark ? "bg-slate-950" : "bg-slate-50";
  const card = isDark
    ? "bg-slate-800 border-slate-700 hover:border-emerald-600"
    : "bg-white border-slate-200/50";
  const heading = isDark ? "text-white" : "text-slate-900";
  const sub = isDark ? "text-slate-400" : "text-slate-500";

  return (
    <section
      className={`${bg} min-h-screen pb-16 transition-colors duration-300`}
    >
      {/* ── Hero Banner ────────────────────────────────────────────────────── */}
      <div
        className="relative h-[45vh] md:h-[55vh] bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            "url('https://lh3.googleusercontent.com/gps-cs-s/AHRPTWk_GvpjfrixgZe3gQfIePSiiGTyBzqfTsrHMEFo0vdwFV_ESe1NnnBXTM66pKAfrd3WO43Wxyp4-GpiI0DOBMd9XDBV8BWcFunWOFLhE0mP7XqcCzedtqAHq9r7mxgUcC4KO4C39w=s1360-w1360-h1020-rw')",
        }}
      >
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[1px]" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center text-white">
          <span className="text-emerald-400 font-bold uppercase tracking-widest text-xs md:text-sm">
            Gateway to Paradise
          </span>
          <h1 className="text-4xl md:text-6xl font-black mt-3 leading-tight drop-shadow-md">
            Explore Destinations
          </h1>
          <p className="mt-4 max-w-xl mx-auto text-slate-200 text-sm md:text-base leading-relaxed">
            Discover breathtaking valleys, cold deserts, crystal-clear lakes,
            majestic mountains, and unforgettable adventures across
            Gilgit-Baltistan.
          </p>
        </div>
      </div>

      {/* ── Cards ──────────────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <span className="text-emerald-500 font-bold uppercase tracking-widest text-xs">
            Handpicked Valley Gems
          </span>
          <h2 className={`text-3xl md:text-4xl font-extrabold mt-2 ${heading}`}>
            Popular Destinations
          </h2>
          <p
            className={`mt-3 max-w-2xl mx-auto text-sm leading-relaxed ${sub}`}
          >
            Every destination has its own cultural heritage, majestic
            landscapes, and unforgettable experiences waiting for you.
          </p>
          <div className="w-16 h-1 bg-emerald-500 mx-auto mt-5 rounded-full" />
        </div>

        {destinations.length === 0 ? (
          <p className={`text-center italic py-12 ${sub}`}>
            No destinations found. Please check back later!
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {visible.map((item) => (
              <div
                key={item.id}
                className={`rounded-3xl overflow-hidden border shadow-sm hover:shadow-2xl hover:scale-[1.02] transition-all duration-500 group flex flex-col ${card}`}
              >
                {/* Image */}
                <div className="overflow-hidden h-60 bg-slate-200 dark:bg-slate-700 relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src =
                        "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWk_GvpjfrixgZe3gQfIePSiiGTyBzqfTsrHMEFo0vdwFV_ESe1NnnBXTM66pKAfrd3WO43Wxyp4-GpiI0DOBMd9XDBV8BWcFunWOFLhE0mP7XqcCzedtqAHq9r7mxgUcC4KO4C39w=s1360-w1360-h1020-rw";
                    }}
                  />
                  <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white text-[10px] font-black tracking-widest uppercase py-1 px-3.5 rounded-full border border-white/10 flex items-center gap-1">
                    <FaMapMarkerAlt className="text-emerald-400" />
                    {item.location?.split(",")[0]}
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3
                    className={`text-lg font-extrabold mb-2.5 group-hover:text-emerald-500 transition-colors ${heading}`}
                  >
                    {item.name}
                  </h3>
                  <p className={`text-xs leading-relaxed line-clamp-4 ${sub}`}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Show more / less */}
        {destinations.length > VISIBLE && (
          <div className="text-center mt-16">
            {!showAll ? (
              <button
                onClick={() => setShowAll(true)}
                className="px-8 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] text-sm"
              >
                View All Destinations
              </button>
            ) : (
              <button
                onClick={() => setShowAll(false)}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] text-sm"
              >
                <IoCloseCircle size={18} />
                Show Less
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
