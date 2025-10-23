// src/components/Features.jsx
import React, { useMemo, useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FiChevronDown, FiArrowRight } from "react-icons/fi";

/**
 * Features.jsx
 *
 * - Single-file professional Features component
 * - Uses react-icons for UI affordances
 * - Shows 4 feature cards initially; "Load more" reveals the rest
 * - Heavy-border / offset-shadow card aesthetic (embedded CSS)
 * - Framer Motion staggered entrance + hover (respects prefers-reduced-motion)
 * - All CTAs scroll smoothly to #contact (no forms here)
 */

/* ---------- Data ---------- */
const ALL_TAGS = ["All", "Core", "Security", "Performance", "IoT", "AI"];

const FEATURES = [
  {
    id: 1,
    title: "Cloud-Native Architecture",
    desc:
      "Microservices-first design with Kubernetes-ready manifests, CI/CD pipelines, and built-in observability for resilient production deployments.",
    tags: ["Core", "Performance"],
    icon: CloudIcon,
  },
  {
    id: 2,
    title: "Secure-by-Design",
    desc:
      "Zero-trust approach, automated security scans, RBAC, and encryption-at-rest and in-transit to meet enterprise compliance requirements.",
    tags: ["Security", "Core"],
    icon: ShieldIcon,
  },
  {
    id: 3,
    title: "Edge & IoT Management",
    desc:
      "Device provisioning, OTA updates, telemetry ingestion and device shadowing — all manageable from a unified dashboard.",
    tags: ["IoT", "Core"],
    icon: DeviceIcon,
  },
  {
    id: 4,
    title: "AI / ML Ops",
    desc:
      "From model training to production deployment — reproducible pipelines, model versioning, and monitoring for drift and performance.",
    tags: ["AI", "Performance"],
    icon: BrainIcon,
  },
  {
    id: 5,
    title: "Autoscaling & Cost Optimization",
    desc:
      "Autoscaling policies, resource optimization, and serverless options reduce cost while maintaining reliability at peak load.",
    tags: ["Performance"],
    icon: ScaleIcon,
  },
  {
    id: 6,
    title: "Rapid Prototyping & MVP",
    desc:
      "Reusable UI blocks, API-first contracts, and a streamlined delivery process to get validated prototypes into the hands of users quickly.",
    tags: ["Core"],
    icon: RocketIcon,
  },
  {
    id: 7,
    title: "Observability & SLOs",
    desc:
      "Logs, traces, metrics and pre-configured SLO dashboards so you can act fast on incidents and keep SLAs intact.",
    tags: ["Performance", "Core"],
    icon: MonitorIcon,
  },
  {
    id: 8,
    title: "Enterprise Integrations",
    desc:
      "Deep integrations with identity providers, payment gateways, analytics systems and data lakes for seamless enterprise workflows.",
    tags: ["Core", "Security"],
    icon: IntegrationsIcon,
  },
];

/* ---------- Helpers ---------- */
function scrollToContact(e) {
  e && e.preventDefault && e.preventDefault();
  const el = document.getElementById("contact");
  if (el && el.scrollIntoView) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    if (history.replaceState) history.replaceState(null, "", "#contact");
    else location.hash = "#contact";
  } else {
    location.hash = "#contact";
  }
}

