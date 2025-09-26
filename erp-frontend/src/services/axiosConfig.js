// src/services/axiosConfig.js
import axios from "axios";

/**
 * Axios instance for API calls.
 * - baseURL points to /api (proxy) or backend URL
 * - withCredentials:true ensures cookies (JSESSIONID) travel with requests
 */
const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || "http://localhost:8080/api",
  withCredentials: true,
});

export default api;
