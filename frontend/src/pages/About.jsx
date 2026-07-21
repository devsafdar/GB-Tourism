/**
 * About.jsx — About GB Tourism with full dark / light theme support.
 */

import {
  FaMountain,
  FaSnowflake,
  FaLeaf,
  FaSun,
  FaCloudRain,
  FaMapMarkedAlt,
  FaGlobeAsia,
} from "react-icons/fa";
import { useTheme } from "../contexts/ThemeContext";

export default function About() {
  const { isDark } = useTheme();

  const bg      = isDark ? "bg-slate-950"  : "bg-gradient-to-b from-white via-green-50 to-white";
  const card    = isDark ? "bg-slate-800 border-slate-700"  : "bg-white border-transparent";
  const heading = isDark ? "text-white"    : "text-gray-900";
  const sub     = isDark ? "text-slate-400": "text-gray-600";
  const badge   = isDark ? "bg-slate-700 text-slate-300" : "bg-white/80 text-gray-700";

  return (
    <section className={`${bg} py-16 lg:py-20 transition-colors duration-300`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* ── Section header ─────────────────────────────────────────────── */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-green-500 font-semibold tracking-[3px] uppercase text-xs sm:text-sm">
            About Gilgit Baltistan
          </span>
          <h2 className={`mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight ${heading}`}>
            Where Mountains Meet the
            <span className="text-green-500"> Sky</span>
          </h2>
          <p className={`mt-4 text-base sm:text-lg max-w-3xl mx-auto ${sub}`}>
            Discover the breathtaking beauty of Gilgit-Baltistan — Pakistan's
            northern paradise of majestic peaks, crystal lakes, and vibrant
            mountain culture.
          </p>
          <div className="w-20 h-1 bg-green-500 mx-auto mt-5 rounded-full" />
        </div>

        {/* ── Main content ───────────────────────────────────────────────── */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image */}
          <div className="overflow-hidden rounded-[30px] shadow-2xl ring-1 ring-white/10">
            <img
              src="https://images.unsplash.com/photo-1647202321110-0775232f6eae?q=80&w=880&auto=format&fit=crop"
              alt="Gilgit Baltistan"
              className="w-full h-[300px] md:h-[420px] lg:h-[520px] object-cover transition duration-700 hover:scale-110"
            />
          </div>

          {/* Text */}
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-5">
              <FaMountain className="text-green-500 text-3xl" />
              <h3 className={`text-2xl lg:text-3xl font-bold ${heading}`}>
                The Land of Majestic Mountains
              </h3>
            </div>

            <p className={`leading-8 text-sm sm:text-base ${sub}`}>
              Gilgit-Baltistan is Pakistan's northernmost region, famous for its
              towering mountains, turquoise lakes, glaciers, valleys, and rich
              cultural heritage. It is home to five of the world's fourteen
              peaks above 8,000 meters, including the legendary K2.
            </p>

            <p className={`mt-5 leading-8 text-sm sm:text-base ${sub}`}>
              From the blossom-filled valleys of spring to the snow-covered
              peaks of winter, every season offers a unique and unforgettable
              experience for trekkers, photographers, climbers, and nature
              lovers.
            </p>

            {/* Feature badges */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Home to K2 and five 8,000 m peaks",
                "Crystal-clear lakes and glaciers",
                "Rich Balti, Shina & Burusho culture",
                "Four beautiful seasons",
              ].map((item) => (
                <div
                  key={item}
                  className={`flex items-start gap-2 rounded-xl p-3 shadow-sm border ${badge} ${
                    isDark ? "border-slate-700" : "border-transparent"
                  }`}
                >
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500 mt-2 shrink-0" />
                  <p className={`text-sm font-medium ${isDark ? "text-slate-300" : "text-gray-700"}`}>
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Statistics ─────────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {[
            { icon: <FaMountain />,     value: "5",        label: "Peaks Above 8,000 m" },
            { icon: <FaMapMarkedAlt />, value: "100+",     label: "Beautiful Valleys"   },
            { icon: <FaSnowflake />,    value: "4",        label: "Unique Seasons"      },
            { icon: <FaGlobeAsia />,    value: "1000s",    label: "Visitors Every Year" },
          ].map((stat) => (
            <div
              key={stat.label}
              className={`rounded-2xl p-5 text-center shadow-md hover:shadow-xl border transition-all duration-300 ${card}`}
            >
              <div className="text-green-500 text-4xl mx-auto mb-3 flex justify-center">
                {stat.icon}
              </div>
              <h4 className={`text-2xl font-bold ${heading}`}>{stat.value}</h4>
              <p className={`text-sm mt-1 ${sub}`}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* ── Seasons ────────────────────────────────────────────────────── */}
        <div className="mt-16">
          <h3 className={`text-center text-2xl lg:text-3xl font-bold mb-10 ${heading}`}>
            Experience Every Season
          </h3>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: <FaLeaf className="text-green-500" />,
                title: "Spring",
                text: "Cherry and apricot blossoms paint the valleys with vibrant colors.",
              },
              {
                icon: <FaSun className="text-yellow-500" />,
                title: "Summer",
                text: "Ideal weather for trekking, camping, lakes, and mountain adventures.",
              },
              {
                icon: <FaCloudRain className="text-orange-500" />,
                title: "Autumn",
                text: "Golden forests and colorful valleys create unforgettable scenery.",
              },
              {
                icon: <FaSnowflake className="text-blue-500" />,
                title: "Winter",
                text: "Snow-covered peaks and peaceful valleys become a winter wonderland.",
              },
            ].map((season) => (
              <div
                key={season.title}
                className={`rounded-2xl p-5 text-center border hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 ${card} ${
                  isDark ? "" : "hover:border-green-200"
                }`}
              >
                <div className="text-5xl mx-auto mb-5 flex justify-center">
                  {season.icon}
                </div>
                <h4 className={`font-bold text-lg ${heading}`}>{season.title}</h4>
                <p className={`text-sm mt-2 ${sub}`}>{season.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
