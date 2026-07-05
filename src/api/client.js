import axios from "axios";

// In dev, Vite proxies "/api" straight to the Spring Boot server (see vite.config.js),
// so no CORS setup is needed on the backend. Override with VITE_API_BASE_URL if the
// API lives somewhere else (e.g. a deployed backend).
const baseURL = import.meta.env.VITE_API_BASE_URL || "/api";

const client = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data ||
      error.message ||
      "Something went wrong while talking to the server.";
    return Promise.reject(new Error(typeof message === "string" ? message : "Request failed."));
  }
);

export default client;
