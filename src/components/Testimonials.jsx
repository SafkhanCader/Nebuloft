// src/components/Testimonials.jsx
import React, { useEffect, useState, useRef } from "react";

const TESTIMONIALS = [
  {
    id: 1,
    quote: "Amazing people to work with. Very fast and professional partner.",
    name: "Josh Grazioso",
    role: "Director Payments & Risk | Airbnb",
    avatar:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=320&h=320&q=80",
  },
  {
    id: 2,
    quote:
      "Nebuloft helped us build an intelligent pipeline — the results were visible within days.",
    name: "Aisha Khan",
    role: "CTO | BrightLogix",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=320&h=320&q=80",
  },
  {
    id: 3,
    quote:
      "Their IoT expertise made our product launch a breeze — reliable, fast, and well-documented.",
    name: "Daniel Park",
    role: "Product Lead | AgroSense",
    avatar:
      "https://images.unsplash.com/photo-1554151228-14d9def656e4?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=320&h=320&q=80",
  },
  {
    id: 4,
    quote:
      "We scaled from prototype to production with Nebuloft's help and saw real business impact.",
    name: "Marina Lopez",
    role: "Head of Engineering | FinEdge",
    avatar:
      "https://images.unsplash.com/photo-1545996124-1a9f1d9a2b67?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=320&h=320&q=80",
  },
  {
    id: 5,
    quote:
      "Their AI team is exceptional — smart, pragmatic, and very responsive to our changing needs.",
    name: "Omar Rahman",
    role: "VP Data | Retaillytics",
    avatar:
      "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?ixlib=rb-4.0.3&auto=format&fit=facearea&facepad=2&w=320&h=320&q=80",
  },
];

