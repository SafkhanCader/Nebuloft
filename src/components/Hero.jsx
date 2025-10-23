// src/components/Hero.jsx
import React from "react";

export default function Hero() {
  return (
    <div
      id="home"
      className="relative overflow-hidden before:absolute before:top-0 before:start-1/2 before:bg-[url('https://preline.co/assets/svg/examples/polygon-bg-element.svg')] before:bg-no-repeat before:bg-top before:bg-cover before:size-full before:-z-1 before:transform before:-translate-x-1/2"
    >
      <style>{`
        .hero-btn {
          border: 3px solid #000;
          background: #000;
          color: #fff;
          padding: 10px 18px;
          font-size: 14px;
          font-weight: 900;
          text-transform: uppercase;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: transform 0.3s, box-shadow 0.3s;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 44px;
          box-shadow: 6px 6px 0 #000;
        }
        .hero-btn:hover {
          transform: translate(-4px, -4px);
          box-shadow: 10px 10px 0 #000;
        }
        .hero-btn:active {
          transform: scale(0.95);
        }
        .hero-btn.secondary {
          background: #fff;
          color: #000;
        }
      `}</style>

      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10">
        {/* Announcement Banner */}
        <div className="flex justify-center">
          <a
            className="inline-flex items-center gap-x-2 bg-white border border-gray-200 text-sm text-gray-800 p-1 ps-3 rounded-full transition hover:border-gray-300"
            href="#contact"
          >
            🚀 New Release - AI Tools Suite
            <span className="py-1.5 px-2.5 inline-flex justify-center items-center gap-x-2 rounded-full bg-gray-200 font-semibold text-sm text-gray-600">
              <svg
                className="shrink-0 size-4"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </span>
          </a>
        </div>

        {/* Title */}
        <div className="mt-5 max-w-2xl text-center mx-auto">
          <h1 className="block font-bold text-gray-800 text-4xl md:text-5xl lg:text-6xl">
            Building the Future with{" "}
            <span className="bg-clip-text bg-gradient-to-tr from-blue-600 to-violet-600 text-transparent">
              Nebuloft
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <div className="mt-5 max-w-3xl text-center mx-auto">
          <p className="text-lg text-gray-600">
            Nebuloft is a next-generation software company creating AI-powered
            and IoT-driven solutions. We help businesses innovate faster,
            smarter, and scale seamlessly with cutting-edge technologies.
          </p>
        </div>

        {/* Buttons */}
        <div className="mt-8 gap-4 flex justify-center">
          {/* Primary button */}
          <a href="#services" className="hero-btn">
            Get Started
            <svg
              className="shrink-0 size-4 ml-2"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </a>

          {/* Secondary button */}
          <a href="#contact" className="hero-btn secondary">
            Contact Us
            <svg
              className="shrink-0 size-4 ml-2"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
              <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
            </svg>
          </a>
        </div>
        {/* End Buttons */}

        <div className="mt-5 flex flex-col sm:flex-row justify-center items-center gap-1.5 sm:gap-3">
          <div className="flex flex-wrap gap-1 sm:gap-3">
            <span className="text-sm text-gray-600">
              Empowering Innovation in:
            </span>
            <span className="text-sm font-bold text-gray-900">AI • IoT • Cloud</span>
          </div>

          <svg
            className="hidden sm:block size-5 text-gray-300"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M6 13L10 3"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>

          <a
            className="inline-flex items-center gap-x-1 text-sm text-blue-600 decoration-2 hover:underline font-medium"
            href="#features"
          >
            Learn More About Us
            <svg
              className="shrink-0 size-4"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
