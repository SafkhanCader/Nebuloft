// src/components/Pricing.jsx
import React, { useMemo, useState } from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

/**
 * Pricing component with heavy-border 'card' visuals (matching your CSS)
 * - No dark-mode classes
 * - Cards styled with .card CSS (embedded)
 * - CTA buttons scroll to #contact
 * - Minimal JS (billing toggle + smooth scroll)
 */

/* ---------- Data ---------- */
const RAW_PLANS = [
  {
    id: "starter",
    name: "Starter",
    monthly: 0,
    bullets: ["Proof of concept", "Email support", "Up to 3 team members", "Basic integrations"],
    cta: { label: "Start Free", href: "#contact" },
  },
  {
    id: "pro",
    name: "Pro",
    monthly: 499,
    bullets: ["Production-ready", "Priority support", "Unlimited projects", "CI/CD & observability"],
    popular: true,
    cta: { label: "Start Trial", href: "#contact" },
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthly: null,
    bullets: ["Dedicated engineering", "SLA & audits", "On-prem / private cloud", "Custom onboarding & training"],
    cta: { label: "Contact Sales", href: "#contact" },
  },
];

function formatCurrency(amount) {
  if (amount === null) return "Custom";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState("monthly"); // "monthly" | "yearly"

  // smooth scroll helper — minimal JS
  function scrollToContact(e) {
    e && e.preventDefault && e.preventDefault();
    const el = document.getElementById("contact");
    if (el && el.scrollIntoView) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      // update hash for deep-linking without abrupt jump
      history.replaceState ? history.replaceState(null, "", "#contact") : (location.hash = "#contact");
    } else {
      // fallback
      window.location.hash = "#contact";
    }
  }

  const plans = useMemo(() => {
    const discount = 0.10; // 10% discount for yearly
    return RAW_PLANS.map((p) => {
      if (p.monthly === null) {
        return { ...p, displayPrice: "Contact" };
      }
      if (billingCycle === "monthly") {
        return {
          ...p,
          displayPrice: p.monthly === 0 ? "Free" : `${formatCurrency(p.monthly)}/mo`,
          rawPrice: p.monthly,
        };
      } else {
        const yearlyRaw = Math.round(p.monthly * 12 * (1 - discount));
        return {
          ...p,
          displayPrice: p.monthly === 0 ? "Free" : `${formatCurrency(yearlyRaw)}/yr`,
          rawPrice: yearlyRaw,
          saved: p.monthly === 0 ? 0 : Math.round(p.monthly * 12 - yearlyRaw),
        };
      }
    });
  }, [billingCycle]);

  return (
    <section id="pricing" className="py-16">
      {/* Embedded card CSS (from your snippet) */}
      <style>{`
        .pricing-grid { display:flex; gap:24px; flex-wrap:wrap; justify-content:center; align-items:flex-start; }
        .card {
          width: 300px;
          padding: 20px;
          background: #fff;
          border: 6px solid #000;
          box-shadow: 12px 12px 0 #000;
          transition: transform 0.3s, box-shadow 0.3s;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .card:hover {
          transform: translate(-5px, -5px);
          box-shadow: 17px 17px 0 #000;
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
        .card:hover .card__title::after { transform: translateX(0); }
        .card__price { font-size: 28px; font-weight: 800; margin-top: 6px; color: #000; }
        .card__meta { font-size: 12px; color: #444; }
        .card__desc { font-size: 14px; color: #111; margin-top: 10px; margin-bottom: 12px; }
        .card__list { margin-top: 10px; margin-bottom: 16px; display:flex; flex-direction:column; gap:8px; }
        .card__bullet { display:flex; gap:10px; align-items:flex-start; color:#111; font-size:14px; }
        .card__cta { margin-top: 12px; display:flex; gap:12px; align-items:center; }
        .card__btn {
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
          width: 60%;
          display:inline-flex;
          align-items:center;
          justify-content:center;
          height:44px;
          text-decoration:none;
        }
        .card__btn::before {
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
          transition: transform 0.3s;
        }
        .card__btn:hover::before { transform: translateY(0); }
        .card__btn:active { transform: scale(0.95); }
        /* badge */
        .plan-badge { display:inline-block; padding:6px 10px; background:#000; color:#fff; font-size:12px; font-weight:700; border-radius:999px; }
        /* responsive tweaks */
        @media (max-width: 880px) {
          .pricing-grid { gap:16px; }
          .card { max-width: 100%; width: 100%; }
        }
        /* reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .card, .card__btn { transition: none !important; animation: none !important; transform: none !important; }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Pricing built for teams of all sizes</h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Flexible plans and transparent pricing. Pay monthly or save with yearly billing.
          </p>

          {/* Billing toggle */}
          <div className="mt-6 inline-flex items-center rounded-full bg-white p-1 border border-gray-200 shadow-sm">
            <button
              aria-pressed={billingCycle === "monthly"}
              onClick={() => setBillingCycle("monthly")}
              className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-all focus:outline-none ${billingCycle === "monthly" ? "bg-black text-white" : "text-gray-700"}`}
            >
              Monthly
            </button>
            <div className="px-2 text-xs text-gray-400">/</div>
            <button
              aria-pressed={billingCycle === "yearly"}
              onClick={() => setBillingCycle("yearly")}
              className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-all focus:outline-none ${billingCycle === "yearly" ? "bg-black text-white" : "text-gray-700"}`}
            >
              Yearly <span style={{ marginLeft: 8, fontSize: 11, fontWeight: 700, color: "#16a34a" }}>Save 10%</span>
            </button>
          </div>
        </div>

        {/* Cards area using .card styles */}
        <div className="pricing-grid" role="list">
          {plans.map((plan) => (
            <div key={plan.id} role="listitem" className="card" aria-labelledby={`plan-${plan.id}`}>
              <div>
                {plan.popular && (
                  <div style={{ marginBottom: 10, display: "flex", justifyContent: "center" }}>
                    <span className="plan-badge">Most popular</span>
                  </div>
                )}

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
                  <h3 id={`plan-${plan.id}`} className="card__title">
                    {plan.name}
                  </h3>
                  <div className="card__meta" style={{ fontSize: 12 }}>
                    {plan.id === "starter" ? "Best for trials" : plan.id === "pro" ? "Best for teams" : "Enterprise"}
                  </div>
                </div>

                <div style={{ marginTop: 6, display: "flex", alignItems: "baseline", gap: 8 }}>
                  <div className="card__price">{plan.displayPrice}</div>
                  <div style={{ fontSize: 12, color: "#6b7280" }}>{plan.monthly === null ? null : billingCycle === "monthly" ? "/mo" : "/yr"}</div>
                </div>

                {plan.saved ? (
                  <div style={{ marginTop: 8, color: "#16a34a", fontWeight: 700, fontSize: 13 }}>
                    Save {formatCurrency(plan.saved)} per year
                  </div>
                ) : null}

                <div className="card__desc" style={{ marginTop: 10 }}>
                  {plan.bullets[0]}
                </div>

                <ul className="card__list" aria-hidden="false">
                  {plan.bullets.map((b, i) => (
                    <li key={i} className="card__bullet">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ minWidth: 18 }}>
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                      <span style={{ color: "#111" }}>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA row (no email form) */}
              <div>
                <a
                  href="#contact"
                  onClick={scrollToContact}
                  className="card__btn"
                  aria-label={plan.cta.label}
                >
                  {plan.cta.label}
                </a>

                <div style={{ marginTop: 10, fontSize: 12, color: "#6b7280" }}>
                  {plan.monthly === null ? "Custom pricing & enterprise agreements." : billingCycle === "yearly" ? "Billed annually." : "Billed monthly."}
                </div>
              </div>
            </div>
          ))}
        </div>

        

        {/* Feature comparison table with Lottie background */}
        <div className="mt-12 relative w-full flex justify-center items-center">
          {/* Lottie Background */}
          <div className="absolute inset-0 z-0">
            <DotLottieReact
              src="https://lottie.host/49122796-a2b6-4b87-aaa7-1cc20bbf9a45/54fSRhzpjN.lottie"
              loop
              autoplay
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                pointerEvents: "none",
              }}
              aria-label="Decorative feature comparison background"
            />
          </div>

          {/* Overlay for readability */}
          <div className="absolute inset-0 backdrop-blur-m z-10" />

          {/* Table content */}
          <div className="relative z-20 w-full max-w-7xl px-4 sm:px-6 lg:px-8 overflow-x-auto">
            <table
              style={{
                minWidth: "100%",
                borderCollapse: "collapse",
                fontSize: 14,
                background: "rgba(255,255,255,0.9)",
                borderRadius: 12,
              }}
            >
              <thead>
                <tr style={{ color: "#374151" }}>
                  <th style={{ padding: "12px 16px", textAlign: "left" }}>Features</th>
                  <th style={{ padding: "12px 16px", textAlign: "center" }}>Starter</th>
                  <th style={{ padding: "12px 16px", textAlign: "center" }}>Pro</th>
                  <th style={{ padding: "12px 16px", textAlign: "center" }}>Enterprise</th>
                </tr>
              </thead>
              <tbody style={{ borderTop: "3px solid #e5e7eb" }}>
                {[
                  { feature: "Team seats", starter: "3", pro: "Unlimited", enterprise: "Custom" },
                  { feature: "Priority Support", starter: false, pro: true, enterprise: true },
                  { feature: "SLA & Audits", starter: false, pro: false, enterprise: true },
                  { feature: "CI/CD Templates", starter: false, pro: true, enterprise: true },
                  { feature: "Device Management (IoT)", starter: false, pro: true, enterprise: true },
                  { feature: "On-prem deployment", starter: false, pro: false, enterprise: true },
                ].map((row, i) => (
                  <tr key={i} style={{ borderTop: "2px solid #f3f4f6" }}>
                    <td style={{ padding: "12px 16px", color: "#374151" }}>{row.feature}</td>
                    <td style={{ padding: "12px 16px", textAlign: "center" }}>
                      {typeof row.starter === "boolean" ? (row.starter ? <Check /> : <Cross />) : <span style={{ color: "#6b7280" }}>{row.starter}</span>}
                    </td>
                    <td style={{ padding: "12px 16px", textAlign: "center" }}>
                      {typeof row.pro === "boolean" ? (row.pro ? <Check /> : <Cross />) : <span style={{ color: "#6b7280" }}>{row.pro}</span>}
                    </td>
                    <td style={{ padding: "12px 16px", textAlign: "center" }}>
                      {typeof row.enterprise === "boolean" ? (row.enterprise ? <Check /> : <Cross />) : <span style={{ color: "#6b7280" }}>{row.enterprise}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>


        {/* Footnote */}
        <div style={{ marginTop: 16, fontSize: 12, color: "#6b7280" }}>
          Prices shown are for USD. Enterprise pricing includes custom terms and integration services. Contact us for a tailored quote.
        </div>
      </div>
    </section>
  );
}

/* Small inline icons */
function Check() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}
function Cross() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}
