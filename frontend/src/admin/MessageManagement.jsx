import { useState, useEffect } from "react";
import { FaTrashAlt, FaEnvelopeOpen, FaEnvelope, FaSearch, FaUser, FaRegClock } from "react-icons/fa";
import { db } from "../utils/db";

const MessageManagement = () => {
  const [messages, setMessages] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMessage, setSelectedMessage] = useState(null);

  const loadData = () => {
    setMessages(db.getMessages());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleMarkStatus = (id, currentStatus) => {
    const nextStatus = currentStatus === "Read" ? "Unread" : "Read";
    db.markMessageRead(id, nextStatus);
    loadData();
    // Update active selection details
    if (selectedMessage && selectedMessage.id === id) {
      setSelectedMessage(prev => ({ ...prev, status: nextStatus }));
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this message record?")) {
      db.deleteMessage(id);
      loadData();
      if (selectedMessage && selectedMessage.id === id) {
        setSelectedMessage(null);
      }
    }
  };

  const handleSelectMessage = (msg) => {
    setSelectedMessage(msg);
    if (msg.status === "Unread") {
      db.markMessageRead(msg.id, "Read");
      loadData();
      setSelectedMessage({ ...msg, status: "Read" });
    }
  };

  const filteredMessages = messages.filter(m =>
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Title Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm">
        <h2 className="text-xl font-bold text-slate-800">Inbox Feedbacks</h2>
        <p className="text-xs text-slate-400 font-semibold mt-0.5">
          View inquiries, queries, and feedback messages from website visitors
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        {/* Left: Messages list */}
        <div className="lg:col-span-2 space-y-4">
          {/* Search */}
          <div className="relative group">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
            <input
              type="text"
              placeholder="Search in inbox..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border border-slate-200 rounded-2xl py-3.5 pl-12 pr-4 outline-none bg-white focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/5 transition text-sm text-slate-800 font-medium"
            />
          </div>

          {/* List items */}
          <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm divide-y divide-slate-100 overflow-hidden max-h-[500px] overflow-y-auto">
            {filteredMessages.length === 0 ? (
              <p className="p-8 text-center text-slate-400 italic">No messages found.</p>
            ) : (
              filteredMessages.map((msg) => (
                <button
                  key={msg.id}
                  onClick={() => handleSelectMessage(msg)}
                  className={`w-full text-left p-4.5 transition-colors flex flex-col gap-1 cursor-pointer ${
                    selectedMessage && selectedMessage.id === msg.id
                      ? "bg-slate-50"
                      : "hover:bg-slate-50/50"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className={`text-xs ${msg.status === "Unread" ? "font-black text-slate-900" : "font-semibold text-slate-500"}`}>
                      {msg.name}
                    </span>
                    <span className="text-[10px] text-slate-400 font-semibold">
                      {new Date(msg.created_at).toLocaleDateString(undefined, {month: 'short', day: 'numeric'})}
                    </span>
                  </div>
                  
                  <span className={`text-xs truncate ${msg.status === "Unread" ? "font-extrabold text-slate-850" : "text-slate-650"}`}>
                    {msg.subject}
                  </span>
                  
                  <p className="text-[11px] text-slate-450 line-clamp-2 leading-relaxed">
                    {msg.message}
                  </p>
                  
                  <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-50">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      msg.status === "Unread" ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"
                    }`}>
                      {msg.status}
                    </span>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMarkStatus(msg.id, msg.status);
                        }}
                        className="text-slate-400 hover:text-slate-700 p-1"
                        title={msg.status === "Read" ? "Mark as Unread" : "Mark as Read"}
                      >
                        {msg.status === "Read" ? <FaEnvelopeOpen size={12} /> : <FaEnvelope size={12} />}
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(msg.id);
                        }}
                        className="text-slate-400 hover:text-red-650 p-1"
                        title="Delete message"
                      >
                        <FaTrashAlt size={11} />
                      </button>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Right: Message Details */}
        <div className="lg:col-span-3">
          {selectedMessage ? (
            <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden p-6 space-y-6">
              {/* Card Header details */}
              <div className="flex justify-between items-start border-b border-slate-100 pb-5">
                <div className="flex gap-3 items-center">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-55/60 text-emerald-800 flex items-center justify-center font-bold text-sm">
                    <FaUser />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-800 text-base">
                      {selectedMessage.name}
                    </h3>
                    <a
                      href={`mailto:${selectedMessage.email}`}
                      className="text-xs text-slate-400 font-semibold hover:underline"
                    >
                      {selectedMessage.email}
                    </a>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-semibold text-slate-450 flex items-center gap-1.5 justify-end">
                    <FaRegClock size={11} />
                    {new Date(selectedMessage.created_at).toLocaleString()}
                  </span>
                  <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full mt-2 ${
                    selectedMessage.status === "Unread" ? "bg-amber-100 text-amber-800" : "bg-slate-100 text-slate-600"
                  }`}>
                    {selectedMessage.status}
                  </span>
                </div>
              </div>

              {/* Message Subject */}
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                  Subject Header
                </span>
                <h4 className="font-extrabold text-slate-800 text-md">
                  {selectedMessage.subject}
                </h4>
              </div>

              {/* Message Body Content */}
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                  Query Message
                </span>
                <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-5 text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {selectedMessage.message}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                <button
                  onClick={() => handleMarkStatus(selectedMessage.id, selectedMessage.status)}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-650 hover:text-slate-800 bg-slate-50 hover:bg-slate-100 rounded-xl transition border border-slate-150 cursor-pointer"
                >
                  {selectedMessage.status === "Read" ? "Mark as Unread" : "Mark as Read"}
                </button>
                
                <button
                  onClick={() => handleDelete(selectedMessage.id)}
                  className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-red-650 hover:text-white hover:bg-red-600 bg-red-50 rounded-xl transition border border-red-150 cursor-pointer"
                >
                  <FaTrashAlt /> Delete Message
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-12 text-center text-slate-400 italic">
              Select a feedback message from the left sidebar list to inspect its contents.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageManagement;
