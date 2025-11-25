// src/pages/Resume.jsx
import React from "react";
import { motion } from "framer-motion";
import { Printer, Download } from "lucide-react";
import profileImg from "../assets/profile.jpg"; // adjust path if needed
import "../styles/resume.css";

export default function Resume() {
  const handlePrint = () => window.print();

  return (
    <div className="resume-page" role="document">
      <div className="orb orb-a" aria-hidden="true" />
      <div className="orb orb-b" aria-hidden="true" />

      <div className="resume-container">
        <motion.header
          className="resume-header"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="header-inner">
            <img
              src={profileImg}
              alt="Ajitkumar Popat Abhang"
              className="profile-img"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />

            <div className="header-info">
              <h1 className="resume-name">Ajitkumar Popat Abhang</h1>
              <p className="resume-role">Quality Assurance Officer</p>

              <div className="contact-chips" aria-label="Contact info">
                <span className="chip">
                  📧{" "}
                  <a href="mailto:abhangajitkumar@gmail.com">
                    abhangajitkumar@gmail.com
                  </a>
                </span>
                <span className="chip">
                  📞 <a href="tel:+919307221677">+91 93072 21677</a>
                </span>
                <span className="chip">📍 Satara, India</span>
              </div>
            </div>

            <div className="header-actions">
              {/* Make sure Ajitkumar_Resume.pdf is placed in public/ so this works in browser */}
              <a className="btn-outline" href="/Ajitkumar_Resume.pdf" download>
                <Download size={14} /> Download
              </a>

              <button className="btn-ghost" onClick={handlePrint}>
                <Printer size={14} /> Print
              </button>
            </div>
          </div>

          <div className="header-underline" />
        </motion.header>

        <main className="resume-grid" role="main">
          {/* LEFT COLUMN */}
          <aside className="left-col">
            <motion.article
              className="card"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="section-title">Career Objective</h2>
              <div className="card-body">
                <p>
                  To work in an environment that encourages growth and
                  professional success while utilizing my skills and knowledge
                  effectively.
                </p>
              </div>
            </motion.article>

            <motion.article
              className="card"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="section-title">Skills</h2>
              <div className="card-body">
                <ul className="skill-grid">
                  <li>GMP Documentation (SOPs, BMR/BPR, MFR)</li>
                  <li>Change Control & Deviations</li>
                  <li>IPQA & In-process Verification</li>
                  <li>MS Office, Excel (advanced)</li>
                  <li>Pharma Cloud Software</li>
                  <li>Team Leadership & Time Management</li>
                </ul>
              </div>
            </motion.article>

            <motion.article
              className="card"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="section-title">Certifications</h2>
              <div className="card-body">
                <ul className="list">
                  <li>Introduction to Pharmaceutical Regulatory Affairs</li>
                  <li>Introduction to US Pharmacopoeia (USFDA)</li>
                  <li>Poster competitions & Avishkar participation</li>
                </ul>
              </div>
            </motion.article>

            <motion.article
              className="card"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="section-title">Achievements</h2>
              <div className="card-body">
                <ul className="list">
                  <li>Expert Lecturer — National cGMP Day</li>
                  <li>Member — Alumni Association, DBATU</li>
                </ul>
              </div>
            </motion.article>
          </aside>

          {/* RIGHT COLUMN */}
          <section className="right-col">
            <motion.article
              className="card"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="section-title">Professional Experience</h2>
              <div className="card-body">
                <ul className="work-list">
                  <li>
                    <div className="work-title">
                      Zusamen Lifesciences &amp; Biomedical Research Pvt. Ltd.
                    </div>
                    <div className="muted">QA Officer — Aug 2025 – Present</div>
                    <p className="work-desc">
                      Responsible for regulatory documentation, BMR/BPR review,
                      IPQA activities and cGMP compliance across production and
                      QC.
                    </p>
                  </li>

                  <li>
                    <div className="work-title">NYSA Biomed Pvt. Ltd.</div>
                    <div className="muted">QA Officer — Nov 2023 – Jul 2025</div>
                    <p className="work-desc">
                      Managed deviation investigations, change control, sampling
                      &amp; release processes.
                    </p>
                  </li>

                  <li>
                    <div className="work-title">Wellness Medical, Akluj</div>
                    <div className="muted">Medical Assistant — 14 months</div>
                  </li>
                </ul>
              </div>
            </motion.article>

            <motion.article
              className="card"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="section-title">Educational Qualification</h2>
              <div className="card-body">
                <div className="table-wrap">
                  <table className="edu-table" aria-label="Education">
                    <thead>
                      <tr>
                        <th>Qualification</th>
                        <th>University / Board</th>
                        <th>Year</th>
                        <th>Score</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* CORRECTED: M-Pharm = Appearing, B-Pharm = 8.97 CGPA */}
                      <tr>
                        <td>M-Pharm (QA)</td>
                        <td>DBATU</td>
                        <td>2025 (Appearing)</td>
                        <td>—</td>
                      </tr>
                      <tr>
                        <td>B-Pharm</td>
                        <td>DBATU</td>
                        <td>2023</td>
                        <td>8.97 CGPA</td>
                      </tr>
                      <tr>
                        <td>HSC</td>
                        <td>Pune Board</td>
                        <td>2019</td>
                        <td>59.08%</td>
                      </tr>
                      <tr>
                        <td>SSC</td>
                        <td>Pune Board</td>
                        <td>2017</td>
                        <td>67.60%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.article>

            <motion.article
              className="card"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="section-title">Job Responsibilities</h2>
              <div className="card-body">
                <h4 className="sub">A) Documentation</h4>
                <ul className="list">
                  <li>Regulatory Documentation, SOPs, APQR, MFRs</li>
                  <li>BMRs, BPRs &amp; COA compilation and issuance</li>
                </ul>

                <h4 className="sub">B) QMS</h4>
                <ul className="list">
                  <li>Handling Deviations, Change Control Management</li>
                  <li>Risk / Impact Assessment, Format &amp; Register issuance</li>
                </ul>

                <h4 className="sub">C) IPQA Activities</h4>
                <ul className="list">
                  <li>Line clearance, verification of in-process checks</li>
                  <li>Sampling &amp; stability sample handling</li>
                </ul>
              </div>
            </motion.article>

           

            <motion.article
              className="card"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="section-title">Publications</h2>
              <div className="card-body">
                <ul className="list">
                  <li>
                    Patent: Anti-ulcer bioactive compound delivery system
                  </li>
                  <li>
                    Research: Polyherbal Antitussive Medicated Chocolate
                  </li>
                  <li>Review: Equipment in Pharmaceutical Industry</li>
                </ul>
              </div>
            </motion.article>

            <motion.article
              className="card"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="section-title">Personal Details</h2>
              <div className="card-body">
                <ul className="list">
                  <li>DOB: 02 Oct 2001</li>
                  <li>Marital Status: Unmarried</li>
                  <li>Languages: English, Marathi, Hindi</li>
                  <li>Address: Vidani, Phaltan, Satara</li>
                </ul>
              </div>
            </motion.article>
          </section>
        </main>

        <motion.footer
          className="resume-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          © 2025 Ajitkumar Popat Abhang
        </motion.footer>
      </div>
    </div>
  );
}
