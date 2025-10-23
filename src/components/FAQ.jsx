// src/components/FAQ.jsx
import React, { useState, useRef, useEffect } from "react";

/**
 * src/components/FAQ.jsx
 *
 * - Background image visible (light overlay)
 * - Card uses translucent background + backdrop-filter blur so the image shows through
 * - Same brand language: bold black border, offset shadow, green CTA overlay
 * - Accessible accordion
 *
 * Props:
 *  - backgroundImage?: string (optional)
 *  - cardBlur?: number (optional) amount of blur in px (default 8)
 */

const DEFAULT_BG =
  "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=2000&auto=format&fit=crop&s=1a2b3c4d5e6f7a8b9c0d";

const FAQ_ITEMS = [
  {
    q: "How does Nebuloft approach new projects?",
    a:
      "We start with a short discovery session to understand your goals, constraints and success metrics. From there we propose a phased plan that delivers measurable value quickly — prototypes, validated features, and clear engineering milestones.",
  },
  {
    q: "What industries do you have experience with?",
    a:
      "We’ve worked across SaaS, FinTech, IoT/hardware, retail analytics and healthcare. Our teams focus on production-readiness, observability, and compliance where applicable.",
  },
  {
    q: "How do you price engagements?",
    a:
      "We price per engagement model — fixed-price for scoped discovery and MVPs, monthly retainers for managed products, and time-and-materials for open-ended work. We also offer pre-packaged plans for smaller projects.",
  },
  {
    q: "Do you provide ongoing support & SRE?",
    a:
      "Yes — we can provide SLA-backed support, runbook handover, and SRE services including monitoring, alerting, and incident response rotations.",
  },
  {
    q: "How quickly can we get started?",
    a:
      "We can run a short discovery and kickoff within 1–2 weeks depending on availability and scope. For urgent pilots we can often start faster — contact us and we’ll triage your needs.",
  },
];

