import { useState, useEffect } from "react";
import { FaTrashAlt, FaCheck, FaTimes, FaSearch, FaUserAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { db } from "../utils/db";

const BookingManagement = () => {
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const loadData = () => {
    setBookings(db.getBookings());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStatusChange = (id, status) => {
    db.updateBookingStatus(id, status);
    loadData();
  };

  const handleDelete = (id, customer) => {
    if (window.confirm(`Are you sure you want to permanently delete the booking records for "${customer}"?`)) {
      db.deleteBooking(id);
      loadData();
    }
  };

  // Filter Bookings
  const filteredBookings = bookings.filter(b => {
    const matchesSearch =
      b.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.package_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.customer_email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "All" || b.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case "Approved":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-250">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Approved
          </span>
        );
      case "Cancelled":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-250">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
            Cancelled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-250">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
            Pending
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Title Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Booking Management</h2>
          <p className="text-xs text-slate-400 font-semibold mt-0.5">
            Track and authorize customer tour bookings
          </p>
        </div>

        {/* Filter Tab controls */}
        <div className="flex bg-slate-50 border border-slate-150 p-1.5 rounded-2xl w-full md:w-auto">
          {["All", "Pending", "Approved", "Cancelled"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`flex-1 md:flex-none px-4 py-2 text-xs font-bold rounded-xl cursor-pointer transition ${
                statusFilter === status
                  ? "bg-white text-slate-800 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Filter and Search Input */}
      <div className="relative group max-w-md">
        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
        <input
          type="text"
          placeholder="Search by customer name, email, or package..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full border border-slate-200 rounded-2xl py-3.5 pl-12 pr-4 outline-none bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/5 transition text-sm text-slate-800 font-medium"
        />
      </div>

      {/* Bookings Table List */}
      <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 font-bold text-xs uppercase tracking-wider bg-slate-50/40">
                <th className="py-4.5 pl-6">Customer & Contact</th>
                <th className="py-4.5">Selected Package</th>
                <th className="py-4.5">Travel Date</th>
                <th className="py-4.5 text-center">Persons</th>
                <th className="py-4.5">Amount</th>
                <th className="py-4.5 text-center">Status</th>
                <th className="py-4.5 text-right pr-6">Manage Decisions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-55 text-sm">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-slate-400 italic">
                    No matching bookings found.
                  </td>
                </tr>
              ) : (
                filteredBookings.map((bk) => (
                  <tr key={bk.id} className="hover:bg-slate-50/50 transition-colors group">
                    {/* Customer */}
                    <td className="py-5 pl-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-sm">
                          {bk.customer_name.charAt(0)}
                        </div>
                        <div>
                          <span className="font-bold text-slate-800 block text-sm">
                            {bk.customer_name}
                          </span>
                          <span className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
                            <FaEnvelope className="text-[10px]" /> {bk.customer_email}
                          </span>
                          <span className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
                            <FaPhoneAlt className="text-[10px]" /> {bk.customer_phone}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Package */}
                    <td className="py-5 font-bold text-slate-700">
                      {bk.package_name}
                    </td>

                    {/* Date */}
                    <td className="py-5 text-slate-500 font-semibold">
                      {new Date(bk.booking_date).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </td>

                    {/* Persons */}
                    <td className="py-5 text-center text-slate-700 font-bold">
                      {bk.persons}
                    </td>

                    {/* Price */}
                    <td className="py-5 text-slate-900 font-extrabold text-base">
                      ${bk.total_price}
                    </td>

                    {/* Status badge */}
                    <td className="py-5 text-center">
                      {getStatusBadge(bk.status)}
                    </td>

                    {/* Quick actions */}
                    <td className="py-5 text-right pr-6">
                      <div className="flex items-center justify-end gap-2">
                        {bk.status === "Pending" && (
                          <>
                            <button
                              onClick={() => handleStatusChange(bk.id, "Approved")}
                              className="p-2 text-emerald-600 hover:text-white bg-emerald-50 hover:bg-emerald-600 rounded-xl transition border border-emerald-100 cursor-pointer"
                              title="Approve Booking"
                            >
                              <FaCheck size={12} />
                            </button>
                            <button
                              onClick={() => handleStatusChange(bk.id, "Cancelled")}
                              className="p-2 text-rose-600 hover:text-white bg-rose-50 hover:bg-rose-600 rounded-xl transition border border-rose-100 cursor-pointer"
                              title="Cancel Booking"
                            >
                              <FaTimes size={12} />
                            </button>
                          </>
                        )}
                        
                        <button
                          onClick={() => handleDelete(bk.id, bk.customer_name)}
                          className="p-2 text-slate-450 hover:text-white bg-slate-50 hover:bg-slate-800 rounded-xl transition border border-slate-150 cursor-pointer"
                          title="Delete Record"
                        >
                          <FaTrashAlt size={12} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BookingManagement;
