import React, { useState } from "react";
import {
  FaMapMarkerAlt,
  FaGlobeAsia,
  FaMountain,
  FaUsers,
  FaLanguage,
  FaCloudSun,
} from "react-icons/fa";

const facts = [
  {
    icon: <FaMapMarkerAlt />,
    title: "Location",
    value: "Northern Pakistan",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: <FaGlobeAsia />,
    title: "Borders",
    value: "China, India & Afghanistan",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: <FaMountain />,
    title: "Highest Peak",
    value: "K2 (8,611 m)",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: <FaUsers />,
    title: "Population",
    value: "~2 Million",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: <FaLanguage />,
    title: "Languages",
    value: "Shina, Balti, Burushaski, Wakhi, Khowar",
    color: "from-indigo-500 to-violet-500",
  },
  {
    icon: <FaCloudSun />,
    title: "Best Time",
    value: "April – October",
    color: "from-yellow-400 to-orange-500",
  },
];
const About = () => {
  const [showMore, setShowMore] = useState(false);

  const text = `Gilgit-Baltistan is one of the most beautiful regions of Pakistan. It is famous for its high mountains, green valleys, clear rivers, and peaceful villages. Many visitors come here every year to enjoy nature and fresh air. The region is home to five of the world's highest mountains, including K2. Beautiful places like Hunza, Skardu, Fairy Meadows, Attabad Lake, and Deosai National Park attract tourists from around the world. The people of Gilgit-Baltistan are friendly, welcoming, and rich in culture. Every season has its own beauty. Spring brings colorful flowers, summer offers pleasant weather, autumn covers the valleys with golden leaves, and winter turns the mountains into a snowy paradise. Visitors can enjoy hiking, trekking, camping, boating, photography, and delicious local food while creating unforgettable memories.
            Gilgit-Baltistan is located in the northernmost region of Pakistan
            and is known as the gateway to some of the world's highest mountain
            ranges. It shares international borders with China, Afghanistan, and
            India, making it an important geographical and strategic region. The
            literacy rate is estimated to be around 60%, while approximately 40%
            of the population still has limited access to education,
            particularly in remote areas. The region's economy is primarily
            supported by tourism, agriculture, livestock farming, government
            employment, trade, handicrafts, and small businesses. With its
            unique culture, welcoming communities, and spectacular natural
            beauty, Gilgit-Baltistan continues to attract thousands of local and
            international visitors every year.
          `;

  return (
    <>
      {/* Hero Section */}
      <div
        className="relative h-[250px] w-full overflow-hidden  bg-cover bg-center flex items-center md:h-[52vh] md:rounded-none"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center text-white">
          <h2 className="text-4xl md:text-6xl font-black leading-tight drop-shadow-lg">
            About Gilgit-Baltistan
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-slate-200 text-sm md:text-base leading-relaxed">
            Discover the history, breathtaking landscapes, vibrant culture, and
            unforgettable experiences that make Gilgit-Baltistan one of the
            world's most extraordinary travel destinations.
          </p>
        </div>
      </div>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-0 py-0">
        <div className=" bg-white dark:bg-slate-900 shadow-xl p-8 md:p-12 border border-slate-200 dark:border-slate-700">
          <p
            className={`mt-8 text-lg leading-9 text-slate-600 dark:text-slate-300 transition-all duration-500 ${
              showMore ? "" : "line-clamp-3"
            }`}
          >
            {text}
          </p>

          <div className="mt-8 text-center">
            <button
              onClick={() => setShowMore(!showMore)}
              className="rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-8 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              {showMore ? "See Less" : "See More"}
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-slate-900 via-slate-950 to-black">
        <div className="max-w-7xl mx-auto px-6">
          {/* Heading */}
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-white">Quick Facts</h2>

            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
              Explore some interesting facts about Gilgit-Baltistan at a glance.
            </p>
          </div>

          {/* Cards */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {facts.map((fact, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg p-8 transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-2xl hover:shadow-cyan-500/20"
              >
                {/* Background Circle */}
                <div
                  className={`absolute -top-10 -right-10 h-32 w-32 rounded-full bg-gradient-to-r ${fact.color} opacity-20 blur-3xl`}
                />

                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${fact.color} flex items-center justify-center text-white text-3xl shadow-lg`}
                >
                  {fact.icon}
                </div>

                {/* Title */}
                <h3 className="mt-6 text-xl font-semibold text-white">
                  {fact.title}
                </h3>

                {/* Value */}
                <p className="mt-3 text-slate-300 leading-relaxed">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
