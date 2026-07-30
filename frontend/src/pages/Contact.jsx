
import { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaExclamationCircle,
  FaSpinner,
} from "react-icons/fa";
import { createMessage } from "../services/api";
import { db } from "../utils/db";
import { useTheme } from "../contexts/ThemeContext";

export default function Contact() {
  const { isDark } = useTheme();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [apiErr, setApiErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required.";
    if (!form.email.trim()) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email.";
    if (!form.subject.trim()) errs.subject = "Subject is required.";
    if (!form.message.trim()) errs.message = "Message is required.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiErr("");
    setSuccess(false);
    if (!validate()) return;

    setLoading(true);
    try {
      await createMessage(form);
    } catch {
      // API unavailable — save locally
      db.saveMessage(form);
    } finally {
      setLoading(false);
      setSuccess(true);
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      setErrors({});
    }
  };

  // ── theme shorthands ──────────────────────────────────────────────────────
  const bg = isDark ? "bg-slate-950" : "bg-slate-50";
  const cardBg = isDark
    ? "bg-slate-900 border-slate-700"
    : "bg-white border-slate-200/60";
  const heading = isDark ? "text-white" : "text-slate-800";
  const sub = isDark ? "text-slate-400" : "text-slate-500";

  const inputCls = (field) =>
    `w-full border rounded-2xl py-3.5 px-4 outline-none transition text-xs font-semibold ${
      errors[field]
        ? "border-red-400 bg-red-50 dark:bg-red-900/10 dark:border-red-500"
        : isDark
          ? "border-slate-600 bg-slate-800 text-white placeholder:text-slate-500 focus:border-emerald-500"
          : "border-slate-200 bg-slate-50/20 text-slate-800 focus:bg-white focus:border-emerald-600"
    }`;

  return (
    <section
      className={`${bg} min-h-screen pb-16 transition-colors duration-300`}
    >
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <div
        className="relative h-[250px] w-full overflow-hidden rounded-3xl bg-cover bg-center flex items-center md:h-[50vh] md:rounded-none"
        style={{
          backgroundImage:
            "url('https://plus.unsplash.com/premium_photo-1661274151793-173c09ced789?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        }}
      >
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[1px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center text-white">
          <h1 className="text-4xl md:text-6xl font-black mt-3 leading-tight drop-shadow-md">
            Contact Us
          </h1>

          <p className="mt-4 max-w-xl mx-auto text-slate-200 text-sm md:text-base leading-relaxed">
            Questions about tour plans, road conditions, or custom bookings? Our
            expert team will respond within 24 hours.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* ── Contact Info ───────────────────────────────────────────────── */}
          <div className="lg:col-span-5 bg-gradient-to-tr from-slate-950 to-slate-900 rounded-3xl p-8 md:p-10 text-white shadow-xl space-y-8 relative overflow-hidden">
            <div className="absolute -right-16 -top-16 w-48 h-48 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

            <div>
              <h2 className="text-2xl font-black text-white">
                Contact Information
              </h2>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Reach out directly or drop a query in the form. Our staff
                coordinates travels daily.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  icon: <FaMapMarkerAlt size={18} />,
                  label: "Office Address",
                  text: "GB Tourism HQ, Jinnah Road, Gilgit, Gilgit-Baltistan, Pakistan",
                },
                {
                  icon: <FaPhoneAlt size={18} />,
                  label: "Phone Hotlines",
                  text: "+92 51 123 4567  /  +92 345 678 9012",
                },
                {
                  icon: <FaEnvelope size={18} />,
                  label: "Email Support",
                  text: "info@gbtourist.com",
                  href: "mailto:info@gbtourist.com",
                },
              ].map((info) => (
                <div key={info.label} className="flex gap-4 items-start">
                  <div className="bg-white/10 p-3.5 rounded-2xl text-emerald-400 border border-white/5 shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      {info.label}
                    </span>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-sm text-slate-200 font-medium mt-1 block hover:underline"
                      >
                        {info.text}
                      </a>
                    ) : (
                      <p className="text-sm text-slate-200 font-medium mt-1">
                        {info.text}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Message Form ───────────────────────────────────────────────── */}
          <div
            className={`lg:col-span-7 rounded-3xl border p-8 md:p-10 shadow-sm ${cardBg}`}
          >
            <h2 className={`text-2xl font-black mb-2 ${heading}`}>
              Send a Message
            </h2>
            <p className={`text-xs font-semibold mb-8 ${sub}`}>
              We usually respond within 12–24 business hours.
            </p>

            {/* Success alert */}
            {success && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 text-sm font-semibold flex items-center gap-2">
                <FaCheckCircle className="text-emerald-600 shrink-0" />
                Your message was sent successfully! We'll get back to you soon.
              </div>
            )}

            {/* API error */}
            {apiErr && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 text-red-700 dark:text-red-400 text-xs font-bold flex items-center gap-2">
                <FaExclamationCircle className="shrink-0" />
                {apiErr}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label
                    className={`block text-[10px] font-bold uppercase tracking-wider mb-2 ${sub}`}
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    className={inputCls("name")}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <FaExclamationCircle />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    className={`block text-[10px] font-bold uppercase tracking-wider mb-2 ${sub}`}
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="name@domain.com"
                    value={form.email}
                    onChange={handleChange}
                    className={inputCls("email")}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <FaExclamationCircle />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Phone (optional) */}
              <div>
                <label
                  className={`block text-[10px] font-bold uppercase tracking-wider mb-2 ${sub}`}
                >
                  Phone Number{" "}
                  <span className="normal-case font-normal">(optional)</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+92 300 1234567"
                  value={form.phone}
                  onChange={handleChange}
                  className={inputCls("phone")}
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  className={`block text-[10px] font-bold uppercase tracking-wider mb-2 ${sub}`}
                >
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  placeholder="e.g. Booking inquiry, road conditions…"
                  value={form.subject}
                  onChange={handleChange}
                  className={inputCls("subject")}
                />
                {errors.subject && (
                  <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                    <FaExclamationCircle />
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  className={`block text-[10px] font-bold uppercase tracking-wider mb-2 ${sub}`}
                >
                  Message *
                </label>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Write your detailed inquiry…"
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputCls("message")} resize-none leading-relaxed`}
                />
                {errors.message && (
                  <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                    <FaExclamationCircle />
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3.5 rounded-2xl text-xs uppercase tracking-wider shadow-lg transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loading ? (
                    <>
                      <FaSpinner className="animate-spin" />
                      Sending…
                    </>
                  ) : (
                    "Send Inquiry"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
