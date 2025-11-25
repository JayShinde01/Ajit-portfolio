// src/pages/Home.jsx
import React, { useEffect, useRef, useState } from "react";
import { Button } from "antd";
import { motion } from "framer-motion";
import { FileText, Github, Linkedin, Mail } from "lucide-react";
import "../styles/home.css";
import profileImg from "../assets/profile.jpg"; // replace with /jay.jpg if you prefer

export default function Home() {
  const roles = ["Quality Assurance Officer", "M.Pharm (QA) (Appearing)", "cGMP | QMS | IPQA"];
  const [currentRole, setCurrentRole] = useState(0);
  const [showWelcome, setShowWelcome] = useState(false);

  // section refs
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const skillsRef = useRef(null);
  const experienceRef = useRef(null);
  const educationRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    const t = setInterval(() => setCurrentRole((p) => (p + 1) % roles.length), 3000);
    return () => clearInterval(t);
  }, []);

  const scrollTo = (ref) => ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  // small welcome (disabled by default) — set showWelcome true to show
  useEffect(() => {
    if (!showWelcome) return;
    const timer = setTimeout(() => setShowWelcome(false), 2400);
    return () => clearTimeout(timer);
  }, [showWelcome]);

  return (
    <div className="home-root">
      {/* Hero */}
      <section className="hero">
        {/* orbs */}
        <motion.div className="orb orb-left" animate={{ x: [0, 120, 0], y: [0, 80, 0] }} transition={{ repeat: Infinity, duration: 12 }} />
        <motion.div className="orb orb-right" animate={{ x: [0, -120, 0], y: [0, -60, 0] }} transition={{ repeat: Infinity, duration: 14 }} />

        <div className="hero-inner">
          <motion.div className="hero-left" initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="hero-title">
              Hi — I’m <span className="name-gradient">Ajitkumar Popat Abhang</span>
            </h1>

            <motion.p key={currentRole} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="hero-sub">
              {roles[currentRole]}
            </motion.p>

            <p className="hero-tagline">
              Quality-driven QA professional with hands-on expertise in cGMP documentation, QMS, IPQA and regulatory compliance.
            </p>

            <div className="hero-actions">
              <a href="/Ajitkumar_Resume.pdf" download>
                <Button type="primary" shape="round" size="large" className="cta-btn">Download Resume</Button>
              </a>
              <Button shape="round" size="large" className="cta-ghost" onClick={() => scrollTo(contactRef)}>Get in touch</Button>
            </div>

            <div className="hero-chips">
              <span className="chip">📧 abhangajitkumar@gmail.com</span>
              <span className="chip">📞 +91 93072 21677</span>
              <span className="chip">📍 Satara, India</span>
            </div>

            <div className="socials">
              <a href="https://github.com/" target="_blank" rel="noreferrer" className="social">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="social">
                <Linkedin size={20} />
              </a>
              <a href="mailto:abhangajitkumar@gmail.com" className="social">
                <Mail size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div className="hero-right" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <motion.img src={profileImg} alt="Ajitkumar" className="hero-photo" initial={{ scale: 1 }} animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4 }} />
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section ref={aboutRef} className="section card-section">
        <div className="container">
          <h2 className="section-head">About</h2>
          <div className="about-grid">
            <p>
              I’m a Quality Assurance professional with a strong background in cGMP documentation, QMS, and IPQA activities in pharmaceutical manufacturing. I prepare regulatory dossiers (SOPs, APQR, MFR), manage deviations & change control, and lead cross-functional quality reviews to ensure product safety and compliance.
            </p>

            <div className="about-highlights">
              <div className="highlight">
                <strong>Expert Lecturer</strong>
                <span>— National cGMP Day</span>
              </div>
              <div className="highlight">
                <strong>Patent</strong>
                <span>— Anti-ulcer bioactive compound delivery system</span>
              </div>
              <div className="highlight">
                <strong>Research</strong>
                <span>— Polyherbal Antitussive Medicated Chocolate</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section ref={projectsRef} className="section card-section dark">
        <div className="container">
          <h2 className="section-head">Featured Work</h2>

          <div className="projects-grid">
            <article className="project-card">
              <div className="project-meta">Patent</div>
              <h3>Anti-ulcer bioactive compound delivery system</h3>
              <p>Invented a delivery system to improve bioavailability of anti-ulcer agents; prepared patent documentation and technical dossier.</p>
              <div className="tags"><span>R&D</span><span>Regulatory Writing</span></div>
            </article>

            <article className="project-card">
              <div className="project-meta">Research</div>
              <h3>Polyherbal Antitussive Medicated Chocolate</h3>
              <p>Formulated an antitussive chocolate matrix with stability testing and sensory evaluation.</p>
              <div className="tags"><span>Formulation</span><span>Stability</span></div>
            </article>

            <article className="project-card">
              <div className="project-meta">Tooling (concept)</div>
              <h3>QA Deviations Dashboard (Concept)</h3>
              <p>Concept dashboard to track deviations, CAPA, and stability samples.</p>
              
            </article>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section ref={skillsRef} className="section">
        <div className="container">
          <h2 className="section-head">Skills</h2>
          <div className="skill-grid full">
            <div className="skill-col">
              <h4>Domain</h4>
              <ul>
                <li>Quality Assurance (QA), cGMP, IPQA</li>
                <li>Documentation: SOPs, BMR/BPR, APQR</li>
                <li>Change Control, Deviations, CAPA</li>
              </ul>
            </div>

            <div className="skill-col">
              <h4>Tools & Office</h4>
              <ul>
                <li>MS Word, Excel (advanced)</li>
                <li>Pharma Cloud Software</li>
                <li>Stability & Lab documentation</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section ref={experienceRef} className="section card-section">
        <div className="container">
          <h2 className="section-head">Experience</h2>

          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-left">Aug 2025 — Present</div>
              <div className="timeline-right">
                <h3>QA Officer — Zusamen Lifesciences & Biomedical Research Pvt. Ltd.</h3>
                <p>Prepared regulatory dossiers and SOPs; led IPQA and managed production/QC documentation.</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-left">Nov 2023 — Jul 2025</div>
              <div className="timeline-right">
                <h3>QA Officer — NYSA Biomed Pvt. Ltd.</h3>
                <p>Handled deviations, change control, and APQR-related documentation.</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-left">— 14 months</div>
              <div className="timeline-right">
                <h3>Medical Assistant — Wellness Medical, Akluj</h3>
                <p>Assisted clinical processes and supported documentation & sample handling.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section ref={educationRef} className="section">
        <div className="container">
          <h2 className="section-head">Education</h2>
          <div className="edu-cards">
            <div className="edu-card"><strong>M-Pharm (QA)</strong><span>DBATU — 2025 (Appearing) — 8.97 CGPA</span></div>
            <div className="edu-card"><strong>B-Pharm</strong><span>DBATU — 2023</span></div>
            <div className="edu-card"><strong>HSC</strong><span>Pune Board — 2019 — 59.08%</span></div>
            <div className="edu-card"><strong>SSC</strong><span>Pune Board — 2017 — 67.60%</span></div>
          </div>
        </div>
      </section>

      {/* Publications */}
      <section className="section card-section dark">
        <div className="container">
          <h2 className="section-head">Publications & Patents</h2>
          <ul className="list">
            <li><strong>Patent:</strong> Anti-ulcer bioactive compound delivery system</li>
            <li><strong>Research:</strong> Polyherbal Antitussive Medicated Chocolate</li>
            <li><strong>Review:</strong> Equipment in Pharmaceutical Industry</li>
          </ul>
        </div>
      </section>

     

      {/* Contact */}
