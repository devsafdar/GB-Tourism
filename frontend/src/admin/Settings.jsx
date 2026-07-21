import { useState, useEffect } from "react";
import { FaUser, FaLock, FaCheckCircle, FaUserCircle, FaPen } from "react-icons/fa";
import { db } from "../utils/db";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");

  // Profile Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");
  const [avatar, setAvatar] = useState("");
  const [profileSuccess, setProfileSuccess] = useState("");
  const [profileError, setProfileError] = useState("");

  // Security Form States
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [securitySuccess, setSecuritySuccess] = useState("");
  const [securityError, setSecurityError] = useState("");

  const presetAvatars = [
    "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80"
  ];

  useEffect(() => {
    // Load admin settings
    const admin = db.getAdminProfile();
    if (admin) {
      setName(admin.name || "");
      setEmail(admin.email || "");
      setPhone(admin.phone || "");
      setBio(admin.bio || "");
      setAvatar(admin.avatar || "");
    }
  }, []);

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    setProfileSuccess("");
    setProfileError("");

    if (!name.trim() || !email.trim()) {
      setProfileError("Name and Email address fields cannot be left blank.");
      return;
    }

    try {
      db.updateAdminProfile({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        bio: bio.trim(),
        avatar: avatar
      });

      // Dispatch custom event to notify Topbar to update
      window.dispatchEvent(new Event("profileUpdated"));

      setProfileSuccess("Admin profile successfully updated!");
      setTimeout(() => setProfileSuccess(""), 4000);
    } catch (err) {
      setProfileError("An error occurred while updating profile data.");
    }
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setSecuritySuccess("");
    setSecurityError("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setSecurityError("All password fields are required.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setSecurityError("New Password and Confirm Password do not match.");
      return;
    }

    if (newPassword.length < 6) {
      setSecurityError("New Password must be at least 6 characters long.");
      return;
    }

    const result = db.changeAdminPassword(currentPassword, newPassword);
    if (result.success) {
      setSecuritySuccess("Password changed successfully!");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setTimeout(() => setSecuritySuccess(""), 4000);
    } else {
      setSecurityError(result.message || "Failed to update password.");
    }
  };

  return (
    <div className="space-y-6 max-w-4xl animate-in fade-in duration-500">
      {/* Title */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Account Configurations</h2>
          <p className="text-xs text-slate-400 font-semibold mt-0.5">
            Manage your credentials, bio details, avatar, and system profiles
          </p>
        </div>

        {/* Configurations Tabs */}
        <div className="flex bg-slate-50 border border-slate-150 p-1.5 rounded-2xl w-full md:w-auto">
          <button
            onClick={() => setActiveTab("profile")}
            className={`flex-1 md:flex-none px-5 py-2 text-xs font-bold rounded-xl cursor-pointer transition flex items-center gap-2 ${
              activeTab === "profile"
                ? "bg-white text-slate-800 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <FaUser size={11} /> Profile Details
          </button>
          
          <button
            onClick={() => setActiveTab("security")}
            className={`flex-1 md:flex-none px-5 py-2 text-xs font-bold rounded-xl cursor-pointer transition flex items-center gap-2 ${
              activeTab === "security"
                ? "bg-white text-slate-800 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <FaLock size={11} /> Password & Security
          </button>
        </div>
      </div>

      {/* Profile settings card */}
      {activeTab === "profile" && (
        <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6 md:p-8">
          {profileSuccess && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold flex items-center gap-2 animate-in fade-in">
              <FaCheckCircle className="text-emerald-500" />
              {profileSuccess}
            </div>
          )}

          {profileError && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold flex items-center gap-2 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-red-600"></span>
              {profileError}
            </div>
          )}

          <form onSubmit={handleProfileSubmit} className="space-y-6">
            {/* Avatar management */}
            <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-slate-100">
              <div className="relative group">
                {avatar ? (
                  <img
                    src={avatar}
                    alt="Current Avatar"
                    className="w-24 h-24 rounded-3xl object-cover ring-4 ring-emerald-500/10"
                  />
                ) : (
                  <FaUserCircle className="w-24 h-24 text-slate-350" />
                )}
                <div className="absolute inset-0 bg-black/40 rounded-3xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <FaPen className="text-white text-xs" />
                </div>
              </div>

              <div className="flex-1 text-center sm:text-left space-y-3">
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Select Profile Avatar
                </span>
                
                {/* Presets */}
                <div className="flex flex-wrap justify-center sm:justify-start gap-3">
                  {presetAvatars.map((url, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setAvatar(url)}
                      className={`w-10 h-10 rounded-xl overflow-hidden border-2 cursor-pointer transition ${
                        avatar === url ? "border-emerald-600 ring-2 ring-emerald-600/10" : "border-transparent opacity-75 hover:opacity-100"
                      }`}
                    >
                      <img src={url} alt="preset avatar" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>

                <div className="max-w-md">
                  <span className="text-[10px] text-slate-400 font-semibold block mb-1">
                    Or input custom image link URL
                  </span>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={avatar}
                    onChange={(e) => setAvatar(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl py-2 px-3 outline-none bg-slate-50/20 focus:bg-white focus:border-emerald-600 transition text-xs text-slate-800"
                  />
                </div>
              </div>
            </div>

            {/* Account Details fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-550 uppercase tracking-wider mb-2">
                  Full Administrative Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl py-3.5 px-4 outline-none bg-slate-50/30 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/5 transition text-sm text-slate-800 font-semibold"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-550 uppercase tracking-wider mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl py-3.5 px-4 outline-none bg-slate-50/30 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/5 transition text-sm text-slate-800 font-semibold"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-550 uppercase tracking-wider mb-2">
                  Contact Phone Number
                </label>
                <input
                  type="text"
                  placeholder="+92 51 1234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl py-3.5 px-4 outline-none bg-slate-50/30 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/5 transition text-sm text-slate-800 font-semibold"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-550 uppercase tracking-wider mb-2">
                  Short Professional Biography
                </label>
                <textarea
                  placeholder="Tell us about yourself..."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows="3"
                  className="w-full border border-slate-200 rounded-xl py-3 px-4 outline-none bg-slate-50/30 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/5 transition text-sm text-slate-800 font-semibold resize-none leading-relaxed"
                ></textarea>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/25 cursor-pointer transition hover:scale-[1.01]"
              >
                Save Profile Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Security settings card */}
      {activeTab === "security" && (
        <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6 md:p-8 max-w-xl">
          {securitySuccess && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold flex items-center gap-2 animate-in fade-in">
              <FaCheckCircle className="text-emerald-500" />
              {securitySuccess}
            </div>
          )}

          {securityError && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold flex items-center gap-2 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-red-600"></span>
              {securityError}
            </div>
          )}

          <form onSubmit={handlePasswordSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-550 uppercase tracking-wider mb-2">
                Current Security Password
              </label>
              <input
                type="password"
                placeholder="Enter current password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full border border-slate-200 rounded-xl py-3 px-4 outline-none bg-slate-50/30 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/5 transition text-sm text-slate-800 font-semibold"
                required
              />
            </div>

            <div className="border-t border-slate-100 my-4"></div>

            <div>
              <label className="block text-xs font-bold text-slate-550 uppercase tracking-wider mb-2">
                New Security Password
              </label>
              <input
                type="password"
                placeholder="Minimum 6 characters"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full border border-slate-200 rounded-xl py-3 px-4 outline-none bg-slate-50/30 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/5 transition text-sm text-slate-800 font-semibold"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-550 uppercase tracking-wider mb-2">
                Confirm New Password
              </label>
              <input
                type="password"
                placeholder="Re-type new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full border border-slate-200 rounded-xl py-3 px-4 outline-none bg-slate-50/30 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/5 transition text-sm text-slate-800 font-semibold"
                required
              />
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/25 cursor-pointer transition hover:scale-[1.01]"
              >
                Apply New Password
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Settings;
