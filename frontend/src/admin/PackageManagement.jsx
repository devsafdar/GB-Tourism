import { useState, useEffect } from "react";
import { FaPlus, FaTrashAlt, FaEdit, FaTimes, FaCalendarAlt, FaDollarSign, FaClock } from "react-icons/fa";
import { db } from "../utils/db";

const PackageManagement = () => {
  const [packages, setPackages] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPkg, setEditingPkg] = useState(null);

  // Form states
  const [name, setName] = useState("");
  const [destId, setDestId] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [activities, setActivities] = useState("");
  const [validationError, setValidationError] = useState("");

  const loadData = () => {
    setPackages(db.getPackages());
    setDestinations(db.getDestinations());
  };

  useEffect(() => {
    loadData();
  }, []);

  const openAddModal = () => {
    if (destinations.length === 0) {
      alert("You must create at least one destination before managing tour packages!");
      return;
    }
    setEditingPkg(null);
    setName("");
    setDestId(destinations[0].id);
    setPrice("");
    setDuration("");
    setDescription("");
    setImage("");
    setActivities("");
    setValidationError("");
    setIsModalOpen(true);
  };

  const openEditModal = (pkg) => {
    setEditingPkg(pkg);
    setName(pkg.name);
    setDestId(pkg.destination_id);
    setPrice(pkg.price);
    setDuration(pkg.duration);
    setDescription(pkg.description);
    setImage(pkg.image);
    setActivities(pkg.activities || "");
    setValidationError("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingPkg(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError("");

    if (!name.trim() || !destId || !price || !duration.trim() || !description.trim()) {
      setValidationError("All asterisk marked fields are strictly required.");
      return;
    }

    const priceNum = Number(price);
    if (isNaN(priceNum) || priceNum <= 0) {
      setValidationError("Please specify a valid, positive price value.");
      return;
    }

    const imgUrl = image.trim() || "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80";

    const payload = {
      name: name.trim(),
      destination_id: destId,
      price: priceNum,
      duration: duration.trim(),
      description: description.trim(),
      image: imgUrl,
      activities: activities.trim()
    };

    if (editingPkg) {
      payload.id = editingPkg.id;
    }

    db.savePackage(payload);
    loadData();
    closeModal();
  };

  const handleDelete = (id, pkgName) => {
    if (window.confirm(`Are you sure you want to delete tour package "${pkgName}"?`)) {
      db.deletePackage(id);
      loadData();
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header card */}
      <div className="flex justify-between items-center bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Tour Package Options</h2>
          <p className="text-xs text-slate-400 font-semibold mt-0.5">
            Organize customized tour programs, costs, and itineraries
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-3 rounded-2xl flex items-center gap-2 cursor-pointer shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          <FaPlus size={14} /> Add Package
        </button>
      </div>

      {/* Grid List */}
      {packages.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-slate-200/60 shadow-sm text-center text-slate-450 italic">
          No tour packages registered. Get started by adding a package!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/60 shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-300 flex flex-col group"
            >
              {/* Image banner with price tag */}
              <div className="h-52 relative overflow-hidden bg-slate-100">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80";
                  }}
                />
                <div className="absolute top-4 left-4 bg-emerald-600 text-white font-extrabold px-3.5 py-1.5 rounded-xl shadow-md text-sm flex items-center gap-0.5">
                  <FaDollarSign size={13} className="-mt-0.5" />
                  {pkg.price}
                </div>
                <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-md text-white font-bold px-3 py-1 rounded-xl text-xs flex items-center gap-1.5 border border-white/10">
                  <FaClock size={12} className="text-emerald-400" />
                  {pkg.duration}
                </div>
              </div>

              {/* Core description details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                    {pkg.destination_name}
                  </span>
                  <h3 className="text-lg font-bold text-slate-800 mt-3 mb-2">
                    {pkg.name}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed line-clamp-3 mb-4">
                    {pkg.description}
                  </p>
                  
                  {pkg.activities && (
                    <div className="text-[11px] font-semibold text-slate-650 bg-slate-50 border border-slate-100 p-3 rounded-2xl">
                      <span className="text-slate-850 font-bold block mb-1">Highlights:</span>
                      <p className="line-clamp-2">{pkg.activities}</p>
                    </div>
                  )}
                </div>

                {/* Edit options */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end gap-3">
                  <button
                    onClick={() => openEditModal(pkg)}
                    className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-600 hover:text-white hover:bg-slate-800 bg-slate-50 rounded-xl transition border border-slate-100 cursor-pointer"
                  >
                    <FaEdit /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(pkg.id, pkg.name)}
                    className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-red-600 hover:text-white hover:bg-red-600 bg-red-50 rounded-xl transition border border-red-100 cursor-pointer"
                  >
                    <FaTrashAlt /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal form dialog */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 transform transition-all animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="text-lg font-bold text-slate-800">
                {editingPkg ? "Modify Package" : "Create Tour Package"}
              </h3>
              <button
                onClick={closeModal}
                className="text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-100 rounded-full cursor-pointer transition"
              >
                <FaTimes size={16} />
              </button>
            </div>

            {/* Validation errors */}
            {validationError && (
              <div className="mx-6 mt-4 p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs font-bold rounded-xl animate-pulse">
                {validationError}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                {/* Title Name */}
                <div className="col-span-2">
                  <label className="block text-[11px] font-bold text-slate-550 uppercase tracking-wider mb-1.5">
                    Package Name *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Skardu Valley Honeymoon Special"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl py-2.5 px-3 outline-none bg-slate-50/30 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/5 transition text-sm text-slate-800 font-medium"
                    required
                  />
                </div>

                {/* Link to Destination */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-550 uppercase tracking-wider mb-1.5">
                    Select Destination *
                  </label>
                  <select
                    value={destId}
                    onChange={(e) => setDestId(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl py-2.5 px-3 outline-none bg-slate-50/30 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/5 transition text-sm text-slate-800 font-medium"
                    required
                  >
                    {destinations.map(d => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-550 uppercase tracking-wider mb-1.5">
                    Duration Info *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 5 Days, 4 Nights"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl py-2.5 px-3 outline-none bg-slate-50/30 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/5 transition text-sm text-slate-800 font-medium"
                    required
                  />
                </div>

                {/* Cost price */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-550 uppercase tracking-wider mb-1.5">
                    Cost Price ($ USD) *
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 399"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl py-2.5 px-3 outline-none bg-slate-50/30 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/5 transition text-sm text-slate-800 font-medium"
                    required
                  />
                </div>

                {/* Banner URL */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-550 uppercase tracking-wider mb-1.5">
                    Cover Image URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/... or blank"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl py-2.5 px-3 outline-none bg-slate-50/30 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/5 transition text-sm text-slate-800 font-medium"
                  />
                </div>
              </div>

              {/* Highlights Activities */}
              <div>
                <label className="block text-[11px] font-bold text-slate-550 uppercase tracking-wider mb-1.5">
                  Itinerary Activities & Highlights
                </label>
                <input
                  type="text"
                  placeholder="e.g. Boating, Trekking, Jeep Safari, Camping"
                  value={activities}
                  onChange={(e) => setActivities(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl py-2.5 px-3 outline-none bg-slate-50/30 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/5 transition text-sm text-slate-800 font-medium"
                />
              </div>

              {/* Detailed Description */}
              <div>
                <label className="block text-[11px] font-bold text-slate-550 uppercase tracking-wider mb-1.5">
                  Package Description *
                </label>
                <textarea
                  placeholder="Provide details about hotel stays, meals, transportation, and daily schedule..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="3"
                  className="w-full border border-slate-200 rounded-xl py-2.5 px-3 outline-none bg-slate-50/30 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/5 transition text-sm text-slate-800 font-medium resize-none leading-relaxed"
                  required
                ></textarea>
              </div>

              {/* Footer CTA */}
              <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-slate-600 cursor-pointer transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-sm font-bold text-white shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/25 cursor-pointer transition"
                >
                  {editingPkg ? "Apply Changes" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PackageManagement;
