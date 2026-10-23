import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/auth/api",
  withCredentials: true,
  timeout: 15000, // 15 second safety cap to prevent indefinite hanging
});

api.interceptors.request.use((config) => {
  if (config.url && config.url.includes("/admin")) {
    const adminToken = localStorage.getItem("admin_token");
    if (adminToken) {
      config.headers.Authorization = `Bearer ${adminToken}`;
    }
  } else {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});
