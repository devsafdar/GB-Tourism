import { useState, useEffect } from "react";
import { FaMapMarkerAlt, FaPlus, FaTrashAlt, FaEdit, FaTimes } from "react-icons/fa";
import { db } from "../utils/db";

const DestinationManagement = () => {
  const [destinations, setDestinations] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDest, setEditingDest] = useState(null);

  // Form states
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [validationError, setValidationError] = useState("");

  const loadData = () => {
    setDestinations(db.getDestinations());
  };

  useEffect(() => {
    loadData();
  }, []);

  const openAddModal = () => {
    setEditingDest(null);
    setName("");
    setLocation("");
    setDescription("");
    setImage("");
    setValidationError("");
    setIsModalOpen(true);
  };

  const openEditModal = (dest) => {
    setEditingDest(dest);
    setName(dest.name);
    setLocation(dest.location);
    setDescription(dest.description);
    setImage(dest.image);
    setValidationError("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingDest(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError("");

    if (!name.trim() || !location.trim() || !description.trim()) {
      setValidationError("All fields except Image URL are strictly required.");
      return;
    }

    // Default image if empty
    const imgUrl = image.trim() || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80";

    const payload = {
      name: name.trim(),
      location: location.trim(),
      description: description.trim(),
      image: imgUrl
    };

    if (editingDest) {
      payload.id = editingDest.id;
    }

    db.saveDestination(payload);
    loadData();
    closeModal();
  };

  const handleDelete = (id, destName) => {
    if (window.confirm(`Warning: Deleting destination "${destName}" will also delete all tour packages linked to it. Proceed?`)) {
      db.deleteDestination(id);
      loadData();
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header section */}
      <div className="flex justify-between items-center bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Destination Locations</h2>
          <p className="text-xs text-slate-400 font-semibold mt-0.5">
            Add, update, and manage global travel locations
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-3 rounded-2xl flex items-center gap-2 cursor-pointer shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          <FaPlus size={14} /> Add Destination
        </button>
      </div>

      {/* Destinations Grid */}
      {destinations.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-slate-200/60 shadow-sm text-center text-slate-450 italic">
          No destinations available. Click the add button to create one!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {destinations.map((dest) => (
            <div
              key={dest.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/60 shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-300 flex flex-col group"
            >
              {/* Image Banner */}
              <div className="h-56 relative overflow-hidden bg-slate-100">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-5 text-white flex items-center gap-1.5">
                  <FaMapMarkerAlt className="text-emerald-400" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    {dest.location}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">
                    {dest.name}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed line-clamp-3">
                    {dest.description}
                  </p>
                </div>

                {/* Actions footer */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end gap-3">
                  <button
                    onClick={() => openEditModal(dest)}
                    className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-600 hover:text-white hover:bg-slate-800 bg-slate-50 rounded-xl transition border border-slate-100 cursor-pointer"
                  >
                    <FaEdit /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(dest.id, dest.name)}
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

      {/* Modal Dialog */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 transform transition-all animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="text-lg font-bold text-slate-800">
                {editingDest ? "Modify Destination" : "Create Destination"}
              </h3>
              <button
                onClick={closeModal}
                className="text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-100 rounded-full cursor-pointer transition"
              >
                <FaTimes size={16} />
              </button>
            </div>

            {/* Error alerts */}
            {validationError && (
              <div className="mx-6 mt-4 p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs font-bold rounded-xl animate-pulse">
                {validationError}
              </div>
            )}

            {/* Form Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Destination Name */}
              <div>
                <label className="block text-xs font-bold text-slate-550 uppercase tracking-wider mb-2">
                  Destination Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Hunza Valley, Skardu"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl py-3 px-4 outline-none bg-slate-50/30 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/5 transition text-sm text-slate-800 font-medium"
                  required
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-xs font-bold text-slate-550 uppercase tracking-wider mb-2">
                  Location Region
                </label>
                <input
                  type="text"
                  placeholder="e.g. Gilgit-Baltistan, Pakistan"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl py-3 px-4 outline-none bg-slate-50/30 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/5 transition text-sm text-slate-800 font-medium"
                  required
                />
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-xs font-bold text-slate-550 uppercase tracking-wider mb-2">
                  Image Cover URL (Optional)
                </label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/... or leave empty"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl py-3 px-4 outline-none bg-slate-50/30 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/5 transition text-sm text-slate-800 font-medium"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-slate-550 uppercase tracking-wider mb-2">
                  Detailed Description
                </label>
                <textarea
                  placeholder="Describe the beauty, landmarks, and why tourists should visit this spot..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="4"
                  className="w-full border border-slate-200 rounded-xl py-3 px-4 outline-none bg-slate-50/30 focus:bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/5 transition text-sm text-slate-800 font-medium resize-none leading-relaxed"
                  required
                ></textarea>
              </div>

              {/* Footer CTA */}
              <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-slate-600 cursor-pointer transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-sm font-bold text-white shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/25 cursor-pointer transition"
                >
                  {editingDest ? "Apply Changes" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DestinationManagement;
