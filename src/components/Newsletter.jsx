// src/components/Newsletter.jsx
import React, { useRef, useEffect, useState } from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Newsletter() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  // detect if section is in viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setInView(true);
        });
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // animation variants
  const cardVariant = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.85, 0.25, 1] } },
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[600px] flex items-center justify-center overflow-hidden"
      aria-label="Newsletter subscription section"
      id="newsletter"
    >
      {/* Lottie Background */}
      <div className="absolute inset-0 z-0">
        <DotLottieReact
          src="https://lottie.host/fb75c594-b239-481e-b051-e120278e0bb3/YYg6iBWp3y.lottie"
          loop
          autoplay
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            pointerEvents: "none",
          }}
          aria-label="Decorative newsletter animation"
        />
      </div>

      {/* Overlay (blur + dark tint for readability) */}
      <div className="absolute inset-0 backdrop-blur-m z-10" />

      {/* Content Card */}
      <div className="relative z-20 max-w-3xl w-full px-6">
        <AnimatePresence>
          <motion.div
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            variants={cardVariant}
          >
            <div className="bg-white/10 backdrop-blur-s border-6 border-black shadow-[12px_12px_0_#000] rounded-xl p-10 text-center flex flex-col gap-4">
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-black">
                Subscribe to Our Newsletter
              </h2>
              <p className="text-lg text-gray-700">
                Get the latest updates, tips, and insights delivered straight to your inbox.
              </p>

              {/* Input + Button */}
              <form className="mt-6 flex flex-col sm:flex-row items-center gap-4 justify-center">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full sm:w-72 px-4 py-3 rounded-md border-3 border-black text-black bg-white/10 focus:outline-none focus:ring-4 focus:ring-[#5ad641] transition"
                  aria-label="Email address"
                />
                <button
                  type="submit"
                  className="relative inline-flex items-center justify-center px-6 py-3 text-sm font-bold uppercase text-black border-3 border-black rounded-md bg-white shadow-[6px_6px_0_#000] overflow-hidden transition-transform duration-300 hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[12px_12px_0_#000]"
                >
                  Subscribe
                  <span className="absolute inset-0 bg-[#5ad641] text-black flex items-center justify-center translate-y-full transition-transform duration-300 pointer-events-none group-hover:translate-y-0">
                    Go!
                  </span>
                </button>
              </form>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
