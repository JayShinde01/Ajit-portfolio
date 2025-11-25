// src/App.jsx (Simplified & easy-to-read)
import React, { Suspense, lazy, useState } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { Menu, X, Download, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// styles (keep these files in place)
import "./styles/global.css";
import "./styles/resume.css";
import "./styles/home.css";

// pages (lazy for faster initial load)
const Home = lazy(() => import("./pages/Home"));
const Resume = lazy(() => import("./pages/Resume"));

/*
 IMPORTANT:
 The uploaded resume file is at: /mnt/data/Ajitkumar_Resume.pdf
 Your deployment/tooling will convert that local path into a served URL.
 We use that path here so your tool can transform it when building/deploying.
*/
const RESUME_FILE_PATH = "/mnt/data/Ajitkumar_Resume.pdf";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Topbar open={menuOpen} setOpen={setMenuOpen} resumeHref={RESUME_FILE_PATH} />

        <main className="main-content">
          <Suspense fallback={<div className="loading">Loading…</div>}>
            <AnimatePresence mode="wait">
              <Routes>
                <Route
                  path="/"
                  element={
                    <PageWrapper key="home">
                      <Home />
                    </PageWrapper>
                  }
                />
                <Route
                  path="/resume"
                  element={
                    <PageWrapper key="resume">
                      <Resume />
                    </PageWrapper>
                  }
                />
                <Route
                  path="*"
                  element={
                    <PageWrapper key="404">
                      <NotFound />
                    </PageWrapper>
                  }
                />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </main>
      </div>
    </BrowserRouter>
  );
}

/* ------------------ Topbar Component (small & clear) ------------------ */
function Topbar({ open, setOpen, resumeHref }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand-link" href="/" aria-label="Home">
          <span className="brand-logo" aria-hidden="true">🔬</span>
          <span className="brand-text">Ajitkumar Abhang</span>
        </a>

        {/* simple nav: links + download */}
        <nav className={`nav ${open ? "nav--open" : ""}`} aria-label="Main navigation">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? "nav-link--active" : ""}`} onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/resume" className={({ isActive }) => `nav-link ${isActive ? "nav-link--active" : ""}`} onClick={() => setOpen(false)}>Resume</NavLink>

          {/* Use the uploaded file path here. Your tool will convert it to a URL. */}
          <a className="nav-link" href={resumeHref} download>
            <Download size={14} style={{ marginRight: 8 }} /> Download
          </a>

          {/* Scroll-to-contact can be handled in the Home component; this is a simple link */}
          <a className="nav-link" href="#contact" onClick={() => setOpen(false)}>
            <FileText size={14} style={{ marginRight: 8 }} /> Contact
          </a>
        </nav>

        {/* mobile hamburger */}
        <button className="hamburger" onClick={() => setOpen((s) => !s)} aria-label="Toggle menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}

/* ------------------ PageWrapper: small animation for route changes ------------------ */
function PageWrapper({ children, key }) {
  return (
    <motion.div
      key={key}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.32 }}
      className="page-wrap"
    >
      {children}
    </motion.div>
  );
}

/* ------------------ NotFound ------------------ */
function NotFound() {
  return (
    <div className="centered-404">
      <h2>Page not found</h2>
      <p>Oops — the page you’re looking for doesn’t exist.</p>
      <NavLink to="/" className="btn-outline">Go home</NavLink>
    </div>
  );
}
