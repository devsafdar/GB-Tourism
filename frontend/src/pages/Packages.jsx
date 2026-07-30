import { useState, useEffect } from "react";
import {
  FaClock,
  FaDollarSign,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaUsers,
  FaTimes,
  FaCheckCircle,
} from "react-icons/fa";
import { db } from "../utils/db";
import { useTheme } from "../contexts/ThemeContext";

export default function Packages() {
  const { isDark } = useTheme();
  const [packages, setPackages] = useState([]);
  const [isModalOpen, setModalOpen] = useState(false);
  const [selectedPkg, setSelected] = useState(null);

  // Booking form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [persons, setPersons] = useState(1);
  const [bookingOk, setBookingOk] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    setPackages(db.getPackages());
  }, []);

  const openModal = (pkg) => {
    setSelected(pkg);
    setName("");
    setEmail("");
    setPhone("");
    setDate("");
    setPersons(1);
    setBookingOk(false);
    setFormError("");
    setModalOpen(true);
  };
  const closeModal = () => {
    setModalOpen(false);
    setSelected(null);
  };

  const handleBook = (e) => {
    e.preventDefault();
    setFormError("");
    if (!name.trim() || !email.trim() || !phone.trim() || !date) {
      setFormError("All fields are required.");
      return;
    }
    db.saveBooking({
      package_id: selectedPkg.id,
      customer_name: name.trim(),
      customer_email: email.trim(),
      customer_phone: phone.trim(),
      booking_date: date,
      persons: Number(persons),
      total_price: (selectedPkg.price || 0) * Number(persons),
      status: "Pending",
    });
    setBookingOk(true);
  };

  const bg = isDark ? "bg-slate-950" : "bg-slate-50";
  const card = isDark
    ? "bg-slate-800 border-slate-700 hover:border-emerald-600"
    : "bg-white border-slate-200/50";
  const heading = isDark ? "text-white" : "text-slate-900";
  const sub = isDark ? "text-slate-400" : "text-slate-500";
  const modal = isDark
    ? "bg-slate-900 border-slate-700"
    : "bg-white border-slate-100";
  const inputCls = `w-full border rounded-xl py-2.5 px-3.5 outline-none transition text-xs font-semibold ${
    isDark
      ? "border-slate-600 bg-slate-800 text-white placeholder:text-slate-500 focus:border-emerald-500"
      : "border-slate-200 bg-slate-50/30 text-slate-800 focus:bg-white focus:border-emerald-600"
  }`;

  return (
    <section
      className={`${bg} min-h-screen pb-16 transition-colors duration-300`}
    >
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <div
        className="relative h-[250px] w-full overflow-hidden rounded-3xl bg-cover bg-center flex items-center md:h-[55vh] md:rounded-none"
        style={{
          backgroundImage:
            "url('https://www.shutterstock.com/shutterstock/photos/2120980172/display_1500/stock-photo-closeup-image-of-a-young-couple-giving-and-receiving-a-gift-box-to-each-other-2120980172.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[1px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center text-white">
          <h1 className="text-4xl md:text-6xl font-black mt-3 leading-tight drop-shadow-md">
            Tour Packages
          </h1>

          <p className="mt-4 max-w-xl mx-auto text-slate-200 text-sm md:text-base leading-relaxed">
            Choose from our pre-planned curated programs or schedule a custom
            itinerary with our expert tour guides.
          </p>
        </div>
      </div>

      {/* ── Package Grid ─────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl font-extrabold mt-2 ${heading}`}>
            Explore Our Travel Packages
          </h2>
          <p
            className={`mt-3 max-w-2xl mx-auto text-sm leading-relaxed ${sub}`}
          >
            Every package includes accommodations, professional guidance,
            transportation, and entry fees.
          </p>
          <div className="w-16 h-1 bg-emerald-500 mx-auto mt-5 rounded-full" />
        </div>

        {packages.length === 0 ? (
          <p className={`text-center italic py-12 ${sub}`}>
            No tour packages registered yet. Please check back later!
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-3xl overflow-hidden border shadow-sm hover:shadow-2xl hover:scale-[1.01] transition-all duration-500 group flex flex-col ${card}`}
              >
                {/* Image */}
                <div className="h-60 overflow-hidden bg-slate-200 dark:bg-slate-700 relative">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src =
                        "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80";
                    }}
                  />
                  <div className="absolute top-4 left-4 bg-emerald-600 text-white font-extrabold px-3.5 py-1.5 rounded-xl shadow-md text-sm flex items-center gap-0.5">
                    <FaDollarSign size={13} className="-mt-0.5" />
                    {pkg.price}
                  </div>
                  <div className="absolute bottom-4 left-4 bg-black/55 backdrop-blur-md text-white font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 border border-white/10">
                    <FaClock size={12} className="text-emerald-400" />
                    {pkg.duration}
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div
                      className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider ${sub}`}
                    >
                      <FaMapMarkerAlt className="text-emerald-500" />
                      {pkg.destination_name}
                    </div>
                    <h3
                      className={`text-lg font-black group-hover:text-emerald-500 transition-colors ${heading}`}
                    >
                      {pkg.name}
                    </h3>
                    <p
                      className={`text-xs leading-relaxed line-clamp-3 ${sub}`}
                    >
                      {pkg.description}
                    </p>
                    {pkg.activities && (
                      <div
                        className={`text-[11px] font-semibold p-3.5 rounded-2xl mt-4 border ${
                          isDark
                            ? "bg-slate-700 border-slate-600 text-slate-300"
                            : "bg-slate-50 border-slate-100 text-slate-600"
                        }`}
                      >
                        <span className={`font-bold block mb-1 ${heading}`}>
                          Highlights:
                        </span>
                        <p className="line-clamp-2 leading-relaxed">
                          {pkg.activities}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-700">
                    <button
                      onClick={() => openModal(pkg)}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-2xl text-xs uppercase tracking-wider shadow-lg transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                    >
                      Book This Tour
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Booking Modal ─────────────────────────────────────────────────── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div
            className={`rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border ${modal}`}
          >
            {/* Modal header */}
            <div
              className={`px-6 py-5 border-b flex justify-between items-center ${
                isDark
                  ? "border-slate-700 bg-slate-800/60"
                  : "border-slate-100 bg-slate-50/50"
              }`}
            >
              <div>
                <h3 className={`text-base font-bold ${heading}`}>
                  Book Tour Program
                </h3>
                {selectedPkg && (
                  <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest mt-0.5 block">
                    {selectedPkg.name}
                  </span>
                )}
              </div>
              <button
                onClick={closeModal}
                className={`p-1.5 rounded-full transition ${
                  isDark
                    ? "text-slate-400 hover:text-white hover:bg-slate-700"
                    : "text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                }`}
              >
                <FaTimes size={16} />
              </button>
            </div>

            {/* Success screen */}
            {bookingOk ? (
              <div className="p-8 text-center flex flex-col items-center gap-4">
                <div className="text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 p-5 rounded-full">
                  <FaCheckCircle size={45} />
                </div>
                <h4 className={`text-lg font-bold ${heading}`}>
                  Booking Request Placed!
                </h4>
                <p
                  className={`text-xs leading-relaxed max-w-xs mx-auto ${sub}`}
                >
                  Thank you for booking with GB Tourism. Your request is
                  registered as <strong>Pending</strong>. Our agent will contact
                  you shortly.
                </p>
                <button
                  onClick={closeModal}
                  className="mt-4 px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl cursor-pointer transition"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <form onSubmit={handleBook} className="p-6 space-y-4">
                {formError && (
                  <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 text-red-700 dark:text-red-400 text-xs font-bold rounded-xl">
                    {formError}
                  </div>
                )}

                <div>
                  <label
                    className={`block text-[10px] font-bold uppercase tracking-wider mb-1.5 ${sub}`}
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputCls}
                    required
                  />
                </div>

                <div>
                  <label
                    className={`block text-[10px] font-bold uppercase tracking-wider mb-1.5 ${sub}`}
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="name@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputCls}
                    required
                  />
                </div>

                <div>
                  <label
                    className={`block text-[10px] font-bold uppercase tracking-wider mb-1.5 ${sub}`}
                  >
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    placeholder="+92 300 1234567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={inputCls}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      className={`block text-[10px] font-bold uppercase tracking-wider mb-1.5 flex items-center gap-1 ${sub}`}
                    >
                      <FaCalendarAlt size={10} /> Travel Date *
                    </label>
                    <input
                      type="date"
                      value={date}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(e) => setDate(e.target.value)}
                      className={inputCls}
                      required
                    />
                  </div>
                  <div>
                    <label
                      className={`block text-[10px] font-bold uppercase tracking-wider mb-1.5 flex items-center gap-1 ${sub}`}
                    >
                      <FaUsers size={10} /> Travelers *
                    </label>
                    <input
                      type="number"
                      value={persons}
                      min="1"
                      onChange={(e) =>
                        setPersons(Math.max(1, Number(e.target.value)))
                      }
                      className={inputCls}
                      required
                    />
                  </div>
                </div>

                {selectedPkg && (
                  <div
                    className={`p-4 rounded-2xl flex justify-between items-center text-xs border ${
                      isDark
                        ? "bg-emerald-900/20 border-emerald-800 text-emerald-300"
                        : "bg-emerald-50/50 border-emerald-100 text-emerald-700"
                    }`}
                  >
                    <span className="font-bold">Total Est. Cost:</span>
                    <span className="font-extrabold text-base">
                      ${(selectedPkg.price * persons).toLocaleString()}
                    </span>
                  </div>
                )}

                <div
                  className={`pt-4 border-t flex justify-end gap-3 ${isDark ? "border-slate-700" : "border-slate-100"}`}
                >
                  <button
                    type="button"
                    onClick={closeModal}
                    className={`px-4 py-2 rounded-xl border text-xs font-bold cursor-pointer transition ${
                      isDark
                        ? "border-slate-600 text-slate-300 hover:bg-slate-700"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-xs font-bold text-white shadow-lg cursor-pointer transition"
                  >
                    Confirm Booking
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
