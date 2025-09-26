// src/services/authService.js
import api from "./axiosConfig";

/**
 * Register user -> backend expects JSON to POST /api/users
 * payload: { username, password, email, role }
 */
export async function register(payload) {
  const { data } = await api.post("/users", payload);
  return data;
}

/**
 * Login user -> backend expects form params (RequestParam).
 * We send application/x-www-form-urlencoded.
 * payload: { username, password }
 */
export async function login({ username, password }) {
  const form = new URLSearchParams();
  form.append("username", username);
  form.append("password", password);

  const { data } = await api.post("/auth/login", form.toString(), {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });

  return data; // likely the Users object or success message
}

/**
 * Logout user -> invalidate session
 */
export async function logout() {
  await api.post("/auth/logout");
}

/**
 * Get current logged-in user (from session).
 * Uses /api/auth/me endpoint in backend.
 */
export async function getCurrentUser() {
  const { data } = await api.get("/auth/me");
  return data;
}