export default function Testimonials({
  backgroundImage = "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2000&auto=format&fit=crop&s=4b1a2c3d5e6f7a8b9c0d",
}) {
  const [index, setIndex] = useState(0);
  const intervalRef = useRef(null);

  // auto-rotate
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(intervalRef.current);
  }, []);

  function prev() {
    setIndex((prevIndex) =>
      prevIndex === 0 ? TESTIMONIALS.length - 1 : prevIndex - 1
    );
    // reset interval so user sees full delay after manual change
    resetInterval();
  }

  function next() {
    setIndex((prevIndex) => (prevIndex + 1) % TESTIMONIALS.length);
    resetInterval();
  }

  function resetInterval() {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
  }

  const t = TESTIMONIALS[index];

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative"
      role="region"
    >
      <style>{`
        /* full-bleed background image */
        .test-bg {
          background-image: url('${backgroundImage}');
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          padding: 80px 0;
          position: relative;
        }
        /* subtle dark overlay for legibility */
        .test-bg::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(3,7,18,0.48) 0%, rgba(3,7,18,0.6) 100%);
        }

        /* centered content wrapper (keeps content readable and constrained) */
        .test-wrapper {
          max-width: 85rem;
          margin: 0 auto;
          padding: 0 1rem;
          position: relative;
          z-index: 2; /* above overlay */
        }

        /* white card with bold black border + offset shadow (brand consistent) */
        .test-card {
          background: rgba(255,255,255,0.98);
          border: 6px solid #000;
          box-shadow: 12px 12px 0 #000;
          border-radius: 12px;
          padding: 28px;
        }

        /* testimonial typography */
        .test-quote {
          font-size: 1.125rem;
          font-style: italic;
          color: #0f172a;
          line-height: 1.6;
        }
        .test-author {
          font-weight: 800;
          color: #0f172a;
        }
        .test-role {
          font-size: 0.875rem;
          color: #6b7280;
        }

        /* prev/next button theme - small black bordered round controls */
        .tn-btn {
          width: 40px;
          height: 40px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          background: #fff;
          border: 3px solid #000;
          box-shadow: 6px 6px 0 #000;
          cursor: pointer;
          transition: transform 0.18s, box-shadow 0.18s;
        }
        .tn-btn:hover {
          transform: translate(-4px, -4px);
          box-shadow: 10px 10px 0 #000;
        }

        /* stats grid on right */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0;
          border-radius: 8px;
          overflow: hidden;
        }
        .stats-item {
          padding: 24px;
          background: rgba(255,255,255,0.98);
          border-left: 2px solid rgba(0,0,0,0.06);
          border-top: 2px solid rgba(0,0,0,0.04);
        }
        .stats-value { font-size: 1.75rem; font-weight: 900; color: #0f172a; }
        .stats-desc { color: #6b7280; margin-top: 6px; font-size: 0.95rem; }

        /* responsive adjustments */
        @media (min-width: 1024px) {
          .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start; }
        }
        @media (max-width: 1023px) {
          .two-col { display: block; }
          .stats-grid { grid-template-columns: repeat(2, 1fr); }
        }

        /* small screens card padding */
        @media (max-width: 640px) {
          .test-card { padding: 20px; }
        }
      `}</style>

      {/* background */}
      <div className="test-bg" aria-hidden="false">
        <div className="test-wrapper">
          {/* heading + subtitle */}
          <div className="mb-8 text-center">
            <h2 id="testimonials-heading" className="text-3xl font-extrabold text-white">
              Customer Stories
            </h2>
            <p className="mt-2 text-gray-200 max-w-2xl mx-auto">
              Real results from teams that partnered with Nebuloft.
            </p>
          </div>

          {/* content area: left testimonial card, right stats */}
          <div className="two-col">
            {/* left column */}
            <div>
              <div className="test-card" role="article" aria-labelledby={`testimonial-${t.id}`}>
                {/* Title block */}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">It's all about speed</h3>
                  <p className="text-gray-600 mt-2">
                    We provide you with a test account that can be set up in seconds. Our main focus is getting responses to you as soon as we can.
                  </p>
                </div>

                {/* Quote */}
                <blockquote className="relative">
                  <svg
                    className="absolute -left-6 -top-6 text-gray-200"
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7.4 10.3c0 .773-.249 1.4-.747 1.88-.497.453-1.126.68-1.885.68-.917 0-1.676-.307-2.278-.92C.912 11.326.624 10.446.624 9.3  .624 8.073.965 6.873 1.646 5.7 2.352 4.5 3.334 3.553 4.59 2.86L5.494 4.26C4.813 4.74 4.263 5.273 3.844 5.86 3.452 6.447 3.19 7.127 3.06 7.9 3.295 7.793 3.57 7.74 3.884 7.74 4.617 7.74 5.219 7.98 5.69 8.46 6.161 8.94 6.397 9.553 6.397 10.3z"/>
                    <path d="M16.624 10.3c0 .773-.249 1.4-.747 1.88-.497.453-1.126.68-1.885.68-.917 0-1.676-.307-2.278-.92C9.912 11.326 9.624 10.446 9.624 9.3 9.624 8.073 9.965 6.873 10.646 5.7 11.352 4.5 12.334 3.553 13.59 2.86L14.494 4.26C13.813 4.74 13.263 5.273 12.844 5.86 12.452 6.447 12.19 7.127 12.06 7.9 12.295 7.793 12.57 7.74 12.884 7.74 13.617 7.74 14.219 7.98 14.69 8.46 15.161 8.94 15.397 9.553 15.397 10.3z"/>
                  </svg>

                  <p id={`testimonial-${t.id}`} className="test-quote">
                    “{t.quote}”
                  </p>

                  <footer className="mt-6">
                    <div className="flex items-center gap-x-4">
                      <img
                        src={t.avatar}
                        alt={`Avatar of ${t.name}`}
                        style={{ width: 56, height: 56, borderRadius: "999px", objectFit: "cover", border: "3px solid #000", boxShadow: "6px 6px 0 #000" }}
                      />
                      <div>
                        <div className="test-author">{t.name}</div>
                        <div className="test-role">{t.role}</div>
                      </div>

                      {/* controls */}
                      <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                        <button onClick={prev} aria-label="Previous" className="tn-btn">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M15 18l-6-6 6-6" />
                          </svg>
                        </button>
                        <button onClick={next} aria-label="Next" className="tn-btn">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 18l6-6-6-6" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </footer>
                </blockquote>
              </div>
            </div>

            {/* right column (stats) */}
            <div className="mt-8 lg:mt-0">
              <div className="space-y-6 sm:space-y-8">
                <ul className="grid grid-cols-2 divide-y divide-x divide-gray-200 overflow-hidden stats-grid">
                  <li className="stats-item">
                    <div className="stats-value">45k+</div>
                    <p className="stats-desc">users - from new startups to public companies</p>
                  </li>

                  <li className="stats-item">
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
                        <path d="m5 12 7-7 7 7" />
                        <path d="M12 19V5" />
                      </svg>
                      <div className="stats-value">23%</div>
                    </div>
                    <p className="stats-desc">increase in traffic on webpages with Nebuloft</p>
                  </li>

                  <li className="stats-item">
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
                        <path d="m5 12 7-7 7 7" />
                        <path d="M12 19V5" />
                      </svg>
                      <div className="stats-value">9.3%</div>
                    </div>
                    <p className="stats-desc">boost in reply rates across sales outreach</p>
                  </li>

                  <li className="stats-item">
                    <div className="stats-value">2x</div>
                    <p className="stats-desc">faster than previous Nebuloft versions</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* end two-col */}
        </div>
      </div>
    </section>
  );
}