export default function FAQ({ backgroundImage = DEFAULT_BG, cardBlur = 8 }) {
  const [openIndex, setOpenIndex] = useState(0); // first open by default
  const containerRef = useRef(null);

  // keyboard nav: arrow up/down to move focus between headings
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    function onKey(e) {
      const headings = Array.from(el.querySelectorAll('[role="button"].faq-toggle'));
      if (!headings.length) return;
      const active = document.activeElement;
      const idx = headings.indexOf(active);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        const next = headings[(idx + 1) % headings.length];
        next.focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prev = headings[(idx - 1 + headings.length) % headings.length];
        prev.focus();
      } else if ((e.key === "Enter" || e.key === " ") && idx >= 0) {
        e.preventDefault();
        headings[idx].click();
      }
    }
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, []);

  function toggle(i) {
    setOpenIndex((prev) => (prev === i ? -1 : i));
  }

  return (
    <section id="faq" aria-labelledby="faq-heading" className="relative">
      <style>{`
        :root { --card-blur: ${cardBlur}px; }

        /* Background image (full-bleed) — keep it visible (no heavy blur) */
        .faq-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
        }
        .faq-bg__img {
          position: absolute;
          inset: 0;
          background-image: url('${backgroundImage}');
          background-size: cover;
          background-position: center;
          transform: scale(1.03);
          filter: saturate(0.95) contrast(0.98);
          will-change: transform, filter;
        }
        /* subtle overlay to ensure contrast but not hide image */
        .faq-bg__overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(7,10,14,0.16) 0%, rgba(7,10,14,0.28) 100%);
          mix-blend-mode: normal;
        }

        /* wrapper sits above background */
        .faq-container {
          position: relative;
          z-index: 2;
          max-width: 85rem;
          margin: 0 auto;
          padding: 4rem 1rem;
        }

        /*
         * Card: translucent + backdrop blur so background image is visible through the card.
         * Also keep heavy black border and offset shadow for the brand look.
         * Provide a solid fallback for browsers that don't support backdrop-filter.
         */
        .faq-card {
          max-width: 1100px;
          margin: 0 auto;
          /* translucent surface */
          background: linear-gradient(rgba(255,255,255,0.48), rgba(255,255,255,0.36));
          /* backdrop blur (primary effect) */
          -webkit-backdrop-filter: blur(var(--card-blur)) saturate(1.06);
          backdrop-filter: blur(var(--card-blur)) saturate(1.06);
          /* fallback border + shadow remain strong */
          border: 6px solid rgba(0,0,0,0.9);
          box-shadow: 12px 12px 0 #000;
          padding: 28px;
          border-radius: 12px;
        }

        /* For browsers without backdrop-filter, increase the opacity slightly for readability */
        @supports not ((-webkit-backdrop-filter: blur(1px)) or (backdrop-filter: blur(1px))) {
          .faq-card { background: rgba(255,255,255,0.94); }
        }

        .faq-head {
          display:flex;
          justify-content:space-between;
          align-items:baseline;
          gap:12px;
          margin-bottom: 18px;
        }

        .faq-title {
          font-size: 1.75rem;
          font-weight: 900;
          color: #0f172a;
          margin:0;
        }
        .faq-sub {
          color: #374151;
          margin:0;
        }

        /* accordion list */
        .faq-list { display: grid; gap: 12px; margin-top: 12px; }
        .faq-item {
          border-radius: 8px;
          overflow: hidden;
          background: rgba(255,255,255,0.8); /* keep answers readable even across translucent card */
          border: 3px solid rgba(0,0,0,0.06);
        }

        /* question row */
        .faq-toggle {
          display:flex;
          align-items:center;
          gap:12px;
          width:100%;
          padding: 14px 16px;
          background: transparent;
          border: none;
          cursor: pointer;
          text-align:left;
          transition: transform 0.22s, box-shadow 0.22s;
          outline: none;
        }
        .faq-toggle:focus {
          box-shadow: 0 8px 24px rgba(0,0,0,0.08);
        }

        .faq-toggle .q-text {
          flex: 1;
          font-weight: 800;
          color: #0f172a;
          text-transform: none;
        }

        .faq-toggle .caret {
          width: 36px;
          height: 36px;
          border-radius: 999px;
          display: inline-flex;
          align-items:center;
          justify-content:center;
          border: 3px solid #000;
          box-shadow: 6px 6px 0 #000;
          background: #fff;
          transition: transform 0.28s, background 0.2s;
          flex-shrink: 0;
        }
        .faq-toggle[aria-expanded="true"] .caret {
          transform: rotate(180deg) translateY(2px);
          background: #5ad641;
          color: #000;
        }

        /* answer */
        .faq-answer {
          padding: 0 16px 16px 16px;
          color: #374151;
          line-height: 1.6;
          font-size: 0.98rem;
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.36s cubic-bezier(.2,.9,.2,1), opacity 0.24s ease;
          opacity: 0;
          background: transparent; /* keep it showing through */
        }
        .faq-answer.open {
          opacity: 1;
        }

        /* CTA footer inside card */
        .faq-cta {
          margin-top: 18px;
          display:flex;
          gap:12px;
          align-items:center;
          justify-content: space-between;
          flex-wrap:wrap;
        }
        .btn-primary {
          border: 3px solid #000;
          background: #000;
          color: #fff;
          padding: 10px 14px;
          font-weight: 900;
          text-transform: uppercase;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          box-shadow: 6px 6px 0 #000;
          border-radius: 6px;
        }
        .btn-primary::before {
          content: "Sure?";
          position: absolute; left:0; top:0; width:100%; height:110%; background:#5ad641; color:#000; display:flex; align-items:center; justify-content:center; transform: translateY(100%); transition: transform 0.28s;
        }
        .btn-primary:hover::before { transform: translateY(0); }
        .btn-primary:hover { transform: translate(-4px,-4px); box-shadow: 10px 10px 0 #000; }
        .btn-ghost {
          padding: 10px 12px;
          border: 3px solid #000;
          background: #fff;
          color: #000;
          font-weight: 800;
          border-radius: 6px;
        }

        /* reduce motion */
        @media (prefers-reduced-motion: reduce) {
          .faq-bg__img { transition: none !important; transform: none !important; filter: none !important; }
          .faq-toggle, .faq-answer, .btn-primary { transition: none !important; }
        }

        /* responsive spacing */
        @media (max-width: 640px) {
          .faq-container { padding: 2.5rem 1rem; }
          .faq-card { padding: 20px; }
        }
      `}</style>

      {/* background */}
      <div className="faq-bg" aria-hidden="true">
        <div className="faq-bg__img" />
        <div className="faq-bg__overlay" />
      </div>

      <div className="faq-container">
        <div className="faq-card" ref={containerRef}>
          <div className="faq-head">
            <div>
              <h2 id="faq-heading" className="faq-title">Frequently asked questions</h2>
              <p className="faq-sub">Answers to the questions we hear most often — still need help? Reach out.</p>
            </div>
            
          </div>

          <div className="faq-list" role="list" aria-labelledby="faq-heading">
            {FAQ_ITEMS.map((it, i) => {
              const contentId = `faq-content-${i}`;
              const btnId = `faq-btn-${i}`;
              const isOpen = openIndex === i;
              return (
                <div className="faq-item" key={i} role="listitem">
                  <button
                    id={btnId}
                    type="button"
                    aria-controls={contentId}
                    aria-expanded={isOpen}
                    onClick={() => toggle(i)}
                    className="faq-toggle faq-toggle"
                    role="button"
                    tabIndex={0}
                  >
                    <div className="q-text">{it.q}</div>
                    <div className="caret" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </div>
                  </button>

                  <div
                    id={contentId}
                    role="region"
                    aria-labelledby={btnId}
                    className={`faq-answer ${isOpen ? "open" : ""}`}
                    style={
                      isOpen
                        ? { maxHeight: "400px", transitionTimingFunction: "cubic-bezier(.2,.9,.2,1)" }
                        : { maxHeight: 0 }
                    }
                  >
                    <div style={{ paddingTop: 8 }}>{it.a}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* small CTA/footer inside card */}
          <div className="faq-cta" aria-hidden>
            <div style={{ color: "#374151", fontSize: 14 }}>
              Can’t find what you need? We’re happy to help — reach out for personalized answers.
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <a href="#contact" className="btn-primary" aria-label="Contact us">Get support</a>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
