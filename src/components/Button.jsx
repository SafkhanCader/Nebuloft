import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react"; // nice modern arrow icon

export default function Button() {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when user scrolls down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // Smooth scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-50 flex items-center justify-center 
          w-12 h-12 rounded-full border-4 border-black bg-white text-black shadow-lg 
          hover:translate-y-[-4px] hover:shadow-2xl hover:bg-[#5ad641] 
          dark:bg-neutral-900 dark:text-white dark:border-white
          transition-all duration-300 ease-in-out"
        >
          <ArrowUp size={22} />
        </button>
      )}
    </>
  );
}
