// src/pages/Landing/LandingPage.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

function useTypewriter(phrases = [], typingSpeed = 80, deletingSpeed = 40, pause = 1200) {
  const [index, setIndex] = React.useState(0);
  const [subIndex, setSubIndex] = React.useState(0);
  const [deleting, setDeleting] = React.useState(false);

  React.useEffect(() => {
    if (!phrases.length) return;
    if (!deleting && subIndex === phrases[index].length) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }
    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % phrases.length);
      return;
    }
    const speed = deleting ? deletingSpeed : typingSpeed;
    const t = setTimeout(() => setSubIndex((s) => s + (deleting ? -1 : 1)), speed);
    return () => clearTimeout(t);
  }, [subIndex, deleting, index, phrases, typingSpeed, deletingSpeed, pause]);

  return phrases[index].slice(0, subIndex);
}

export default function LandingPage() {
  const navigate = useNavigate();

  const phrases = [
    "manage attendance effortlessly",
    "apply for hostels in one click",
    "explore placements & training",
    "attend weekly AI contests",
    "build AI-powered resumes",
    "simplify fees & transactions",
  ];
  const typed = useTypewriter(phrases);

  // Add scoped body class and ensure scrolling allowed
  React.useEffect(() => {
    // Scope CSS only while this page is mounted
    document.body.classList.add("lp-active");

    // Ensure smooth scrolling, and ensure vertical scroll is allowed
    document.documentElement.style.scrollBehavior = "smooth";
    document.documentElement.style.overflowY = "auto";
    document.body.style.overflowY = "auto";

    return () => {
      document.body.classList.remove("lp-active");
      document.documentElement.style.scrollBehavior = "";
      document.documentElement.style.overflowY = "";
      document.body.style.overflowY = "";
    };
  }, []);

  // Smooth scroll to a section id, accounting for fixed navbar height
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const nav = document.querySelector(".lp-navbar");
    const navHeight = nav ? nav.getBoundingClientRect().height : 0;
    const top = el.getBoundingClientRect().top + window.pageYOffset - navHeight - 12; // small gap
    window.scrollTo({ top, behavior: "smooth" });
  };

  // IntersectionObserver for reveal animations
  React.useEffect(() => {
    const revealEls = Array.from(document.querySelectorAll(".reveal-on-scroll"));
    if (!("IntersectionObserver" in window) || revealEls.length === 0) {
      // If no IntersectionObserver, just reveal all
      revealEls.forEach((el) => el.classList.add("revealed"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            // optional: unobserve after reveal
            io.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -8% 0px", // reveal slightly before fully in view
        threshold: 0.06,
      }
    );

    revealEls.forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, []);

  return (
    <div className="lp-root">
      <header className="lp-navbar" role="navigation" aria-label="Main navigation">
        <div className="lp-nav-inner">
          <div className="lp-brand" onClick={() => scrollTo("home")}>ERP College Cloud</div>
          <nav className="lp-links" aria-label="Primary">
            <button className="lp-link" onClick={() => scrollTo("home")}>Home</button>
            <button className="lp-link" onClick={() => scrollTo("features")}>Features</button>
            <button className="lp-link" onClick={() => scrollTo("roles")}>Roles</button>
            <button className="lp-link" onClick={() => scrollTo("modules")}>Modules</button>
            <button className="lp-link" onClick={() => scrollTo("contact")}>Contact</button>
            <button className="lp-cta" onClick={() => navigate("/login")}>Login / Register</button>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="lp-hero-section">
        <div className="lp-hero-inner">
          <h1 className="lp-hero-title">Campus Cloud ERP</h1>
          <p className="lp-hero-sub">
            Unify Students, Faculty and Administration with a beautiful, secure, and extensible campus ERP.
          </p>

          <div className="lp-typewrap">
            <span className="lp-type-prefix">We help you</span>
            <span className="lp-type">{typed}</span>
            <span className="lp-cursor" aria-hidden="true">|</span>
          </div>

          <div className="lp-hero-ctas">
            <button className="lp-btn primary" onClick={() => navigate("/register")}>Get Started</button>
            <button className="lp-btn outline" onClick={() => navigate("/login")}>Sign In</button>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="lp-section">
        <div className="lp-inner">
          <h2 className="lp-section-title">Key Features</h2>

          <div className="lp-feature-grid">
            <article className="lp-card glass reveal-on-scroll">
              <h3>Attendance</h3>
              <p>Subject wise attendance, bulk mark, analytics & exportable reports.</p>
              <div className="lp-card-actions">
                <button className="chip">Open Attendance</button>
              </div>
            </article>

            <article className="lp-card glass reveal-on-scroll">
              <h3>Exams</h3>
              <p>Create question banks, schedule exams, auto-evaluate and publish results.</p>
              <div className="lp-card-actions">
                <button className="chip">Create Exam</button>
              </div>
            </article>

            <article className="lp-card glass reveal-on-scroll">
              <h3>Hostel</h3>
              <p>Room gallery, apply for hostel, track allotments & maintenance requests.</p>
              <div className="lp-card-actions">
                <button className="chip">Apply Now</button>
              </div>
            </article>

            <article className="lp-card glass reveal-on-scroll">
              <h3>Placements</h3>
              <p>Company drives, shortlists, analytics and training records.</p>
              <div className="lp-card-actions">
                <button className="chip">View Drives</button>
              </div>
            </article>

            <article className="lp-card glass reveal-on-scroll">
              <h3>Fees</h3>
              <p>Razorpay integration, receipts, installment plans and dashboards.</p>
              <div className="lp-card-actions">
                <button className="chip">Pay Fees</button>
              </div>
            </article>

            <article className="lp-card glass reveal-on-scroll">
              <h3>Grievances</h3>
              <p>Prefilled forms and category-based routing to the right department.</p>
              <div className="lp-card-actions">
                <button className="chip">Report</button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ROLES */}
      <section id="roles" className="lp-section">
        <div className="lp-inner">
          <h2 className="lp-section-title">Role-based Dashboards</h2>
          <div className="lp-roles-grid">
            <div className="role-card glass reveal-on-scroll">
              <h4>Student</h4>
              <p>Attendance, Fees, Hostel, Exam schedule, Placement updates, Contest progress.</p>
            </div>
            <div className="role-card glass reveal-on-scroll">
              <h4>Faculty</h4>
              <p>Mark attendance, evaluate exams, create resources, and manage notifications.</p>
            </div>
            <div className="role-card glass reveal-on-scroll">
              <h4>HOD / Admin</h4>
              <p>Approve grievances, review reports, allocate resources, and manage departments.</p>
            </div>
            <div className="role-card glass reveal-on-scroll">
              <h4>Warden & Accountant</h4>
              <p>Hostel allocations, maintenance, fee reconciliation, transaction oversight.</p>
            </div>
          </div>
        </div>
      </section>

      {/* MODULES */}
      <section id="modules" className="lp-section">
        <div className="lp-inner">
          <h2 className="lp-section-title">Modules & Tools</h2>
          <div className="lp-modules-grid">
            <div className="module-card glass reveal-on-scroll">
              <h4>Attendance Manager</h4>
              <p>Quick mark, history, bulk CSV import/export.</p>
            </div>
            <div className="module-card glass reveal-on-scroll">
              <h4>Exam Engine</h4>
              <p>Question bank, online exams, grading & analytics.</p>
            </div>
            <div className="module-card glass reveal-on-scroll">
              <h4>Hostel Portal</h4>
              <p>Room photos, apply, payment & allotment workflows.</p>
            </div>
            <div className="module-card glass reveal-on-scroll">
              <h4>Fees & Payments</h4>
              <p>Razorpay integration, receipts & reminders.</p>
            </div>
            <div className="module-card glass reveal-on-scroll">
              <h4>Placement Desk</h4>
              <p>Drives, CV shortlisting & interview scheduling.</p>
            </div>
            <div className="module-card glass reveal-on-scroll">
              <h4>Contest Engine</h4>
              <p>Automated quizzes, proctoring hooks, reward mapping.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="lp-section">
        <div className="lp-inner">
          <h2 className="lp-section-title">Contact & Demo</h2>
          <div className="contact-inner glass reveal-on-scroll">
            <p>For demo access or collaboration, reach out at <strong>team@example.com</strong>.</p>
            <div className="contact-actions" style={{ marginTop: 12 }}>
              <button className="lp-btn primary" onClick={() => (window.location = "mailto:team@example.com")}>Email Us</button>
              <button className="lp-btn outline" onClick={() => navigate("/register")}>Request Trial</button>
            </div>
          </div>
        </div>
      </section>

      <footer className="lp-footer">
        <div>© {new Date().getFullYear()} ERP College Cloud</div>
        <div>Built with ❤ — Student Management ERP</div>
      </footer>
    </div>
  );
}