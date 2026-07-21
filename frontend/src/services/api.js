/**
 * services/api.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Centralized Axios instance for all GB Tourism API calls.
 *
 * Base URL is read from the Vite env variable VITE_API_URL.
 * Falls back to http://localhost:8000 for local development.
 *
 * Usage:
 *   import api from "../services/api";
 *   const res = await api.get("/packages");
 *   const res = await api.post("/bookings", payload);
 * ─────────────────────────────────────────────────────────────────────────────
 */

import axios from "axios";

// ─── Instance ─────────────────────────────────────────────────────────────────
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  withCredentials: false,
});

// ─── Request interceptor ──────────────────────────────────────────────────────
// Attach Bearer token if present (future auth integration)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("api_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response interceptor ─────────────────────────────────────────────────────
// Normalize errors so callers always get a readable message
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      "An unexpected error occurred.";
    // Attach a human-readable message for easy UI display
    error.displayMessage = message;
    return Promise.reject(error);
  }
);

// ─── Reusable API methods ─────────────────────────────────────────────────────

/** Fetch all packages */
export const getPackages = () => api.get("/packages");

/** Fetch all destinations */
export const getDestinations = () => api.get("/destinations");

/** Submit a new booking */
export const createBooking = (data) => api.post("/bookings", data);

/** Submit a contact message */
export const createMessage = (data) => api.post("/messages", data);

export default api;
