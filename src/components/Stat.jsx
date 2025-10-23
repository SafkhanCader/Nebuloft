// src/components/Stat.jsx
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCheck, FiLayers, FiBookOpen, FiClock } from "react-icons/fi";

/**
 * Stat.jsx
 *
 * Props:
 *  - backgroundImage?: string
 *  - stripeOverlap?: boolean (default false)   -> full-width white stripe overlapping image
 *  - blurCard?: boolean (default true)         -> blurred translucent content card bg
 *
 * Behavior:
 *  - icons animate in with a slight stagger when section becomes visible
 *  - stats count up when section becomes visible (once)
 *  - background panel is taller than content and scrollable if necessary
 */

export default function Stat({
  backgroundImage,
  stripeOverlap = false,
  blurCard = true,
}) {
  const bg =
    backgroundImage ||
    "https://images.unsplash.com/photo-1506765515384-028b60a970df?q=80&w=2000&auto=format&fit=crop&s=7b6d6ea6c639b7c4bb5f6c6d1a6b2f34";

  const statsData = [
    { id: "projects", label: "Projects Delivered", value: 248 },
    { id: "clients", label: "Happy Clients", value: 132 },
    { id: "uptime", label: "Uptime (%)", value: 99 },
    { id: "support", label: "Support Tickets", value: 24 },
  ];

  const iconBlocks = [
    {
      title: "Responsive",
      desc: "Responsive, mobile-first projects built for real users.",
      Icon: FiLayers,
    },
    {
      title: "Customizable",
      desc: "Components and APIs that adapt to your product needs.",
      Icon: FiCheck,
    },
    {
      title: "Documentation",
      desc: "Clear docs, patterns and examples so your team moves faster.",
      Icon: FiBookOpen,
    },
    {
      title: "24/7 Support",
      desc: "Reliable support and runbooks to keep production running.",
      Icon: FiClock,
    },
  ];

  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [counts, setCounts] = useState(statsData.map(() => 0));
  const startedCountingRef = useRef(false);

  // IntersectionObserver to detect when section is visible
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
          }
        });
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Count-up logic: starts when inView becomes true (only once)
  useEffect(() => {
    if (!inView || startedCountingRef.current) return;
    startedCountingRef.current = true;

    const duration = 1400; // ms
    const start = performance.now();

    function easeOutCubic(x) {
      return 1 - Math.pow(1 - x, 3);
    }

    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const next = statsData.map((s) => Math.floor(s.value * easeOutCubic(t)));
      setCounts(next);
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        setCounts(statsData.map((s) => s.value));
      }
    }
    requestAnimationFrame(step);
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps

  // framer-motion variants
  const iconsContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.06 } },
  };
  const iconItem = {
    hidden: { opacity: 0, y: 14, scale: 0.98 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.2, 0.85, 0.25, 1] } },
  };
  const cardVariant = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.85, 0.25, 1] } },
  };

  return (
    <section ref={sectionRef} aria-labelledby="why-choose-us" className="relative">
      <style>{`
        .stat-wrapper { max-width: 85rem; margin: 0 auto; padding: 0 1rem; }
        .white-band { background: #ffffff; height: 56px; }

        .bg-panel {
          position: relative;
          min-height: 500px; /* intentionally taller than inner content */
          background-image: url('${bg}');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          overflow: auto;
        }

        .bg-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0,0,0,0.32) 0%, rgba(0,0,0,0.44) 100%);
        }

        /* Optional full-width stripe overlap */
        .stripe {
          position: absolute;
          left: 0;
          right: 0;
          height: 96px;
          background: #fff;
          transform: translateY(-50%);
          top: 50%; /* center by default; we offset via transform */
          z-index: 3;
          box-shadow: 0 8px 24px rgba(0,0,0,0.06);
        }

        .bg-content {
          position: relative;
          z-index: 4;
          max-width: 1200px;
          margin: 0 auto;
          padding: 64px 20px;
          color: #0f172a;
        }

        /* translucent blurred card */
        .content-card {
          ${blurCard ? "background: rgba(255,255,255,0.72); backdrop-filter: blur(8px);" : "background: #ffffff;"}
          border: 6px solid #000;
          box-shadow: 12px 12px 0 #000;
          padding: 34px;
          border-radius: 12px;
          max-width: 1100px;
          margin: 0 auto;
        }

        .section-head {
          font-weight: 900;
          font-size: 3rem;
          color: #0f172a;
          margin-bottom: 6px;
        }
        .section-sub {
          color: #374151;
          font-size: 1.02rem;
          margin-bottom: 22px;
        }

        .icon-grid {
          display: grid;
          grid-template-columns: repeat(1, minmax(0,1fr));
          gap: 18px;
        }
        @media (min-width: 640px) { .icon-grid { grid-template-columns: repeat(2,1fr); } }
        @media (min-width: 1024px) { .icon-grid { grid-template-columns: repeat(4,1fr); } }

        .icon-block { display:flex; gap:14px; align-items:flex-start; }
        .icon-box {
          width:56px; height:56px; border-radius:12px; background:#fff; position:relative; display:inline-flex; align-items:center; justify-content:center;
          box-shadow: 4px 4px 0 #000; border:3px solid #000;
        }
        .icon-gradient {
          position:absolute; inset:-2px; border-radius:14px; z-index:-1;
          background: linear-gradient(135deg, #2563eb 0%, rgba(124,58,237,0.12) 60%, #7c3aed 100%);
        }
        .icon-title { font-size:1.05rem; font-weight:700; color:#0f172a; }
        .icon-desc { color:#374151; font-size:0.95rem; }

        .stats-row {
          display:grid; grid-template-columns: repeat(2,1fr); gap:12px; margin-top:20px;
        }
        @media (min-width: 768px) { .stats-row { grid-template-columns: repeat(4,1fr); } }

        .stat-card {
          background:#fff; border:3px solid #000; box-shadow:8px 8px 0 #000; padding:16px; border-radius:8px; text-align:center;
        }
        .stat-value { font-size:1.9rem; font-weight:900; color:#000; }
        .stat-label { font-size:0.95rem; color:#374151; }

        /* Subtle focus outline for keyboard users */
        .content-card:focus-within { outline:3px solid rgba(0,0,0,0.06); }

        @media (max-width: 640px) {
          .bg-content { padding: 28px 12px; }
          .content-card { padding: 20px; }
        }
      `}</style>

      {/* top white band */}
      <div className="white-band" />

      <div className="bg-panel" role="region" aria-label="Why choose Nebuloft background panel">
        <div className="bg-overlay" aria-hidden="true" />

        {/* optional stripe overlap */}
        {stripeOverlap && <div className="stripe" aria-hidden="true" />}

        <div className="bg-content">
          {/* animate card entrance */}
          <AnimatePresence>
            <motion.div
              initial="hidden"
              animate={inView ? "show" : "hidden"}
              variants={cardVariant}
            >
              <div className="content-card" tabIndex={-1}>
                <header className="mb-6 text-center">
                  <h2 id="why-choose-us" className="section-head">
                    Why choose Nebuloft
                  </h2>
                  <p className="section-sub">
                    We blend product thinking, solid engineering and operational excellence — delivered with clarity and speed.
                  </p>
                </header>

                {/* icon blocks with framer-motion stagger */}
                <motion.div
                  variants={iconsContainer}
                  initial="hidden"
                  animate={inView ? "show" : "hidden"}
                  className="icon-grid"
                >
                  {iconBlocks.map((b, idx) => {
                    const Icon = b.Icon;
                    return (
                      <motion.div key={b.title} variants={iconItem} className="icon-block" role="listitem" aria-label={b.title}>
                        <div style={{ position: "relative" }}>
                          <div className="icon-box" aria-hidden="true">
                            <Icon size={22} />
                          </div>
                          <div className="icon-gradient" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="icon-title">{b.title}</h3>
                          <p className="icon-desc">{b.desc}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>

                {/* stats */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="stats-row"
                >
                  {statsData.map((s, i) => (
                    <div key={s.id} className="stat-card" role="group" aria-label={`${s.label} ${counts[i]}`}>
                      <div className="stat-value" aria-live="polite">{counts[i]}</div>
                      <div className="stat-label">{s.label}</div>
                    </div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* bottom white band */}
      <div className="white-band" />
    </section>
  );
}
