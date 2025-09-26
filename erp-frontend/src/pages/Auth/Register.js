import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { register as apiRegister } from "../../services/authService";
import "./Register.css";
import bgImage from "../../assets/register-side.jpg";

// Role options must match your ENUM in DB exactly
const ROLES = [
  "student",
  "faculty",
  "hod",
  "placement_officer",
  "warden_boys",
  "warden_girls",
  "accountant",
  "admin1",
  "admin2",
];

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    email: "",
    role: "student",
  });
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await apiRegister(form);
      alert("Registration successful. Please login.");
      nav("/login");
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  }

  /* === Typewriter effect === */
  const texts = [
    "Create Your Account",
    "Join the Student Management System",
    "Sign up to Get Started",
  ];
  const [displayText, setDisplayText] = useState("");

  const textIndexRef = useRef(0);
  const charIndexRef = useRef(0);
  const isDeletingRef = useRef(false);
  const timeoutRef = useRef(null);
  const mountedRef = useRef(true);

  const TYPING_SPEED = 90;
  const DELETING_SPEED = 50;
  const PAUSE_AFTER_COMPLETE = 1500;

  useEffect(() => {
    mountedRef.current = true;

    const runType = () => {
      if (!mountedRef.current) return;

      const currentText = texts[textIndexRef.current];

      if (!isDeletingRef.current) {
        if (charIndexRef.current < currentText.length) {
          charIndexRef.current++;
          setDisplayText(currentText.substring(0, charIndexRef.current));
          timeoutRef.current = setTimeout(runType, TYPING_SPEED);
        } else {
          timeoutRef.current = setTimeout(() => {
            isDeletingRef.current = true;
            timeoutRef.current = setTimeout(runType, DELETING_SPEED);
          }, PAUSE_AFTER_COMPLETE);
        }
      } else {
        if (charIndexRef.current > 0) {
          charIndexRef.current--;
          setDisplayText(currentText.substring(0, charIndexRef.current));
          timeoutRef.current = setTimeout(runType, DELETING_SPEED);
        } else {
          isDeletingRef.current = false;
          textIndexRef.current = (textIndexRef.current + 1) % texts.length;
          timeoutRef.current = setTimeout(runType, TYPING_SPEED);
        }
      }
    };

    timeoutRef.current = setTimeout(runType, TYPING_SPEED);

    return () => {
      mountedRef.current = false;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className="auth-fullscreen"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="auth-overlay">
        <h1 className="typing-text">
          {displayText}
          <span className="cursor" />
        </h1>

        <form className="auth-card" onSubmit={handleSubmit}>
          <h2 className="form-title">Register</h2>

          <input
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <select name="role" value={form.role} onChange={handleChange}>
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r.replace(/_/g, " ")}
              </option>
            ))}
          </select>

          <button className="btn-auth" type="submit" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>

          <div className="auth-footer">
            <span>Already have an account?</span>
            <button
              type="button"
              className="link"
              onClick={() => nav("/login")}
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

