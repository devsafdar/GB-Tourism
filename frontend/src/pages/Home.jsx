import { Link } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";

import { useState } from "react";

export default function Home() {
  const { isDark } = useTheme();

  const [expandedCards, setExpandedCards] = useState({});

  const toggleCard = (index) => {
    setExpandedCards((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div
      className={`transition-colors duration-300 ${isDark ? "bg-slate-950" : "bg-white"}`}
    >
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section
        className="relative h-[380px] sm:min-h-screen w-full overflow-hidden rounded-3xl sm:rounded-none bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1800&q=80')",
        }}
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/75" />

        {/* Content */}
        <div className="relative z-10 flex h-[380px] sm:min-h-screen flex-col items-center justify-center px-5 text-center">
          <p className="mb-2 sm:mb-6 md:mb-3 uppercase tracking-[3px] sm:tracking-[8px] text-[10px] sm:text-sm font-semibold text-yellow-400">
            Welcome to Northern Pakistan
          </p>

          <h1 className="max-w-5xl text-2xl sm:text-5xl md:mb-3 md:text-6xl lg:text-7xl font-extrabold text-white leading-tight sm:leading-[1.15]">
            Discover the Beauty of
            <span className="mt-1 sm:mt-2 block bg-gradient-to-r from-yellow-300 via-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Gilgit Baltistan
            </span>
          </h1>

          <p className="mt-3 sm:mt-8 max-w-3xl text-xs sm:text-lg md:text-xl text-gray-100 leading-5 sm:leading-9 font-light tracking-wide drop-shadow-lg px-2">
            Experience the magic of{" "}
            <span className="font-semibold bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Gilgit-Baltistan
            </span>
            , a land of towering peaks, emerald valleys, and pristine lakes
            where every journey becomes a story worth remembering.
          </p>

          <div className="mt-5 sm:mt-8 md:mb-20 flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto px-4 sm:px-0">
            <Link
              to="/packages"
              className="w-full sm:w-auto rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 px-5 py-2.5 sm:px-8 sm:py-4 text-sm sm:text-base font-bold text-black shadow-lg hover:from-yellow-300 hover:to-orange-300 hover:scale-105 transition-all duration-300"
            >
              Explore Packages
            </Link>

            <Link
              to="/bookings"
              className="w-full sm:w-auto rounded-full border-2 border-white px-5 py-2.5 sm:px-8 sm:py-4 text-sm sm:text-base font-semibold text-white hover:bg-white hover:text-black transition-all duration-300"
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
              {
                emoji: "🏔️",
                title: "Iconic Mountains",
                text: "Five of the world's 8,000 m peaks including mighty K2.",
              },
              {
                emoji: "🛡️",
                title: "Trusted Guides",
                text: "Certified local experts with 10+ years of experience.",
              },
              {
                emoji: "✈️",
                title: "Custom Packages",
                text: "Tailored itineraries for solo, family, and group tours.",
              },
              {
                emoji: "🌟",
                title: "5-Star Experience",
                text: "Comfortable stays, gourmet food, and seamless travel.",
              },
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

      {/* ── Trusted Hotels & Partners ───────────────────────────────────────── */}
      {/* ── Hotels & Hospitality Partners ───────────────────────────────────── */}
      <section
        className={`py-16 transition-colors duration-300 ${
          isDark ? "bg-slate-950" : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          {/* Heading */}
          <div className="text-center mb-12">
            <h2
              className={`text-3xl md:text-4xl font-extrabold ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              Hotels & Hospitality Partners
            </h2>

            <p
              className={`mt-4 max-w-2xl mx-auto leading-7 ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              We recommend carefully selected hotels and resorts that provide
              comfortable accommodation, excellent hospitality, and beautiful
              locations across Gilgit Baltistan.
            </p>

            <div className="mt-4 w-20 h-1 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto" />
          </div>

          {/* Hotel Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "Serena Hotel Gilgit",
                image:
                  "https://lh3.googleusercontent.com/gps-cs-s/AHRPTWmDWhSH5jh6JFRFhI-wO3LuFvDRZe7kcEi4DofqC9RC3K7aQcxW91VHkLpFe_fdsnJlOnc2JdKYx0xgJtPd6eLRR6R8Upg42XzJpn5-lqEsL4OtwcCPI4LqYGr4P5m6dPcN1VuB=s1360-w1360-h1020-rw",
                description:
                  "The Gilgit Serena Hotel is located on Sherullah Baig Road in the Jutial neighborhood of Gilgit, Gilgit-Baltistan (Postal Code: 15100).Location DetailsNeighborhood: Jutial, a prominent and accessible residential and commercial area in Gilgit.Setting: The hotel sits on a hill overlooking the Gilgit River and is surrounded by the Karakoram mountain range",
              },
              {
                name: "Luxus Hunza Resort",
                image:
                  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/0c/96/43/caption.jpg?w=1400&h=-1&s=1",
                description:
                  "AI Mode conversation: give me some detail about Luxus Hunza Attabad Lake Resortgive me some detail about Luxus Hunza Attabad Lake ResortLuxus Hunza Attabad Lake Resort is a premium 5-star hotel located directly on the edge of the turquoise Attabad Lake in the Gojal region of the Hunza Valley, Gilgit-Baltistan. Opened in 2019, it is widely recognized as one of the area's premier luxury properties, offering panoramic views of the water and surrounding mountain peaks.Location & AccessibilityAddress: Aina Abad, Attabad, Gojal, Hunza.Proximity: Situated roughly 15 kilometres from Karimabad (just after the 4th Karakoram Highway tunnel). It is a 1-minute walk to the lake's main dock and about a 2.5-hour drive from Gilgit Airport.Seasonality: Open 365 days a year. Unlike many regional hotels, it features fully functional indoor heating systems and hot running water during freezing winter months",
              },
              {
                name: "Rupal Hutal Gilgit",
                image:
                  "https://pix8.agoda.net/hotelImages/58854197/0/ed9e29b661d5662151ecffd5011dd285.jpg?ce=0&s=1024x",
                description:
                  "Rupal Inn (commonly referred to as Rupal Hotel) is a 3-star hotel located on Shahrah-e-Quaid-e-Azam in the Khomer area of Gilgit. It is known as a budget-friendly to mid-range lodging option for travellers exploring Gilgit-Baltistan.",
              },
              {
                name: "Shangrila Resort Skardu ",
                image:
                  "https://dynamic-media-cdn.tripadvisor.com/media/photo-s/03/08/2f/b2/shangrila-resort-hotel.jpg?w=600&h=-1&s=1",
                description:
                  "Shangrila Resort Skardu, popularly known as Heaven on Earth, is an iconic, luxury lakefront resort located around the deep-blue, heart-shaped Lower Kachura Lake. Nestled roughly 2,500 metres (8,200 feet) above sea level in Gilgit-Baltistan, it is famous for its vibrant Swiss-style red-roof cottages, immaculate fruit orchards, and backdrop of towering Karakoram peak",
              },
            ].map((hotel, index) => (
              <div
                key={hotel.name}
                className={`max-w-[270px] mx-auto group overflow-hidden rounded-2xl border shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 ${
                  isDark
                    ? "bg-slate-900 border-slate-700"
                    : "bg-white border-slate-200"
                }`}
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className="h-40 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3
                    className={`text-lg font-bold ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {hotel.name}
                  </h3>

                  <p
                    className={`mt-2 text-sm leading-6 transition-all duration-300 ${
                      expandedCards[index] ? "" : "line-clamp-2"
                    } ${isDark ? "text-slate-400" : "text-slate-600"}`}
                  >
                    {hotel.description}
                  </p>

                  <button
                    onClick={() => toggleCard(index)}
                    className="mt-3 text-sm font-semibold text-yellow-500 hover:text-yellow-600 transition-colors"
                  >
                    {expandedCards[index] ? "Read Less ↑" : "Read More →"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ── Transportation Services ───────────────────────────────────────── */}
      <section
        className={`py-16 transition-colors duration-300 ${
          isDark ? "bg-slate-900" : "bg-slate-50"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          {/* Heading */}
          <div className="text-center mb-12">
            <h2
              className={`mt-4 text-3xl md:text-4xl font-extrabold ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              Travel with Comfort & Safety
            </h2>

            <p
              className={`mt-4 max-w-2xl mx-auto leading-7 ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              Choose from our comfortable and reliable vehicles for every
              journey, whether you're exploring mountain roads or traveling
              through the city.
            </p>

            <div className="mt-4 w-20 h-1 rounded-full bg-gradient-to-r from-green-400 to-emerald-600 mx-auto" />
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "4×4 Jeep",
                image:
                  "https://images.pexels.com/photos/14444006/pexels-photo-14444006.jpeg",
                badge: "Mountain",
                description:
                  "Perfect for Fairy Meadows, Deosai Plains and other off-road destinations. Built for rough mountain terrain with experienced drivers.",
              },
              {
                name: "Tour Van",
                image:
                  "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
                badge: "Family",
                description:
                  "Ideal for families and groups with comfortable seating, air conditioning and enough luggage space for long journeys.",
              },
              {
                name: "City Car",
                image:
                  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
                badge: "City",
                description:
                  "Suitable for airport transfers, hotel pickups and local sightseeing around Gilgit, Hunza and Skardu.",
              },
              {
                name: "Luxury Coaster",
                image:
                  "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=80",
                badge: "Groups",
                description:
                  "Best choice for educational tours, corporate trips and large families looking for spacious and comfortable travel.",
              },
            ].map((vehicle, index) => (
              <div
                key={vehicle.name}
                className={`group overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                  isDark
                    ? "bg-slate-800 border-slate-700"
                    : "bg-white border-slate-200"
                }`}
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="h-40 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

                  <span className="absolute top-3 right-3 rounded-full bg-green-500 px-3 py-1 text-[11px] font-semibold text-white shadow">
                    {vehicle.badge}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3
                    className={`text-lg font-bold ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {vehicle.name}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-6 ${
                      expandedCards[index] ? "" : "line-clamp-2"
                    } ${isDark ? "text-slate-400" : "text-slate-600"}`}
                  >
                    {vehicle.description}
                  </p>

                  <button
                    onClick={() => toggleCard(index)}
                    className="mt-3 text-sm font-semibold text-green-600 hover:text-green-700 transition"
                  >
                    {expandedCards[index] ? "Read Less ↑" : "Read More →"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
