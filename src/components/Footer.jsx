import React from "react";

export default function Footer({ copyrightOnly = false }) {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  return (
    <footer className={`w-full flex flex-col items-center justify-center text-center ${copyrightOnly ? "py-12" : "min-h-[15rem] sm:min-h-[23rem] gap-6"}`}>
      {!copyrightOnly && (
        <button
        onClick={scrollToTop}
        className="font-sans text-5xl sm:text-7xl font-bold text-neutral-600 hover:text-neutral-900 transition-colors duration-200 cursor-pointer tracking-tight"
      >
        Back to Top
        </button>
      )}

      {/* Copyright line matching reference typography */}
      <div className="font-sans text-xs sm:text-xl font-bold text-neutral-900 tracking-tight">
        Copyright © 2026
      </div>
    </footer>
  );
}
