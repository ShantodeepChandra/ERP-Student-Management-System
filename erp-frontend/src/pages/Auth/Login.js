// src/pages/Auth/Login.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { login as apiLogin, getCurrentUser } from "../../services/authService";
import { useAuth } from "../../hooks/useAuth";
import { roleToPath } from "../../App";
import "./Login.css";
import { FaUser, FaLock } from "react-icons/fa";
import bgImage from "../../assets/login-side.jpg"; // your background image

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuth();
  const nav = useNavigate();

  // typing animation text
  const texts = [
    "Student Management Web Application",
    "ERP Student Management - Login",
    "Track Attendance",
  ];
  const [displayText, setDisplayText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(current.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
        if (charIndex + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setDisplayText(current.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setTextIndex((textIndex + 1) % texts.length);
        }
      }
    }, isDeleting ? 60 : 120);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex, texts]);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await apiLogin({ username, password });
      const user = await getCurrentUser();
      setUser(user);
      nav(roleToPath(user.role));
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || "Login failed. Check credentials.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="login-fullscreen"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="login-overlay">
        <h1 className="typing-text">{displayText}</h1>
        <form className="login-card" onSubmit={handleSubmit}>
          <h2 className="form-title">Login</h2>

          <div className="input-group">
            <FaUser className="input-icon" />
            <input
              type="text"
              placeholder="Email ID"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <FaLock className="input-icon" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-login" disabled={loading}>
            {loading ? "Signing in..." : "LOGIN"}
          </button>

          <div className="auth-footer">
            <span>New user?</span>
            <button
              type="button"
              className="link"
              onClick={() => nav("/register")}
            >
              Register here
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}