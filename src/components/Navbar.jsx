// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Close mobile menu on window resize > md (keeps things tidy)
  useEffect(() => {
    function onResize() {
      if (window.innerWidth >= 768) setOpen(false);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50"
      aria-label="Main Navigation"
    >
      {/* Local CSS to match card/hero button styles and provide professional nav visuals */}
      <style>{`
        /* Nav shell */
        .nav-bar {
          background: rgba(255,255,255,0.96);
          backdrop-filter: saturate(1.1) blur(6px);
          border-bottom: 5px solid rgba(0,0,0,0.06);
        }

        .nav-container {
          max-width: 85rem;
          margin-left: auto;
          margin-right: auto;
          padding-left: 1rem;
          padding-right: 1rem;
        }

        /* Brand */
        .brand {
          font-weight: 900;
          font-size: 1.125rem;
          letter-spacing: -0.01em;
          color: #000;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
        }
        .brand-sub {
          font-size: 0.875rem;
          color: #4b5563; /* gray-600 */
          font-weight: 600;
        }

        /* Primary button (matches .card__button style) */
        .nav-btn {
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
          height: 40px;
          box-shadow: 6px 6px 0 #000;
          text-decoration: none;
        }
        .nav-btn:hover {
          transform: translate(-5px, -5px);
          box-shadow: 12px 12px 0 #000;
        }
        .nav-btn:active {
          transform: scale(0.97);
        }
        /* green overlay (same effect as card__button::before) */
        .nav-btn::before {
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
        .nav-btn:hover::before {
          transform: translateY(0);
        }

        /* Secondary / ghost button (white bg, black border) */
        .nav-btn.secondary {
          background: #fff;
          color: #000;
          border: 3px solid #000;
          box-shadow: 6px 6px 0 #000;
        }
        .nav-btn.secondary::before {
          /* optional: same green overlay for secondary too */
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
        .nav-btn.secondary:hover::before {
          transform: translateY(0);
        }
        .nav-link {
          color: #1f2937; /* gray-800 */
          text-decoration: none;
          font-weight: 600;
        }
        .nav-link:hover { text-decoration: underline; }

        /* Mobile menu */
        .mobile-panel {
          background: rgba(255,255,255,0.98);
          border-top: 1px solid rgba(0,0,0,0.04);
          padding: 0.75rem;
        }
        .mobile-link {
          padding: 0.5rem 0.75rem;
          border-radius: 8px;
          font-weight: 600;
          color: #111827;
          text-decoration: none;
          display: block;
        }
        .mobile-link:hover {
          background: rgba(0,0,0,0.03);
        }

        /* small responsive spacing fix so content isn't hidden under fixed nav:
           the page using this nav should add padding-top: 4rem (or the height) to the main wrapper.
           Alternatively you can set a spacer here. */
      `}</style>

      <div className="nav-bar">
        <div className="nav-container px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand */}
            <div className="flex items-center gap-4">
              <a href="#home" className="brand flex items-center gap-2" aria-label="Nebuloft home">
                {/* Replace with your actual logo file */}
                <img
                  src="images/Nebuloft1.jpg"   // <-- put your logo inside public/assets/logo.png
                  alt="Nebuloft Logo"
                  className="w-45 h-45 object-contain"
                />
              </a>
            </div>


            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-8">
              <div className="flex items-center gap-6">
                <a href="#home" className="nav-link">Home</a>
                <a href="#services" className="nav-link">Services</a>
                <a href="#features" className="nav-link">Features</a>
                <a href="#pricing" className="nav-link">Pricing</a>
                <a href="#newsletter" className="nav-link">Newsletter</a>
                <a href="#faq" className="nav-link">FAQ</a>
              </div>

              {/* Right-side CTA buttons */}
              <div className="flex items-center gap-3">
                <a href="#contact" className="nav-btn secondary" aria-label="Contact us">
                  Contact
                </a>

                <a href="#services" className="nav-btn" aria-label="Get started">
                  Get Started
                </a>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label="Toggle menu"
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:bg-gray-100"
              >
                {open ? (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 6L6 18" />
                    <path d="M6 6l12 12" />
                  </svg>
                ) : (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 12h18" />
                    <path d="M3 6h18" />
                    <path d="M3 18h18" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile panel */}
          {open && (
            <div id="mobile-menu" className="mobile-panel md:hidden">
              <div className="flex flex-col gap-2">
                <a href="#home" className="mobile-link" onClick={() => setOpen(false)}>Home</a>
                <a href="#products" className="mobile-link" onClick={() => setOpen(false)}>Products</a>
                <a href="#services" className="mobile-link" onClick={() => setOpen(false)}>Services</a>
                <a href="#blog" className="mobile-link" onClick={() => setOpen(false)}>Blog</a>
                <a href="#contact" className="mobile-link" onClick={() => setOpen(false)}>Contact</a>

                <div className="mt-2 flex flex-col gap-2">
                  <a
                    href="#contact"
                    className="nav-btn secondary w-full text-center"
                    onClick={() => setOpen(false)}
                    aria-label="Contact us"
                  >
                    Contact
                  </a>

                  <a
                    href="#services"
                    className="nav-btn w-full text-center"
                    onClick={() => setOpen(false)}
                    aria-label="Get started"
                  >
                    Get Started
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
