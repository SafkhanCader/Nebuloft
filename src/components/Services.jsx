// src/components/Services.jsx
import React from "react";
import { FiCode, FiCpu, FiCloud, FiShield, FiHardDrive, FiLayers, FiCheck } from "react-icons/fi";
import { motion, useReducedMotion } from "framer-motion";

/* ---------- Data (added bg images) ---------- */
const SERVICES = [
  {
    id: "eng",
    title: "Custom Software Engineering",
    desc:
      "Robust full-stack engineering built for reliability, testability and scale — aligned to your product goals.",
    bullets: ["Full-stack teams", "CI/CD & testing", "SLA-driven deliveries"],
    badge: "Development",
    Icon: FiCode,
    bg: "https://images.unsplash.com/photo-1526378724161-5f5ff6b0f9b7?q=80&w=1400&auto=format&fit=crop&s=3b6e9a6e3b6f8a6d1f0c2b7f0a1b2c3d",
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    desc:
      "Production-ready ML pipelines, model versioning and monitored inference for reliable AI features.",
    bullets: ["Model training & serving", "MLOps & monitoring", "Data pipelines"],
    badge: "AI",
    Icon: FiCpu,
    bg: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?q=80&w=1400&auto=format&fit=crop&s=1b2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d",
  },
  {
    id: "iot",
    title: "IoT & Edge Solutions",
    desc:
      "Secure device provisioning, OTA, telemetry ingestion and fleet management — from prototype to global scale.",
    bullets: ["OTA updates", "Secure provisioning", "Telemetry & dashboarding"],
    badge: "IoT",
    Icon: FiHardDrive,
    bg: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1400&auto=format&fit=crop&s=2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d",
  },
  {
    id: "cloud",
    title: "Cloud Architecture & DevOps",
    desc:
      "Cloud-native architecture, autoscaling, and infrastructure-as-code to operate predictably at scale.",
    bullets: ["Kubernetes & serverless", "IaC & pipelines", "Cost optimization"],
    badge: "Cloud",
    Icon: FiCloud,
    bg: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1400&auto=format&fit=crop&s=8f7e6d5c4b3a2f1e0d9c8b7a6f5e4d3c",
  },
  {
    id: "sec",
    title: "Security & Compliance",
    desc:
      "Threat modelling, automated testing, and compliance-ready controls to protect data and customers.",
    bullets: ["Pen tests & audits", "Encryption & secrets", "Identity & access"],
    badge: "Security",
    Icon: FiShield,
    bg: "https://images.unsplash.com/photo-1556155092-490a1ba16284?q=80&w=1400&auto=format&fit=crop&s=9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d",
  },
  {
    id: "consult",
    title: "Product Strategy & Consulting",
    desc:
      "Product workshops, technical strategy and roadmaps that align engineering effort to business outcomes.",
    bullets: ["Discovery & prototyping", "Roadmap & OKRs", "POC delivery"],
    badge: "Consulting",
    Icon: FiLayers,
    bg: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1400&auto=format&fit=crop&s=7c6b5a4d3e2f1a0b9c8d7e6f5a4b3c2d",
  },
];

/* ------------------------------
   Default export: ServicesAnimated
   ------------------------------ */
