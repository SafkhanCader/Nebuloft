// src/components/Footer.jsx
import React from "react";

export default function Footer({
  backgroundImage = "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2000&auto=format&fit=crop&s=4b1a2c3d5e6f7a8b9c0d",
}) {
  return (
    <footer className="relative" aria-labelledby="footer-heading">
      <style>{`
        /* full-bleed blurred background image behind footer content */
        .footer-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
        }
        .footer-bg__img {
          position: absolute;
          inset: 0;
          background-image: url('${backgroundImage}');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          transform: scale(1.06);
          filter: blur(6px) saturate(0.95) contrast(0.98);
          will-change: transform, filter;
        }
        .footer-bg__overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(255,255,255,0.72) 0%, rgba(245,249,255,0.6) 60%, rgba(10,12,20,0.08) 100%);
        }

        /* main container sits above background */
        .footer-container {
          position: relative;
          z-index: 2;
          max-width: 85rem;
          margin: 0 auto;
          padding: 3rem 1rem;
        }

        /* Section Titles */
        .footer-title {
          font-weight: 900;
          text-transform: uppercase;
          font-size: 0.9rem;
          letter-spacing: 0.05em;
          color: #000;
        }

        /* Links */
        .footer-link {
          color: #1f2937;
          font-weight: 600;
          text-decoration: none;
          display: inline-block;
          position: relative;
          transition: transform 0.28s, box-shadow 0.28s;
        }
        .footer-link:hover {
          transform: translate(-3px, -3px);
          box-shadow: 4px 4px 0 #000;
        }

        /* Buttons */
        .footer-btn {
          border: 3px solid #000;
          background: #000;
          color: #fff;
          padding: 8px 14px;
          font-size: 14px;
          font-weight: 900;
          text-transform: uppercase;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: transform 0.28s, box-shadow 0.28s;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: 6px 6px 0 #000;
          text-decoration: none;
        }
        .footer-btn:hover {
          transform: translate(-5px, -5px);
          box-shadow: 12px 12px 0 #000;
        }
        .footer-btn::before {
          content: "Sure?";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 105%;
          background-color: #5ad641;
          color: #000;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: translateY(100%);
          transition: transform 0.28s;
        }
        .footer-btn:hover::before {
          transform: translateY(0);
        }

        /* Social Icons */
        .social-link {
          width: 46px;
          height: 46px;
          border: 3px solid #000;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #000;
          background: #fff;
          transition: transform 0.28s, box-shadow 0.28s, background 0.18s;
          text-decoration: none;
        }
        .social-link:hover {
          transform: translate(-4px, -4px);
          box-shadow: 6px 6px 0 #000;
          background: #5ad641; /* pop on hover */
          color: #000;
        }

        /* layout */
        .footer-top {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        @media (min-width: 768px) {
          .footer-top { flex-direction: row; align-items: flex-start; justify-content: space-between; }
        }

        .footer-links { display:flex; gap:2.5rem; }
        .footer-links ul { margin:0; padding:0; list-style:none; }
        .footer-links h4 { margin:0 0 0.5rem 0; }

        .bottom-bar {
          margin-top: 2rem;
          border-top: 1px solid rgba(0,0,0,0.06);
          padding-top: 1rem;
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:1rem;
          flex-wrap:wrap;
        }

        /* reduce motion preference */
        @media (prefers-reduced-motion: reduce) {
          .footer-bg__img { transition: none !important; transform: none !important; }
          .footer-btn, .social-link, .footer-link { transition: none !important; }
        }
      `}</style>

      {/* blurred/zoomed background image + overlay */}
      <div className="footer-bg" aria-hidden="true">
        <div className="footer-bg__img" />
        <div className="footer-bg__overlay" />
      </div>

      <div className="footer-container">
        <div className="footer-top">
          <div style={{ maxWidth: 320 }}>
            
            <a href="#home" style={{ display: "inline-block", textDecoration: "none" }}>
              <span style={{ fontSize: 24, fontWeight: 800, color: "#000" }}>Nebuloft</span>
            </a>
            <p style={{ marginTop: 8, color: "#374151" }}>
              Building cloud-native apps and delightful experiences.
            </p>

            <div style={{ marginTop: 16 }}>
              <a href="#contact" className="footer-btn" aria-label="Contact us">Contact Us</a>
            </div>
          </div>

          <div className="footer-links" style={{ gap: 40 }}>
            <div>
              <h4 className="footer-title">Product</h4>
              <ul>
                <li style={{ marginTop: 12 }}><a className="footer-link" href="#features">Features</a></li>
                <li style={{ marginTop: 8 }}><a className="footer-link" href="#pricing">Pricing</a></li>
                <li style={{ marginTop: 8 }}><a className="footer-link" href="#roadmap">Roadmap</a></li>
              </ul>
            </div>

            <div>
              <h4 className="footer-title">Company</h4>
              <ul>
                <li style={{ marginTop: 12 }}><a className="footer-link" href="#about">About</a></li>
                <li style={{ marginTop: 8 }}><a className="footer-link" href="#careers">Careers</a></li>
                <li style={{ marginTop: 8 }}><a className="footer-link" href="#contact">Contact</a></li>
              </ul>
            </div>
          </div>

          {/* Social icons column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-end" }}>
            <div style={{ display: "flex", gap: 10 }}>
              {/* Twitter */}
              <a className="social-link" href="https://twitter.com" aria-label="Twitter">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.43 1s-1.91 1.16-3.4 1.6A4.48 4.48 0 0 0 12 6.47v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </a>

              {/* GitHub */}
              <a className="social-link" href="https://github.com" aria-label="GitHub">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 .5C5.65.5.5 5.66.5 12.02c0 5.08 3.29 9.38 7.86 10.89.57.1.78-.25.78-.55 0-.27-.01-1-.02-1.96-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.27-1.68-1.27-1.68-1.04-.71.08-.69.08-.69 1.15.08 1.76 1.18 1.76 1.18 1.02 1.74 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.52-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.06 0 0 .96-.31 3.15 1.18a10.97 10.97 0 0 1 5.72 0c2.19-1.5 3.15-1.18 3.15-1.18.62 1.59.23 2.77.11 3.06.73.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.25 5.66.41.36.77 1.07.77 2.16 0 1.56-.01 2.82-.01 3.2 0 .3.21.66.79.55C20.21 21.4 23.5 17.1 23.5 12.02 23.5 5.66 18.35.5 12 .5z" stroke="currentColor" strokeWidth="0.6" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a className="social-link" href="https://linkedin.com" aria-label="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-14h4v2.3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  <rect x="2" y="5" width="4" height="14" rx="1" stroke="currentColor" strokeWidth="1.2"/>
                </svg>
              </a>

              {/* Instagram */}
              <a className="social-link" href="https://instagram.com" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.2" />
                  <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M17.5 6.5h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </a>

              {/* YouTube */}
              <a className="social-link" href="https://youtube.com" aria-label="YouTube">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z" stroke="currentColor" strokeWidth="0.9" />
                  <path d="M10 15l5-3-5-3v6z" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>

            <div style={{ fontSize: 12, color: "#374151" }}>
              Follow us
            </div>
          </div>
        </div>

        <div className="bottom-bar">
          <div style={{ color: "#000", fontSize: 16 }}>
            © {new Date().getFullYear()} Nebuloft. All rights reserved.
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <a className="footer-link" href="#privacy">Privacy</a>
            <a className="footer-link" href="#terms">Terms</a>
            <a className="footer-link" href="#support">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
