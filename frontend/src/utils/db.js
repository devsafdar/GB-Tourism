// Centralized client-side database manager utilizing localStorage.
// This simulates a full database API for destinations, packages, bookings, messages, and admin profiles.

const DEFAULT_DESTINATIONS = [
  {
    id: "dest-1",
    name: "Hunza Valley",
    location: "Gilgit-Baltistan, Pakistan",
    description: "Renowned for its majestic mountains, lush green terraced fields, and rich historical forts like Baltit and Altit. Often called the Shangri-La of the north.",
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80",
    created_at: new Date().toISOString()
  },
  {
    id: "dest-2",
    name: "Skardu Valley",
    location: "Baltistan, Pakistan",
    description: "The gateway to the mighty K2 and Karakoram giants. Skardu features crystal-clear lakes like Shangrila, cold deserts, and historic forts surrounded by rugged peaks.",
    image: "https://images.unsplash.com/photo-1627896157734-4d7d4388f24b?auto=format&fit=crop&w=800&q=80",
    created_at: new Date().toISOString()
  },
  {
    id: "dest-3",
    name: "Fairy Meadows",
    location: "Diamer District, Pakistan",
    description: "A lush green alpine grassland situated near the base camp of Nanga Parbat, the 9th highest mountain on Earth. Offers stunning close-up views of the Killer Mountain.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    created_at: new Date().toISOString()
  },
  {
    id: "dest-4",
    name: "Naltar Valley",
    location: "Gilgit District, Pakistan",
    description: "Famous for its multi-colored lakes, dense pine forests, and winter ski slopes. A true alpine paradise tucked away in the mountains.",
    image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80",
    created_at: new Date().toISOString()
  }
];

const DEFAULT_PACKAGES = [
  {
    id: "pkg-1",
    name: "Hunza Spring Blossom Tour",
    destination_id: "dest-1",
    destination_name: "Hunza Valley",
    price: 349,
    duration: "5 Days, 4 Nights",
    description: "Witness the magical transition of Hunza Valley as thousands of apricot, peach, and cherry blossoms paint the landscape in pastel shades of pink and white.",
    image: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80",
    activities: "Altit/Baltit Fort tour, Attabad Lake boating, Passu Cones photography, local food tasting",
    created_at: new Date().toISOString()
  },
  {
    id: "pkg-2",
    name: "Skardu & Cold Desert Safari",
    destination_id: "dest-2",
    destination_name: "Skardu Valley",
    price: 499,
    duration: "7 Days, 6 Nights",
    description: "Explore the breathtaking Shangrila Resort, boat on Lower Kachura Lake, and experience a desert safari on the high-altitude cold dunes of Katpana.",
    image: "https://images.unsplash.com/photo-1624314138470-5a2f24623f10?auto=format&fit=crop&w=800&q=80",
    activities: "Katpana Desert camping, Shangrila Resort tour, Sadpara Lake visit, Shigar Fort tour",
    created_at: new Date().toISOString()
  },
  {
    id: "pkg-3",
    name: "Nanga Parbat Base Camp Trek",
    destination_id: "dest-3",
    destination_name: "Fairy Meadows",
    price: 429,
    duration: "6 Days, 5 Nights",
    description: "Embark on an adventurous jeep ride through the sheer cliff gorges, hike up to the green meadows, and trek to the base camp of the majestic Nanga Parbat.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    activities: "Cliffside Jeep ride, bonfire in the meadows, hiking to Beyal Camp, Nanga Parbat Base Camp trek",
    created_at: new Date().toISOString()
  }
];