export default function ServicesAnimated() {
  const reduce = useReducedMotion();

  const containerVariants = reduce
    ? {}
    : {
        hidden: {},
        show: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
      };

  const itemVariants = reduce
    ? {}
    : {
        hidden: (x) => ({ opacity: 0, x }),
        show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.2, 0.85, 0.25, 1] } },
        hover: { y: -6, scale: 1.01, transition: { duration: 0.18 } },
      };

  return (
    <section id="services" aria-label="Our services" className="py-20">
      <style>{`
        .card {
          width: 100%;
          max-width: 300px;
          position: relative;
          /* background moved to card__bg; keep border + shadow on card itself */
          background: transparent;
          border: 6px solid #000;
          box-shadow: 12px 12px 0 #000;
          transition: transform 0.3s, box-shadow 0.3s;
          display: flex;
          flex-direction: column;
          overflow: visible;
        }
        .card:hover {
          transform: translate(-5px, -5px);
          box-shadow: 17px 17px 0 #000;
        }

        /* background image sitting inside the border (inset so border remains visible) */
        .card__bg {
          position: absolute;
          inset: 6px; /* respect the border */
          border-radius: 2px;
          background-size: cover;
          background-position: center;
          filter: brightness(0.80) saturate(0.95);
          z-index: 0;
          transition: transform 0.6s;
        }
        .card:hover .card__bg {
          transform: scale(1.03);
        }

        /* inner white panel sits above the image (readable) */
        .card__panel {
          position: relative;
          z-index: 1;
          padding: 20px;
          background: rgba(255,255,255,0.92);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .card__title {
          font-size: 20px;
          font-weight: 900;
          color: #000;
          text-transform: uppercase;
          margin-bottom: 12px;
          display: block;
          position: relative;
          overflow: hidden;
          letter-spacing: 0.6px;
        }
        .card__title::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 90%;
          height: 3px;
          background-color: #000;
          transform: translateX(-100%);
          transition: transform 0.3s;
        }
        .card:hover .card__title::after {
          transform: translateX(0);
        }
        .card__subtitle {
          font-size: 12px;
          font-weight: 700;
          color: #222;
          margin-bottom: 8px;
        }
        .card__desc {
          font-size: 14px;
          line-height: 1.4;
          color: #000;
          margin-bottom: 12px;
        }
        .card__list {
          margin-top: 8px;
          margin-bottom: 16px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .card__bullet {
          display: flex;
          gap: 10px;
          align-items: flex-start;
          color: #111;
          font-size: 14px;
        }
        .card__button {
          border: 3px solid #000;
          background: #000;
          color: #fff;
          padding: 10px;
          font-size: 14px;
          font-weight: 900;
          text-transform: uppercase;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: transform 0.3s;
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 40px;
          text-decoration: none;
          z-index: 2;
        }
        .card__button:active {
          transform: scale(0.95);
        }

        /* small responsive tweaks */
        @media (max-width: 640px) {
          .card { max-width: 100%; border-width: 4px; box-shadow: 8px 8px 0 #000; }
          .card__title { font-size: 18px; }
        }

        /* CTA bar background */
        .cta-bar {
          margin-top: 48px;
          max-width: 100%;
          border: 4px solid #000;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          align-items: center;
          justify-content: space-between;
          border-radius: 4px;
          background-size: cover;
          background-position: center;
          position: relative;
          overflow: hidden;
        }
        .cta-bar::after {
          /* subtle dark overlay for legibility */
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, rgba(255,255,255,0.95) 0%, rgba(239,246,255,0.7) 100%);
          z-index: 0;
        }
        .cta-inner {
          position: relative;
          z-index: 2;
          display: flex;
          width: 100%;
          max-width: 960px;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .cta-left { display:flex; flex-direction:column; gap:6px; }
        .cta-right { display:flex; gap:12px; align-items:center; }

        .cta-btn-primary {
          border: 3px solid #000;
          background: #000;
          color: #fff;
          padding: 10px 16px;
          font-weight: 900;
          text-transform: uppercase;
          height: 40px;
          display:inline-flex; align-items:center; justify-content:center;
        }
        
        .cta-btn-pri {
          border: 3px solid #000;
          background: #5ad641;
          color: #000;
          padding: 10px 16px;
          font-weight: 900;
          text-transform: uppercase;
          height: 40px;
          display:inline-flex; align-items:center; justify-content:center;
        }

        .cta-link {
          padding: 10px 14px;
          font-size: 14px;
          text-decoration: none;
          color: #374151;
          background: transparent;
          border: none;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* heading */}
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="text-center max-w-3xl mx-auto mb-6">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900">Bold services, built to ship</h2>
            <p className="mt-3 text-gray-600">Pick a service and request more details directly.</p>
          </div>
        </motion.div>

        {/* grid container */}
        <motion.div initial="hidden" animate="show" variants={containerVariants} className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-center items-start">
          {SERVICES.map((s, idx) => {
            const Icon = s.Icon;
            const direction = idx % 2 === 0 ? -120 : 120;
            return (
              <motion.article
                key={s.id}
                variants={itemVariants}
                custom={direction}
                whileHover="hover"
                className="card"
                aria-labelledby={`svc-${s.id}`}
              >
                {/* background image (inset to preserve border) */}
                <div
                  className="card__bg"
                  aria-hidden="true"
                  style={{ backgroundImage: `url(${s.bg})` }}
                />

                {/* content panel (white) */}
                <div className="card__panel">
                  <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 8 }}>
                    <div style={{ width: 44, height: 44, display: "inline-flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#e6f4ff,#eef2ff)", borderRadius: 10 }}>
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <span className="card__title" style={{ display: "block" }}>{s.title}</span>
                      <div className="card__subtitle">{s.badge}</div>
                    </div>
                  </div>

                  <div className="card__desc">{s.desc}</div>

                  <ul className="card__list">
                    {s.bullets.map((b, i) => (
                      <li key={i} className="card__bullet">
                        <FiCheck className="text-green-600" aria-hidden="true" style={{ minWidth: 18 }} />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Request button (links to contact section) */}
                  <a href="#contact" className="card__button">Request</a>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* CTA bar: added background image */}
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.08 }}>
          <div
            className="mt-12 cta-bar"
            style={{
              backgroundImage:
                "linear-gradient(90deg, rgba(255,255,255,0.95) 0%, rgba(239,246,255,0.76) 100%), url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1600&auto=format&fit=crop&s=4b1a2c3d5e6f7a8b9c0d')",
            }}
          >
            <div className="cta-inner mx-auto">
              <div className="cta-left">
                <h4 className="text-lg font-semibold text-gray-900">Need a custom solution?</h4>
                <p className="mt-1 text-sm text-gray-600">Book a free discovery session — scope, architecture and plan tailored to your business.</p>
              </div>

              <div className="cta-right">
                <a href="#contact" className="cta-btn-primary inline-flex items-center gap-2">Book Discovery</a>
                <a href="#pricing" className="cta-btn-pri inline-flex items-center gap-2">See Pricing</a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