<section ref={contactRef} className="section contact-section">
  <div className="container">

    <motion.h2
      className="section-head text-gradient"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      📫 Contact Me
    </motion.h2>

    <motion.p
      className="contact-intro"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2, duration: 0.7 }}
    >
      Feel free to reach out for opportunities, collaborations, or questions!
    </motion.p>

    <div className="contact-cards-grid">
      {[
        {
          name: "Email",
          icon: <Mail size={24} />,
          link: "mailto:abhangajitkumar@gmail.com",
          display: "abhangajitkumar@gmail.com",
        },
        {
          name: "LinkedIn",
          icon: <Linkedin size={24} />,
          link: "https://www.linkedin.com/in/ajitkumar-abhang",
          display: "linkedin.com/ajitkumar-abhang",
        },
        {
          name: "Phone",
          icon: <Mail size={24} />,
          link: "tel:+919307221677",
          display: "+91 93072 21677",
        },
        {
          name: "Location",
          icon: <FileText size={24} />,
          link: "#",
          display: "Satara, Maharashtra",
        },
      ].map((c, index) => (
        <motion.a
          key={index}
          href={c.link}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1, duration: 0.6 }}
          whileHover={{ scale: 1.05, y: -5 }}
        >
          <div className="contact-card-icon">{c.icon}</div>
          <div className="contact-card-info">
            <h3 className="contact-card-title">{c.name}</h3>
            <p className="contact-card-sub">{c.display}</p>
          </div>
        </motion.a>
      ))}
    </div>

  </div>
</section>

      <footer className="site-footer">
        © 2025 Ajitkumar Popat Abhang
      </footer>
    </div>
  );
}
