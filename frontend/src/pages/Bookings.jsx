/**
 * Bookings.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Full-featured public booking page for GB Tourism.
 *
 * Features
 * ─────────
 * • Fetches live packages & destinations from Laravel API on mount
 *   (falls back to localStorage data if API is unreachable)
 * • 9-field booking form with inline validation
 * • Axios POST to /api/bookings
 * • Loading spinner on submit button
 * • Animated success banner + form reset on success
 * • Animated error banner on API failure
 * • Full dark-mode support via ThemeContext
 * • Fully responsive: mobile → tablet → laptop → desktop
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useState, useEffect } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaUsers,
  FaCalendarAlt,
  FaMoon,
  FaBoxOpen,
  FaMapMarkerAlt,
  FaStickyNote,
  FaCheckCircle,
  FaExclamationCircle,
  FaSpinner,
  FaMountain,
} from "react-icons/fa";
import { getPackages, getDestinations, createBooking } from "../services/api";
import { db } from "../utils/db";
import { useTheme } from "../contexts/ThemeContext";

// ─── helpers ──────────────────────────────────────────────────────────────────
const today = new Date().toISOString().split("T")[0];

const INITIAL_FORM = {
  full_name: "",
  email: "",
  contact_number: "",
  number_of_persons: "",
  travel_date: "",
  stay_days: "",
  package_id: "",
  destination_id: "",
  additional_notes: "",
};

const INITIAL_ERRORS = { ...INITIAL_FORM };

// ─── Field component ──────────────────────────────────────────────────────────
function Field({ label, icon: Icon, required, error, children, hint }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
        {Icon && <Icon className="text-blue-500" />}
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-xs text-red-500 flex items-center gap-1 animate-pulse">
          <FaExclamationCircle className="shrink-0" />
          {error}
        </p>
      )}
      {hint && !error && (
        <p className="text-[11px] text-slate-400 dark:text-slate-500">{hint}</p>
      )}
    </div>
  );
}

// ─── Shared input / select classes ────────────────────────────────────────────
const inputBase =
  "w-full rounded-2xl border px-4 py-3.5 text-sm font-medium outline-none transition-all duration-200 " +
  "bg-white dark:bg-slate-800 " +
  "text-slate-900 dark:text-slate-100 " +
  "placeholder:text-slate-400 dark:placeholder:text-slate-500 " +
  "focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 ";

const inputNormal = inputBase + "border-slate-200 dark:border-slate-600 ";
const inputError  = inputBase + "border-red-400 dark:border-red-500 bg-red-50 dark:bg-red-900/10 ";

// ─── Component ────────────────────────────────────────────────────────────────
export default function Bookings() {
  const { isDark } = useTheme();

  const [form, setForm]           = useState(INITIAL_FORM);
  const [errors, setErrors]       = useState(INITIAL_ERRORS);
  const [packages, setPackages]   = useState([]);
  const [destinations, setDest]   = useState([]);
  const [loading, setLoading]     = useState(false);
  const [success, setSuccess]     = useState(false);
  const [apiError, setApiError]   = useState("");
  const [dataLoading, setDataLoading] = useState(true);

  // ── Fetch packages + destinations on mount ──────────────────────────────
  useEffect(() => {
    const load = async () => {
      try {
        const [pkgRes, destRes] = await Promise.all([
          getPackages(),
          getDestinations(),
        ]);
        setPackages(pkgRes.data?.data ?? pkgRes.data ?? []);
        setDest(destRes.data?.data ?? destRes.data ?? []);
      } catch {
        // API unreachable — fall back to localStorage data
        setPackages(db.getPackages());
        setDest(db.getDestinations());
      } finally {
        setDataLoading(false);
      }
    };
    load();
  }, []);

  // ── Field change handler ─────────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // ── Client-side validation ───────────────────────────────────────────────
  const validate = () => {
    const errs = { ...INITIAL_ERRORS };
    let valid = true;

    if (!form.full_name.trim()) {
      errs.full_name = "Full name is required.";
      valid = false;
    } else if (form.full_name.trim().length < 3) {
      errs.full_name = "Name must be at least 3 characters.";
      valid = false;
    }

    if (!form.email.trim()) {
      errs.email = "Email address is required.";
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = "Enter a valid email address.";
      valid = false;
    }

    if (!form.contact_number.trim()) {
      errs.contact_number = "Contact number is required.";
      valid = false;
    } else if (!/^[+\d\s\-()]{7,20}$/.test(form.contact_number.trim())) {
      errs.contact_number = "Enter a valid phone number.";
      valid = false;
    }

    if (!form.number_of_persons) {
      errs.number_of_persons = "Number of persons is required.";
      valid = false;
    } else if (Number(form.number_of_persons) < 1) {
      errs.number_of_persons = "At least 1 person is required.";
      valid = false;
    }

    if (!form.travel_date) {
      errs.travel_date = "Travel date is required.";
      valid = false;
    } else if (form.travel_date < today) {
      errs.travel_date = "Travel date cannot be in the past.";
      valid = false;
    }

    if (!form.stay_days) {
      errs.stay_days = "Number of days is required.";
      valid = false;
    } else if (Number(form.stay_days) < 1) {
      errs.stay_days = "Stay must be at least 1 day.";
      valid = false;
    }

    if (!form.package_id) {
      errs.package_id = "Please select a package.";
      valid = false;
    }

    if (!form.destination_id) {
      errs.destination_id = "Please select a destination.";
      valid = false;
    }

    setErrors(errs);
    return valid;
  };

  // ── Submit ───────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    setSuccess(false);

    if (!validate()) return;

    setLoading(true);
    try {
      await createBooking({
        ...form,
        number_of_persons: Number(form.number_of_persons),
        stay_days: Number(form.stay_days),
        package_id: Number(form.package_id) || form.package_id,
        destination_id: Number(form.destination_id) || form.destination_id,
      });

      setSuccess(true);
      setForm(INITIAL_FORM);
      setErrors(INITIAL_ERRORS);

      // Scroll to top of form
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      // Handle Laravel 422 validation errors
      if (err.response?.status === 422) {
        const laravelErrors = err.response.data?.errors ?? {};
        const mapped = { ...INITIAL_ERRORS };
        Object.keys(laravelErrors).forEach((key) => {
          if (mapped.hasOwnProperty(key)) {
            mapped[key] = laravelErrors[key][0];
          }
        });
        setErrors(mapped);
        setApiError("Please fix the highlighted fields and try again.");
      } else {
        setApiError(
          err.displayMessage || "Something went wrong. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? "bg-slate-950" : "bg-slate-50"
      }`}
    >
      {/* ── Hero Banner ─────────────────────────────────────────────────── */}
      <div
        className="relative h-[42vh] md:h-[52vh] bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1800&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center text-white">
          <span className="inline-block bg-blue-600/80 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Plan Your Adventure
          </span>
          <h1 className="text-4xl md:text-6xl font-black leading-tight drop-shadow-lg">
            Book Your Tour
          </h1>
          <p className="mt-4 max-w-xl mx-auto text-slate-200 text-sm md:text-base leading-relaxed">
            Fill in the form below and our team will confirm your booking
            within 24 hours. Experience the magic of Gilgit Baltistan.
          </p>
        </div>
      </div>

      {/* ── Page Body ───────────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">

        {/* Section heading */}
        <div className="text-center mb-10">
          <span
            className={`text-xs font-bold uppercase tracking-widest ${
              isDark ? "text-blue-400" : "text-blue-600"
            }`}
          >
            Secure Your Spot
          </span>
          <h2
            className={`mt-2 text-3xl md:text-4xl font-extrabold ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Booking Request Form
          </h2>
          <p
            className={`mt-3 text-sm max-w-xl mx-auto ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Complete all required fields. Our travel experts will contact you
            to finalize your itinerary.
          </p>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* ── Success Banner ──────────────────────────────────────────────── */}
        {success && (
          <div className="mb-8 flex items-start gap-4 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 p-5 shadow-sm">
            <FaCheckCircle className="text-emerald-500 text-2xl mt-0.5 shrink-0" />
            <div>
              <h3 className="font-bold text-emerald-800 dark:text-emerald-300 text-sm">
                Booking Request Submitted!
              </h3>
              <p className="text-xs text-emerald-700 dark:text-emerald-400 mt-1 leading-relaxed">
                Thank you for choosing GB Tourism. Your booking is registered
                with a <strong>Pending</strong> status. Our team will reach
                out within 24 hours to confirm your tour slot and provide
                payment details.
              </p>
            </div>
          </div>
        )}

        {/* ── API Error Banner ────────────────────────────────────────────── */}
        {apiError && (
          <div className="mb-8 flex items-start gap-4 rounded-2xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 p-5 shadow-sm">
            <FaExclamationCircle className="text-red-500 text-2xl mt-0.5 shrink-0" />
            <div>
              <h3 className="font-bold text-red-800 dark:text-red-300 text-sm">
                Submission Failed
              </h3>
              <p className="text-xs text-red-700 dark:text-red-400 mt-1">
                {apiError}
              </p>
            </div>
          </div>
        )}

        {/* ── Form Card ───────────────────────────────────────────────────── */}
        <div
          className={`rounded-3xl shadow-xl border overflow-hidden transition-colors duration-300 ${
            isDark
              ? "bg-slate-900 border-slate-700"
              : "bg-white border-slate-200"
          }`}
        >
          {/* Card header */}
          <div
            className={`px-8 py-5 border-b flex items-center gap-3 ${
              isDark
                ? "border-slate-700 bg-slate-800/60"
                : "border-slate-100 bg-slate-50"
            }`}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <FaMountain />
            </div>
            <div>
              <h3
                className={`font-bold text-sm ${
                  isDark ? "text-white" : "text-slate-800"
                }`}
              >
                Tour Booking Form
              </h3>
              <p
                className={`text-[11px] ${
                  isDark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                All fields marked * are required
              </p>
            </div>
          </div>

          {/* Form body */}
          <form onSubmit={handleSubmit} noValidate className="p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* ── Full Name ─────────────────────────────────────────── */}
              <Field
                label="Full Name"
                icon={FaUser}
                required
                error={errors.full_name}
              >
                <input
                  type="text"
                  name="full_name"
                  value={form.full_name}
                  onChange={handleChange}
                  placeholder="e.g. Ahmed Hassan"
                  className={errors.full_name ? inputError : inputNormal}
                />
              </Field>

              {/* ── Email ─────────────────────────────────────────────── */}
              <Field
                label="Email Address"
                icon={FaEnvelope}
                required
                error={errors.email}
              >
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="e.g. ahmed@example.com"
                  className={errors.email ? inputError : inputNormal}
                />
              </Field>

              {/* ── Contact Number ────────────────────────────────────── */}
              <Field
                label="Contact Number"
                icon={FaPhone}
                required
                error={errors.contact_number}
                hint="Include country code, e.g. +92 300 1234567"
              >
                <input
                  type="tel"
                  name="contact_number"
                  value={form.contact_number}
                  onChange={handleChange}
                  placeholder="+92 300 1234567"
                  className={errors.contact_number ? inputError : inputNormal}
                />
              </Field>

              {/* ── Number of Persons ─────────────────────────────────── */}
              <Field
                label="Number of Persons"
                icon={FaUsers}
                required
                error={errors.number_of_persons}
              >
                <input
                  type="number"
                  name="number_of_persons"
                  value={form.number_of_persons}
                  onChange={handleChange}
                  min="1"
                  max="100"
                  placeholder="e.g. 4"
                  className={errors.number_of_persons ? inputError : inputNormal}
                />
              </Field>

              {/* ── Travel Date ───────────────────────────────────────── */}
              <Field
                label="Travel Date"
                icon={FaCalendarAlt}
                required
                error={errors.travel_date}
              >
                <input
                  type="date"
                  name="travel_date"
                  value={form.travel_date}
                  onChange={handleChange}
                  min={today}
                  className={errors.travel_date ? inputError : inputNormal}
                />
              </Field>

              {/* ── Number of Days Staying ────────────────────────────── */}
              <Field
                label="Number of Days Staying"
                icon={FaMoon}
                required
                error={errors.stay_days}
              >
                <input
                  type="number"
                  name="stay_days"
                  value={form.stay_days}
                  onChange={handleChange}
                  min="1"
                  max="365"
                  placeholder="e.g. 7"
                  className={errors.stay_days ? inputError : inputNormal}
                />
              </Field>

              {/* ── Package Dropdown ──────────────────────────────────── */}
              <Field
                label="Select Package"
                icon={FaBoxOpen}
                required
                error={errors.package_id}
              >
                <select
                  name="package_id"
                  value={form.package_id}
                  onChange={handleChange}
                  disabled={dataLoading}
                  className={`${errors.package_id ? inputError : inputNormal} cursor-pointer`}
                >
                  <option value="">
                    {dataLoading ? "Loading packages…" : "-- Choose a Package --"}
                  </option>
                  {packages.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.title ?? pkg.name}
                      {pkg.price ? ` — $${pkg.price}` : ""}
                    </option>
                  ))}
                </select>
              </Field>

              {/* ── Destination Dropdown ──────────────────────────────── */}
              <Field
                label="Select Destination"
                icon={FaMapMarkerAlt}
                required
                error={errors.destination_id}
              >
                <select
                  name="destination_id"
                  value={form.destination_id}
                  onChange={handleChange}
                  disabled={dataLoading}
                  className={`${errors.destination_id ? inputError : inputNormal} cursor-pointer`}
                >
                  <option value="">
                    {dataLoading ? "Loading destinations…" : "-- Choose a Destination --"}
                  </option>
                  {destinations.map((dest) => (
                    <option key={dest.id} value={dest.id}>
                      {dest.name}
                      {dest.location ? ` — ${dest.location}` : ""}
                    </option>
                  ))}
                </select>
              </Field>

            </div>

            {/* ── Additional Notes (full width) ─────────────────────────── */}
            <div className="mt-6">
              <Field
                label="Additional Notes"
                icon={FaStickyNote}
                error={errors.additional_notes}
                hint="Optional — special requirements, dietary needs, accessibility, etc."
              >
                <textarea
                  name="additional_notes"
                  value={form.additional_notes}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about any special requirements or questions…"
                  className={`${inputNormal} resize-none leading-relaxed`}
                />
              </Field>
            </div>

            {/* ── Info box ─────────────────────────────────────────────── */}
            <div
              className={`mt-6 flex items-start gap-3 rounded-2xl p-4 text-xs leading-relaxed border ${
                isDark
                  ? "bg-blue-900/20 border-blue-800 text-blue-300"
                  : "bg-blue-50 border-blue-100 text-blue-700"
              }`}
            >
              <FaCheckCircle className="shrink-0 mt-0.5 text-blue-500" />
              <span>
                By submitting this form, you agree that our team may contact
                you via phone or email to confirm your booking.  Your data is
                securely handled and never shared with third parties.
              </span>
            </div>

            {/* ── Submit Button ─────────────────────────────────────────── */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p
                className={`text-xs ${
                  isDark ? "text-slate-500" : "text-slate-400"
                }`}
              >
                * Required fields
              </p>

              <button
                type="submit"
                disabled={loading}
                className={`
                  inline-flex items-center justify-center gap-2.5
                  min-w-[200px] px-8 py-4 rounded-2xl
                  text-sm font-bold text-white
                  bg-gradient-to-r from-blue-600 to-blue-500
                  hover:from-blue-700 hover:to-blue-600
                  shadow-lg shadow-blue-600/25
                  hover:shadow-xl hover:shadow-blue-600/30
                  hover:scale-[1.02] active:scale-[0.98]
                  transition-all duration-200
                  disabled:opacity-70 disabled:cursor-not-allowed disabled:scale-100
                `}
              >
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    Submitting…
                  </>
                ) : (
                  <>
                    <FaCheckCircle />
                    Submit Booking Request
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* ── Bottom trust badges ─────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          {[
            {
              icon: "🔒",
              title: "Secure & Private",
              text: "Your data is encrypted and never shared.",
            },
            {
              icon: "⚡",
              title: "Fast Confirmation",
              text: "We confirm your booking within 24 hours.",
            },
            {
              icon: "🏔️",
              title: "Expert Guides",
              text: "Local experts plan every detail of your trip.",
            },
          ].map((badge) => (
            <div
              key={badge.title}
              className={`flex items-start gap-3 rounded-2xl p-4 border transition-colors duration-300 ${
                isDark
                  ? "bg-slate-900 border-slate-700"
                  : "bg-white border-slate-200"
              }`}
            >
              <span className="text-2xl">{badge.icon}</span>
              <div>
                <p
                  className={`text-sm font-bold ${
                    isDark ? "text-white" : "text-slate-800"
                  }`}
                >
                  {badge.title}
                </p>
                <p
                  className={`text-xs mt-0.5 ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  {badge.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
