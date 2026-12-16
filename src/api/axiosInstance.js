import axios from "axios";
import { getToken, clearToken } from "../utils/token";

// ─── Instance ─────────────────────────────────────────────────────────────────
const axiosInstance = axios.create({
  baseURL:  "http://16.178.190.140/api/v1/admin/",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// ─── Request interceptor ──────────────────────────────────────────────────────
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      // ✅ Use config.headers.set() — the correct Axios v1+ API
      config.headers.set("Authorization", `Bearer ${token}`);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response interceptor ─────────────────────────────────────────────────────
axiosInstance.interceptors.response.use(
  // ✅ Pass successful responses straight through
  (response) => response,

  (error) => {
    const status  = error.response?.status;
    const message = error.response?.data?.message ?? error.message;

    switch (status) {
      case 401:
        // Token expired / invalid → clear session and redirect to login
        // clearToken();
        // window.location.href = "/login";
        break;

      case 403:
        console.warn("[API] Forbidden – insufficient permissions");
        break;

      case 404:
        console.warn("[API] Resource not found:", error.config?.url);
        break;

      case 422:
        // Validation errors — let the caller handle field-level errors
        console.warn("[API] Validation error:", error.response?.data);
        break;

      case 500:
        console.error("[API] Server error:", message);
        break;

      default:
        if (!error.response) {
          // Network error / timeout / CORS
          console.error("[API] Network error – no response received");
        }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;