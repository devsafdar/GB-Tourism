import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaArrowUp,
  FaMountain,
} from "react-icons/fa";
import { useTheme } from "../contexts/ThemeContext";

export default function Footer() {
  const { isDark } = useTheme();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      className={`relative overflow-hidden ${
        isDark
          ? "bg-slate-950 text-gray-300"
          : "bg-gradient-to-br from-slate-50 via-white to-blue-50 text-gray-700"
      }`}
    >
      {/* Background Blur */}
      <div className="absolute -top-32 -left-24 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-16">
        {/* Top Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-3 rounded-xl shadow-lg">
                <FaMountain size={24} />
              </div>

              <div>
                <h2 className="text-2xl font-bold">GB Tourism</h2>
                <p className="text-sm text-gray-400">Gilgit Baltistan</p>
              </div>
            </div>

            <p className="leading-7">
              Explore the breathtaking beauty of Gilgit Baltistan. Experience
              majestic mountains, crystal-clear lakes, colorful valleys, rich
              culture, and unforgettable adventures.
            </p>

            {/* Social */}
            <div className="flex gap-4 mt-8">
              {[
                {
                  icon: <FaFacebookF />,
                  color: "hover:bg-blue-600",
                  link: "https://www.facebook.com/",
                },
                {
                  icon: <FaInstagram />,
                  color: "hover:bg-pink-600",
                  link: "https://www.instagram.com/safdarabbas22/",
                },
                {
                  icon: <FaLinkedinIn />,
                  color: "hover:bg-blue-700",
                  link: "https://www.linkedin.com/feed/",
                },
                {
                  icon: <FaWhatsapp />,
                  color: "hover:bg-green-600",
                  link: "#",
                },
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  className={`w-11 h-11 rounded-full flex items-center justify-center transition duration-300 bg-gray-200 dark:bg-slate-800 hover:text-white ${item.color} hover:-translate-y-1`}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>

            <ul className="space-y-4">
              <li>
                <Link to="/" className="hover:text-cyan-500 transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-cyan-500 transition">
                  About
                </Link>
              </li>

              <li>
                <Link
                  to="/destinations"
                  className="hover:text-cyan-500 transition"
                >
                  Destinations
                </Link>
              </li>

              <li>
                <Link to="/packages" className="hover:text-cyan-500 transition">
                  Tour Packages
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-cyan-500 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-6">Contact</h3>

            <div className="space-y-5">
              {/* <div className="flex gap-4">
                <FaMapMarkerAlt className="text-cyan-500 mt-1" />
                <span>Gilgit Baltistan, Pakistan</span>
              </div> */}
              <div className="flex gap-4 items-start">
                <FaMapMarkerAlt className="text-cyan-500 mt-1 text-lg flex-shrink-0" />
                <div>
                  <h4 className="font-semibold">Head Quarter</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Main Chowk, Danyore, Gilgit,
                    <br />
                    Gilgit-Baltistan, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <FaPhoneAlt className="text-cyan-500 mt-1" />
                <span>+92 300 1234567</span>
              </div>

              <div className="flex gap-4">
                <FaEnvelope className="text-cyan-500 mt-1" />
                <span>safdarabbas656685@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          {/* <div>
            <h3 className="text-xl font-bold mb-6">Newsletter</h3>

            <p className="mb-5">
              Subscribe to receive our latest travel offers and destination
              updates.
            </p>

            <div className="space-y-4">
              <input
                type="email"
                placeholder="Enter your email"
                className={`w-full rounded-xl px-4 py-3 outline-none border transition ${
                  isDark
                    ? "bg-slate-900 border-slate-700 focus:border-cyan-500"
                    : "bg-white border-gray-300 focus:border-cyan-500"
                }`}
              />

              <button className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:scale-105 transition duration-300 shadow-lg">
                Subscribe
              </button>
            </div>
          </div> */}
        </div>

        {/* Divider */}
        <div
          className={`my-10 border-t ${
            isDark ? "border-slate-800" : "border-gray-300"
          }`}
        ></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} GB Tourism. All Rights Reserved.
          </p>

          <div className="flex gap-6 text-sm">
            <Link to="/privacy" className="hover:text-cyan-500">
              Privacy Policy
            </Link>

            <Link to="/terms" className="hover:text-cyan-500">
              Terms & Conditions
            </Link>

            <Link to="/faq" className="hover:text-cyan-500">
              FAQ
            </Link>
          </div>
        </div>
      </div>

      {/* Back To Top */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-cyan-500 to-blue-600 text-white w-12 h-12 rounded-full shadow-xl hover:scale-110 transition duration-300 z-50"
      >
        <FaArrowUp className="mx-auto" />
      </button>
    </footer>
  );
}
