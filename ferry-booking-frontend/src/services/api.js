import axios from "axios";
import { getApiBaseUrl } from "../utils/runtime";

// Get token from localStorage (after login)
const getToken = () => localStorage.getItem("token");
const apiBaseUrl = getApiBaseUrl();

// Axios instance
const api = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add interceptor to include token in every request
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Fetch bookings of logged-in user
export const fetchMyBookings = async () => {
  try {
    const token = getToken();
    if (!token) {
      throw new Error("No authentication token found. Please login first.");
    }
    const response = await api.get("/bookings/my");
    return response.data; // { status: true, data: [...] }
  } catch (error) {
    console.error("Error fetching bookings:", error.response || error.message);
    throw error;
  }
};

export default api;
