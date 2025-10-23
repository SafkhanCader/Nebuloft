// src/components/Contact.jsx
import React, { useState, useMemo } from "react";
import { FiCheck } from "react-icons/fi";

/**
 * Contact.jsx — polished version
 * - 3 selection cards in a row (keyboard accessible)
 * - keeps same form logic you provided (validate / submit / order)
 * - professional spacing, consistent visual language with the rest of the site
 */

const SERVICE_OPTIONS = [
  { id: "eng", name: "Custom Software Engineering" },
  { id: "ai", name: "AI & Machine Learning" },
  { id: "iot", name: "IoT & Edge Solutions" },
  { id: "cloud", name: "Cloud Architecture & DevOps" },
  { id: "sec", name: "Security & Compliance" },
];

const PRICING_OPTIONS = [
  { id: "starter", label: "Starter (Free)" },
  { id: "pro", label: "Pro ($499/mo)" },
  { id: "enterprise", label: "Enterprise (Custom)" },
];

export default function Contact() {
  const [purpose, setPurpose] = useState("collaborate"); // "collaborate" | "contact" | "order"
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  // form state (shared)
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    role: "",
    message: "",
    budget: "",
    timeline: "",
  });

  // order-specific state
  const [selectedService, setSelectedService] = useState(SERVICE_OPTIONS[0].id);
  const [selectedPlan, setSelectedPlan] = useState(PRICING_OPTIONS[0].id);
  const [orderItems, setOrderItems] = useState([]);

  const formTitle = useMemo(() => {
    if (purpose === "collaborate") return "Collaborate with Nebuloft";
    if (purpose === "order") return "Place an Order";
    return "Get in touch";
  }, [purpose]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  }

  function addOrderItem() {
    setOrderItems((prev) => [
      ...prev,
      {
        id: Date.now(),
        serviceId: selectedService,
        planId: selectedPlan,
      },
    ]);
  }

  function removeOrderItem(id) {
    setOrderItems((prev) => prev.filter((i) => i.id !== id));
  }

  function validate() {
    const errors = {};
    if (!form.name.trim()) errors.name = "Name is required.";
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "Valid email is required.";
    if (purpose === "collaborate" && !form.company.trim()) errors.company = "Company is required for collaboration.";
    if (purpose === "order" && orderItems.length === 0) errors.order = "Add at least one item to order.";
    return errors;
  }

  async function handleSubmit(e) {
    e && e.preventDefault && e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setResult({ ok: false, message: Object.values(errors)[0] });
      window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => setResult(null), 4000);
      return;
    }

    setSubmitting(true);
    setResult(null);

    // simulate API call
    await new Promise((r) => setTimeout(r, 900));

    const payload = {
      purpose,
      form,
      order: orderItems.map((it) => ({
        service: SERVICE_OPTIONS.find((s) => s.id === it.serviceId)?.name || it.serviceId,
        plan: PRICING_OPTIONS.find((p) => p.id === it.planId)?.label || it.planId,
      })),
    };
    console.log("CONTACT SUBMIT:", payload);

    setSubmitting(false);
    setResult({ ok: true, message: "Thanks — we received your request. We'll be in touch shortly." });

    // reset forms (keeps purpose)
    setForm({ name: "", email: "", company: "", role: "", message: "", budget: "", timeline: "" });
    setOrderItems([]);
    setSelectedService(SERVICE_OPTIONS[0].id);
    setSelectedPlan(PRICING_OPTIONS[0].id);

    setTimeout(() => setResult(null), 6000);
  }

  const OPTIONS = [
    { id: "contact", title: "Contact", subtitle: "General inquiry", desc: "Quick questions or general requests." },
    { id: "order", title: "Order", subtitle: "Request pricing", desc: "Add services to an order and request a quote." },
    { id: "collaborate", title: "Collaborate", subtitle: "Partner on a project", desc: "Strategic partnerships and joint product work." },
    
    
  ];

  // keyboard-friendly activation for cards
  function handleCardKey(e, id) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setPurpose(id);
    }
  }

  return (
    <section id="contact" className="py-16">
      <style>{`
        /* Layout */
        .container { max-width: 900px; margin: 0 auto; padding: 0 1rem; }
        .heading { text-align: center; margin-bottom: 1rem; }

        /* Option grid: 3 in a row on md+ */
        .option-grid {
          display: grid;
          grid-template-columns: repeat(1, minmax(0,1fr));
          gap: 20px;
          justify-items: center;
          margin-bottom: 24px;
        }
        @media (min-width: 768px) {
          .option-grid { grid-template-columns: repeat(3, minmax(0,1fr)); }
        }

        /* Card visuals (brand language) */
        .card {
          width: 100%;
          max-width: 320px;
          padding: 18px;
          background: #fff;
          border: 6px solid #000;
          box-shadow: 12px 12px 0 #000;
          transition: transform 0.28s, box-shadow 0.28s, border-color 0.18s;
          display: flex;
          flex-direction: column;
          gap: 8px;
          cursor: pointer;
          outline: none;
          border-radius: 8px;
        }
        .card:focus { box-shadow: 12px 12px 0 #000, 0 4px 16px rgba(0,0,0,0.06); }
        .card--option:hover { transform: translate(-6px, -6px); box-shadow: 18px 18px 0 #000; }

        /* Selected state */
        .card[aria-selected="true"] {
          transform: translate(-8px, -8px) scale(1.01);
          box-shadow: 22px 22px 0 #000;
          border-color: #000;
        }

        .card__title {
          font-size: 18px;
          font-weight: 900;
          text-transform: uppercase;
          margin-bottom: 6px;
          position: relative;
          overflow: hidden;
        }
        .card__title::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 85%;
          height: 3px;
          background: #000;
          transform: translateX(-100%);
          transition: transform 0.28s;
        }
        .card:hover .card__title::after { transform: translateX(0); }

        .card__subtitle { font-size: 12px; font-weight:700; color:#222; margin-bottom:6px; }
        .card__text { font-size: 14px; color:#111; line-height:1.4; }

        /* small green selected badge */
        .selected-badge {
          display:inline-flex;
          align-items:center;
          gap:6px;
          background:#5ad641;
          color:#000;
          font-weight:800;
          padding:6px 10px;
          border-radius:999px;
          font-size:12px;
        }

        /* main form card (wider) */
        .main-card {
          width:100%;
          max-width: 960px;
          margin: 0 auto;
          padding: 22px;
          border: 6px solid #000;
          background: #fff;
          box-shadow: 12px 12px 0 #000;
          border-radius: 10px;
        }

        /* inputs */
        .input {
          padding: 10px;
          border: 3px solid #000;
          font-size: 14px;
          width: 100%;
          box-sizing: border-box;
          border-radius: 6px;
        }
        .input:focus { outline: none; transform: scale(1.02); background:#000; color:#fff; }

        /* buttons (primary + secondary) */
        .btn {
          border: 3px solid #000;
          background: #000;
          color: #fff;
          padding: 10px 14px;
          font-weight: 800;
          text-transform: uppercase;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          border-radius: 6px;
        }
        .btn::before {
          content:"Sure?";
          position:absolute; left:0; top:0; width:100%; height:110%; background:#5ad641; color:#000; display:flex; align-items:center; justify-content:center; transform: translateY(100%); transition: transform 0.28s;
        }
        .btn:hover::before { transform: translateY(0); }
        .btn:active { transform: scale(0.97); }

        .btn.secondary {
          background: #fff;
          color: #000;
          border-style: solid;
        }

        .order-list {
          margin-top: 12px;
          display:flex;
          flex-direction:column;
          gap:8px;
        }
        .order-item {
          display:flex;
          justify-content:space-between;
          align-items:center;
          gap:12px;
          padding:10px;
          border-radius:8px;
          border: 2px dashed #e5e7eb;
          background: #fff;
        }

        /* small responsive */
        @media (max-width: 640px) {
          .card { max-width: 100%; }
          .main-card { padding: 16px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .card, .btn, .input { transition: none !important; transform: none !important; animation: none !important; }
        }
      `}</style>

      <div className="container">
        {/* header */}
        <div className="heading">
          <h2 className="text-3xl font-extrabold" style={{ color: "#111" }}>{formTitle}</h2>
          <p className="mt-2" style={{ color: "#374151" }}>
            Choose a purpose and fill the form — we’ll follow up with a tailored response.
          </p>
        </div>

        {/* Options grid (3 in a line on md+) */}
        <div className="option-grid" role="tablist" aria-label="Contact purpose">
          {OPTIONS.map((opt) => {
            const active = opt.id === purpose;
            return (
              <article
                key={opt.id}
                role="tab"
                tabIndex={0}
                aria-selected={active}
                className="card card--option"
                onClick={() => setPurpose(opt.id)}
                onKeyDown={(e) => handleCardKey(e, opt.id)}
                style={{
                  boxShadow: active ? "22px 22px 0 #000" : undefined,
                  transform: active ? "translate(-8px,-8px) scale(1.01)" : undefined,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <div style={{ width: 48, height: 48, display: "inline-flex", alignItems: "center", justifyContent: "center", background: "#f0f9ff", borderRadius: 10, border: "3px solid rgba(0,0,0,0.06)" }}>
                      <FiCheck style={{ color: "#0ea5e9", width: 22, height: 22 }} aria-hidden="true" />
                    </div>

                    <div>
                      <div className="card__title">{opt.title}</div>
                      <div className="card__subtitle">{opt.subtitle}</div>
                    </div>
                  </div>

                  {/* selected badge */}
                  <div aria-hidden>
                    {active ? (
                      <span className="selected-badge">
                        <FiCheck /> Selected
                      </span>
                    ) : (
                      <span style={{ fontSize: 12, color: "#6b7280" }}>Select</span>
                    )}
                  </div>
                </div>

                <div className="card__text">{opt.desc}</div>
              </article>
            );
          })}
        </div>

        {/* Main form card */}
        <div className="main-card" role="region" aria-labelledby="contact-form-heading">
          <h3 id="contact-form-heading" className="text-xl font-semibold" style={{ color: "#111" }}>{formTitle}</h3>

          {result && (
            <div style={{ marginTop: 12, padding: 12, border: "2px solid", borderColor: result.ok ? "#16a34a" : "#ef4444", background: result.ok ? "#ecfdf5" : "#fff1f2", color: result.ok ? "#065f46" : "#7f1d1d", borderRadius: 6 }}>
              {result.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6" aria-live="polite">
            {/* Name / Email */}
            <div style={{ display: "grid", gap: 12, gridTemplateColumns: "1fr 1fr" }}>
              <div>
                <label className="sr-only" htmlFor="name">Full name</label>
                <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Full name" className="input" />
              </div>
              <div>
                <label className="sr-only" htmlFor="email">Email</label>
                <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email address" className="input" />
              </div>
            </div>

            {/* Purpose-specific fields */}
            {purpose === "collaborate" && (
              <>
                <div style={{ marginTop: 12 }}>
                  <label className="sr-only" htmlFor="company">Company</label>
                  <input id="company" name="company" value={form.company} onChange={handleChange} placeholder="Company" className="input" />
                </div>

                <div style={{ marginTop: 12 }}>
                  <label className="sr-only" htmlFor="role">Role / Title</label>
                  <input id="role" name="role" value={form.role} onChange={handleChange} placeholder="Role / Title" className="input" />
                </div>

                <div style={{ marginTop: 12 }}>
                  <label className="sr-only" htmlFor="message">Project summary</label>
                  <textarea id="message" name="message" rows="4" placeholder="Brief project summary" value={form.message} onChange={handleChange} className="input" />
                </div>

                <div style={{ display: "grid", gap: 12, gridTemplateColumns: "1fr 1fr", marginTop: 12 }}>
                  <input name="budget" placeholder="Estimated budget" value={form.budget} onChange={handleChange} className="input" />
                  <input name="timeline" placeholder="Timeline (e.g. 3 months)" value={form.timeline} onChange={handleChange} className="input" />
                </div>
              </>
            )}

            {purpose === "contact" && (
              <div style={{ marginTop: 12 }}>
                <label className="sr-only" htmlFor="message-contact">Message</label>
                <textarea id="message-contact" name="message" rows="5" placeholder="Your message" value={form.message} onChange={handleChange} className="input" />
              </div>
            )}

            {purpose === "order" && (
              <>
                <div style={{ marginTop: 12, display: "grid", gap: 12, gridTemplateColumns: "1fr 1fr" }}>
                  <label className="sr-only" htmlFor="service-select">Service</label>
                  <select id="service-select" value={selectedService} onChange={(e) => setSelectedService(e.target.value)} className="input">
                    {SERVICE_OPTIONS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>

                  <label className="sr-only" htmlFor="plan-select">Plan</label>
                  <select id="plan-select" value={selectedPlan} onChange={(e) => setSelectedPlan(e.target.value)} className="input">
                    {PRICING_OPTIONS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
                  </select>
                </div>

                <div style={{ marginTop: 12, display: "flex", gap: 12, alignItems: "center" }}>
                  <button type="button" onClick={addOrderItem} className="btn" aria-label="Add to order">Add to order</button>
                  <div style={{ fontSize: 13, color: "#374151" }}>{orderItems.length} item(s) in order</div>
                </div>

                <div className="order-list" aria-live="polite" style={{ marginTop: 12 }}>
                  {orderItems.length === 0 ? (
                    <div style={{ color: "#6b7280", fontSize: 13 }}>No items added. Use the controls above to add services.</div>
                  ) : orderItems.map((it) => {
                    const svc = SERVICE_OPTIONS.find((s) => s.id === it.serviceId)?.name || it.serviceId;
                    const plan = PRICING_OPTIONS.find((p) => p.id === it.planId)?.label || it.planId;
                    return (
                      <div key={it.id} className="order-item">
                        <div>
                          <div style={{ fontWeight: 700 }}>{svc}</div>
                          <div style={{ fontSize: 13, color: "#6b7280" }}>{plan}</div>
                        </div>
                        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                          <button type="button" onClick={() => removeOrderItem(it.id)} style={{ background: "transparent", border: "none", color: "#ef4444", cursor: "pointer" }}>Remove</button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {/* Submit & note */}
            <div style={{ marginTop: 16, display: "flex", gap: 12, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: 12 }}>
                <button type="submit" className="btn" disabled={submitting} aria-disabled={submitting}>
                  {submitting ? "Submitting..." : purpose === "order" ? "Request Quote" : "Send Message"}
                </button>

                <button type="button" onClick={() => { setForm({ name: "", email: "", company: "", role: "", message: "", budget: "", timeline: "" }); setOrderItems([]); }} className="btn secondary">
                  Reset
                </button>
              </div>

              <div style={{ fontSize: 13, color: "#6b7280" }}>
                By submitting you agree to our <a href="#" style={{ textDecoration: "underline", color: "#0ea5e9" }}>privacy policy</a>.
              </div>
            </div>
          </form>
        </div>

        {/* contact fallback */}
        <div style={{ marginTop: 14, fontSize: 13, color: "#374151", textAlign: "center" }}>
          Or email us directly: <a href="mailto:hello@nebuloft.com" style={{ color: "#0ea5e9", textDecoration: "underline" }}>hello@nebuloft.com</a>
        </div>
      </div>
    </section>
  );
}