/* ---------- Component ---------- */
export default function Features() {
  const [activeTag, setActiveTag] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Reset showAll when tag changes (user likely wants to see first page)
  useEffect(() => setShowAll(false), [activeTag]);

  const filtered = useMemo(() => {
    if (activeTag === "All") return FEATURES;
    return FEATURES.filter((f) => f.tags.includes(activeTag));
  }, [activeTag]);

  const visibleCount = showAll ? filtered.length : 4;
  const visible = filtered.slice(0, visibleCount);

  const container = shouldReduceMotion
    ? {}
    : {
        hidden: {},
        show: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
      };

  const item = shouldReduceMotion
    ? {}
    : {
        hidden: { opacity: 0, y: 18, scale: 0.996 },
        show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.46, ease: [0.2, 0.85, 0.25, 1] } },
        hover: { y: -6, scale: 1.02, transition: { duration: 0.16 } },
      };

  return (
    <section id="features" className="py-20">
      <style>{`
        /* Card base (polished) */
        .card {
          width: 100%;
          max-width: 360px;
          padding: 22px;
          background: #fff;
          border: 6px solid #000;
          box-shadow: 12px 12px 0 #000;
          transition: transform 0.28s, box-shadow 0.28s;
          display: flex;
          flex-direction: column;
          border-radius: 8px;
        }
        .card:hover { transform: translate(-6px, -6px); box-shadow: 18px 18px 0 #000; }
        .card__title {
          font-size: 16px;
          font-weight: 900;
          text-transform: uppercase;
          margin-bottom: 8px;
          position: relative;
          overflow: hidden;
          letter-spacing: .6px;
        }
        .card__title::after {
          content: "";
          position: absolute; bottom: 0; left: 0; width: 80%; height: 3px; background: #000;
          transform: translateX(-100%); transition: transform 0.28s;
        }
        .card:hover .card__title::after { transform: translateX(0); }
        .card__desc { color: #111; font-size: 14px; line-height: 1.45; margin-top: 6px; margin-bottom: 12px; }
        .card__tags { display:flex; gap:8px; flex-wrap:wrap; margin-top: 12px; }
        .card__tag { font-size: 12px; padding:6px 10px; background:#f3f4f6; border-radius:999px; color:#374151; }
        .card__icon-wrap { width: 56px; height: 56px; display:inline-flex; align-items:center; justify-content:center; border-radius:10px; background: linear-gradient(135deg,#e6f4ff,#eef2ff); }
        .card__cta { display:flex; justify-content:flex-end; margin-top: 12px; }
        .card__button {
          border: 3px solid #000; background: #000; color: #fff; padding: 10px 14px; font-weight:800; text-transform:uppercase; cursor:pointer; position:relative; overflow:hidden; border-radius:6px;
        }
        .card__button::before {
          content: "Sure?";
          position:absolute; top:0; left:0; width:100%; height:105%; background:#5ad641; color:#000; display:flex; align-items:center; justify-content:center; transform:translateY(100%); transition: transform 0.28s;
        }
        .card__button:hover::before { transform: translateY(0); }
        .tag-btn { cursor:pointer; padding:8px 12px; border-radius:999px; font-weight:700; border:1px solid transparent; }
        .features-grid { display:grid; gap:20px; grid-template-columns: repeat(1, minmax(0, 1fr)); justify-items: center; }
        @media (min-width: 640px) { .features-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (min-width: 1280px) { .features-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        .controls { display:flex; gap:12px; align-items:center; flex-wrap:wrap; margin-top:12px; }
        .load-more {
          display:inline-flex; align-items:center; gap:8px; padding:10px 14px; border:3px solid #000; background:#fff; cursor:pointer; font-weight:800; border-radius:6px;
        }
        .load-more .icon { transition: transform 0.28s; }
        .load-more[aria-expanded="true"] .icon { transform: rotate(180deg); }
        @media (max-width: 920px) { .card { max-width: 100%; } .controls { justify-content:center; } }
        @media (prefers-reduced-motion: reduce) { .card, .card__button, .load-more { transition: none !important; animation: none !important; transform: none !important; } .load-more .icon { transition: none !important; } }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl font-extrabold" style={{ color: "#111", lineHeight: 1.05 }}>
              Platform features engineered for speed, reliability and security
            </h2>
            <p className="mt-4" style={{ color: "#374151", fontSize: 16, maxWidth: 520 }}>
              Nebuloft provides a robust platform and services suite that accelerates product delivery and keeps customer data secure. Filter the capabilities below to discover what matches your needs.
            </p>

            <div className="mt-6" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {ALL_TAGS.map((tag) => {
                const active = tag === activeTag;
                return (
                  <button
                    key={tag}
                    onClick={() => setActiveTag(tag)}
                    aria-pressed={active}
                    className="tag-btn"
                    style={{
                      background: active ? "linear-gradient(135deg,#2563eb,#7c3aed)" : "#f3f4f6",
                      color: active ? "#fff" : "#374151",
                    }}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>

            <div className="mt-6">
              <a
                href="#pricing"
                style={{ display: "inline-block", padding: "10px 14px", background: "#000", color: "#fff", fontWeight: 800, textDecoration: "none", borderRadius: 6 }}
              >
                View pricing
              </a>
              <a
                href="#contact"
                onClick={scrollToContact}
                style={{ marginLeft: 12, display: "inline-block", padding: "10px 14px", border: "1px solid #e5e7eb", borderRadius: 6, color: "#374151", textDecoration: "none", fontWeight: 700 }}
              >
                Contact sales
              </a>
            </div>

            
          </div>

          {/* Feature cards grid */}
          <div className="lg:col-span-7">
            <motion.div initial="hidden" animate="show" variants={container} className="features-grid" role="list">
              {visible.map((f) => {
                const Icon = f.icon;
                return (
                  <motion.article
                    key={f.id}
                    variants={item}
                    whileHover="hover"
                    className="card"
                    aria-labelledby={`feature-${f.id}`}
                    role="listitem"
                  >
                    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                      <div className="card__icon-wrap" aria-hidden>
                        <Icon className="w-6 h-6" />
                      </div>

                      <div style={{ flex: 1 }}>
                        <div className="card__title" id={`feature-${f.id}`}>
                          {f.title}
                        </div>
                        <div className="card__desc">{f.desc}</div>

                        <div className="card__tags" aria-hidden>
                          {f.tags.map((t) => (
                            <div key={t} className="card__tag">
                              {t}
                            </div>
                          ))}
                        </div>

                        <div className="card__cta">
                          <button className="card__button" onClick={scrollToContact} aria-label={`Contact about ${f.title}`}>
                            Contact <span style={{ marginLeft: 8 }}><FiArrowRight /></span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>

            {/* Load more control */}
            {filtered.length > 4 && (
              <div className="controls" style={{ marginTop: 20 }}>
                <button
                  className="load-more"
                  onClick={() => setShowAll((s) => !s)}
                  aria-expanded={showAll}
                  aria-controls="features-grid"
                >
                  <span>{showAll ? "Show less" : "Load more"}</span>
                  <FiChevronDown className="icon" />
                </button>

                <div style={{ marginLeft: "auto", color: "#6b7280", fontSize: 13 }}>
                  Showing {visible.length} of {filtered.length}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -----------------------
   Lightweight SVG Illustration (left column)
   ----------------------- */
function Illustration({ className = "w-full" }) {
  return (
    <svg className={className} viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="0" y="0" width="800" height="600" rx="16" fill="url(#g1)" opacity="0.06" />
      <defs>
        <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#7dd3fc" />
          <stop offset="1" stopColor="#c084fc" />
        </linearGradient>
      </defs>
      <g transform="translate(80,60)">
        <rect x="0" y="0" width="260" height="160" rx="12" fill="#fff" stroke="#e6e9ee" />
        <rect x="18" y="18" width="80" height="18" rx="6" fill="#eef2ff" />
        <rect x="18" y="46" width="220" height="12" rx="6" fill="#f1f5f9" />
        <rect x="18" y="66" width="160" height="12" rx="6" fill="#f1f5f9" />

        <rect x="0" y="190" width="340" height="220" rx="14" fill="#fff" stroke="#e6e9ee" />
        <circle cx="60" cy="250" r="18" fill="#eef2ff" />
        <rect x="90" y="232" width="170" height="16" rx="8" fill="#f1f5f9" />
        <rect x="90" y="256" width="140" height="12" rx="6" fill="#f1f5f9" />
        <rect x="90" y="276" width="90" height="12" rx="6" fill="#f1f5f9" />
      </g>
    </svg>
  );
}

/* -----------------------
   Icon components (small & styleable)
   ----------------------- */
function CloudIcon({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 15.5A4.5 4.5 0 0 0 15.5 11h-1A6.5 6.5 0 0 0 4 17.5" />
      <path d="M16 20H6a4 4 0 0 1 0-8h.5" />
    </svg>
  );
}
function ShieldIcon({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2l7 4v5c0 5-3.5 9.5-7 11-3.5-1.5-7-6-7-11V6l7-4z" />
    </svg>
  );
}
function DeviceIcon({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8" />
    </svg>
  );
}
function BrainIcon({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 12a4 4 0 0 0-4-4" />
      <path d="M4 12a4 4 0 0 1 4-4" />
      <path d="M8 16v2" />
      <path d="M16 16v2" />
      <path d="M12 22v-4" />
    </svg>
  );
}
function ScaleIcon({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 6h18" />
      <path d="M6 6v12" />
      <path d="M18 6v12" />
    </svg>
  );
}
function RocketIcon({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 9l6-6" />
      <path d="M13 10l6 6" />
      <path d="M8 15c-1.333 1.333-3 2-5 2 0-2 0-4 2-6s4-2 6-2" />
      <path d="M2 22l4-4" />
    </svg>
  );
}
function MonitorIcon({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8" />
    </svg>
  );
}
function IntegrationsIcon({ className = "w-6 h-6" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 12h6" />
      <path d="M15 12h6" />
      <path d="M12 3v6" />
      <path d="M12 15v6" />
    </svg>
  );
}