const DEFAULT_BOOKINGS = [
  {
    id: "bk-1",
    package_id: "pkg-1",
    package_name: "Hunza Spring Blossom Tour",
    customer_name: "Johnathan Doe",
    customer_email: "john.doe@gmail.com",
    customer_phone: "+92 345 6789012",
    booking_date: "2026-08-15",
    persons: 2,
    total_price: 698,
    status: "Approved",
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "bk-2",
    package_id: "pkg-2",
    package_name: "Skardu & Cold Desert Safari",
    customer_name: "Sarah Jenkins",
    customer_email: "sarah.j@yahoo.com",
    customer_phone: "+1 415 889 0021",
    booking_date: "2026-09-10",
    persons: 4,
    total_price: 1996,
    status: "Pending",
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "bk-3",
    package_id: "pkg-3",
    package_name: "Nanga Parbat Base Camp Trek",
    customer_name: "Hiroshi Tanaka",
    customer_email: "tanaka@domain.jp",
    customer_phone: "+81 90 1234 5678",
    booking_date: "2026-08-28",
    persons: 1,
    total_price: 429,
    status: "Cancelled",
    created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const DEFAULT_MESSAGES = [
  {
    id: "msg-1",
    name: "Michael Chang",
    email: "m.chang@techcorp.com",
    subject: "Custom Group Tour Inquiry",
    message: "Hello GB Tourism, we are planning a corporate retreat for 15 people to Hunza in September. Do you offer customized itineraries and group discounts? Please send me a proposal.",
    status: "Unread",
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "msg-2",
    name: "Fatima Ali",
    email: "fatima.ali@outlook.com",
    subject: "Road Conditions Skardu",
    message: "Is the Karakoram Highway open for tourists right now? We are planning a road trip next week and want to verify if landslides have blocked any section near Chilas.",
    status: "Read",
    created_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const DEFAULT_ADMIN = {
  name: "Alastair Graham",
  email: "admin@gmail.com",
  password: "123456",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
  bio: "Senior Destination Manager for GB Tourism. Passionate about exploring and promoting sustainable tourism in Northern Pakistan.",
  phone: "+92 51 1234567"
};

const initDatabase = () => {
  if (!localStorage.getItem("gb_destinations")) {
    localStorage.setItem("gb_destinations", JSON.stringify(DEFAULT_DESTINATIONS));
  }
  if (!localStorage.getItem("gb_packages")) {
    localStorage.setItem("gb_packages", JSON.stringify(DEFAULT_PACKAGES));
  }
  if (!localStorage.getItem("gb_bookings")) {
    localStorage.setItem("gb_bookings", JSON.stringify(DEFAULT_BOOKINGS));
  }
  if (!localStorage.getItem("gb_messages")) {
    localStorage.setItem("gb_messages", JSON.stringify(DEFAULT_MESSAGES));
  }
  if (!localStorage.getItem("gb_admin")) {
    localStorage.setItem("gb_admin", JSON.stringify(DEFAULT_ADMIN));
  }
};

initDatabase();

export const db = {
  // --- AUTHENTICATION ---
  login(email, password) {
    const admin = JSON.parse(localStorage.getItem("gb_admin"));
    if (admin && admin.email === email && admin.password === password) {
      localStorage.setItem("isAdmin", "true");
      localStorage.setItem("adminProfile", JSON.stringify({
        name: admin.name,
        email: admin.email,
        avatar: admin.avatar
      }));
      return { success: true, user: admin };
    }
    return { success: false, message: "Invalid email or password" };
  },

  logout() {
    localStorage.removeItem("isAdmin");
    localStorage.removeItem("adminProfile");
  },

  isAuthenticated() {
    return localStorage.getItem("isAdmin") === "true";
  },

  getAdminProfile() {
    return JSON.parse(localStorage.getItem("gb_admin"));
  },

  updateAdminProfile(updatedData) {
    const admin = this.getAdminProfile();
    const newAdmin = { ...admin, ...updatedData };
    localStorage.setItem("gb_admin", JSON.stringify(newAdmin));
    if (this.isAuthenticated()) {
      localStorage.setItem("adminProfile", JSON.stringify({
        name: newAdmin.name,
        email: newAdmin.email,
        avatar: newAdmin.avatar
      }));
    }
    return newAdmin;
  },

  changeAdminPassword(currentPassword, newPassword) {
    const admin = this.getAdminProfile();
    if (admin.password !== currentPassword) {
      return { success: false, message: "Incorrect current password" };
    }
    admin.password = newPassword;
    localStorage.setItem("gb_admin", JSON.stringify(admin));
    return { success: true };
  },

  // --- DESTINATIONS ---
  getDestinations() {
    return JSON.parse(localStorage.getItem("gb_destinations")) || [];
  },

  saveDestination(destination) {
    const list = this.getDestinations();
    if (destination.id) {
      const index = list.findIndex(d => d.id === destination.id);
      if (index !== -1) {
        list[index] = { ...list[index], ...destination, updated_at: new Date().toISOString() };
      }
    } else {
      const newDest = {
        ...destination,
        id: "dest-" + Date.now(),
        created_at: new Date().toISOString()
      };
      list.push(newDest);
    }
    localStorage.setItem("gb_destinations", JSON.stringify(list));
    return list;
  },

  deleteDestination(id) {
    let list = this.getDestinations();
    list = list.filter(d => d.id !== id);
    localStorage.setItem("gb_destinations", JSON.stringify(list));
    
    let pkgs = this.getPackages();
    pkgs = pkgs.filter(p => p.destination_id !== id);
    localStorage.setItem("gb_packages", JSON.stringify(pkgs));

    return list;
  },

  // --- PACKAGES ---
  getPackages() {
    return JSON.parse(localStorage.getItem("gb_packages")) || [];
  },

  savePackage(pkg) {
    const list = this.getPackages();
    const destinations = this.getDestinations();
    const dest = destinations.find(d => d.id === pkg.destination_id);
    const destName = dest ? dest.name : "Unknown Destination";
    
    const pkgData = { ...pkg, destination_name: destName };

    if (pkgData.id) {
      const index = list.findIndex(p => p.id === pkgData.id);
      if (index !== -1) {
        list[index] = { ...list[index], ...pkgData, updated_at: new Date().toISOString() };
      }
    } else {
      const newPkg = {
        ...pkgData,
        id: "pkg-" + Date.now(),
        created_at: new Date().toISOString()
      };
      list.push(newPkg);
    }
    localStorage.setItem("gb_packages", JSON.stringify(list));
    return list;
  },

  deletePackage(id) {
    let list = this.getPackages();
    list = list.filter(p => p.id !== id);
    localStorage.setItem("gb_packages", JSON.stringify(list));
    return list;
  },

  // --- BOOKINGS ---
  getBookings() {
    return JSON.parse(localStorage.getItem("gb_bookings")) || [];
  },

  saveBooking(booking) {
    const list = this.getBookings();
    const pkgs = this.getPackages();
    const pkg = pkgs.find(p => p.id === booking.package_id);
    const pkgName = pkg ? pkg.name : "Custom Package";
    
    const newBooking = {
      ...booking,
      id: "bk-" + Date.now(),
      package_name: pkgName,
      status: booking.status || "Pending",
      created_at: new Date().toISOString()
    };
    list.push(newBooking);
    localStorage.setItem("gb_bookings", JSON.stringify(list));
    return newBooking;
  },

  updateBookingStatus(id, status) {
    const list = this.getBookings();
    const index = list.findIndex(b => b.id === id);
    if (index !== -1) {
      list[index].status = status;
      localStorage.setItem("gb_bookings", JSON.stringify(list));
    }
    return list;
  },

  deleteBooking(id) {
    let list = this.getBookings();
    list = list.filter(b => b.id !== id);
    localStorage.setItem("gb_bookings", JSON.stringify(list));
    return list;
  },

  // --- MESSAGES ---
  getMessages() {
    return JSON.parse(localStorage.getItem("gb_messages")) || [];
  },

  saveMessage(message) {
    const list = this.getMessages();
    const newMsg = {
      ...message,
      id: "msg-" + Date.now(),
      status: "Unread",
      created_at: new Date().toISOString()
    };
    list.push(newMsg);
    localStorage.setItem("gb_messages", JSON.stringify(list));
    return newMsg;
  },

  markMessageRead(id, status = "Read") {
    const list = this.getMessages();
    const index = list.findIndex(m => m.id === id);
    if (index !== -1) {
      list[index].status = status;
      localStorage.setItem("gb_messages", JSON.stringify(list));
    }
    return list;
  },

  deleteMessage(id) {
    let list = this.getMessages();
    list = list.filter(m => m.id !== id);
    localStorage.setItem("gb_messages", JSON.stringify(list));
    return list;
  }
};
