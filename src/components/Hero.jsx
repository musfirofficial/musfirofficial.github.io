import React, { useState, useEffect } from "react";
import ContactLine from "./ContactLine.jsx";

export default function Hero({ onOpenReadMore }) {
  const [colomboTime, setColomboTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      // Sri Lanka Colombo Time (Asia/Colombo) formatted like "● 02:58 AM"
      const options = {
        timeZone: "Asia/Colombo",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      };
      const formatter = new Intl.DateTimeFormat("en-US", options);
      setColomboTime(formatter.format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-svh flex flex-col justify-between pt-8 sm:pt-12 lg:pt-14 pb-8 sm:pb-12">
      {/* TOP: Main Headline + Read More & Time */}
      <div className="w-full">
        {/* Full width headline without max-w constraints */}
        <h1 className="hero-heading">
          <span>
            I’m Musfir Thahir, an AI-driven software engineer and freelancer
            from Sri Lanka, currently a BIT undergraduate at UCSC.
          </span>{" "}
          <span>
            Passionate about building smart, practical systems that solve real
            problems.
          </span>
        </h1>

        {/* Next Line: Read More link and Time indicator residing together */}
        <div className="hero-actions mt-6 sm:mt-8 flex items-center justify-between gap-4">
          <button
            onClick={onOpenReadMore}
            className="group inline-flex items-center gap-2 text-neutral-500 hover:text-neutral-900 transition-colors primary-copy font-sans font-semibold cursor-pointer"
          >
            <span>Read More</span>
            <span className="transform group-hover:translate-x-1.5 transition-transform inline-block">
              →
            </span>
          </button>

          {/* Time moved to this line with increased font size */}
          <div className="font-sans text-sm sm:text-base text-neutral-800 flex items-center gap-2 shrink-0 font-medium">
            <span className="w-2 h-2 rounded-full bg-neutral-900 inline-block"></span>
            <span>{colomboTime || "08:30 PM"}</span>
          </div>
        </div>
      </div>

      {/* BOTTOM: Contact line at the bottom of the 100vh hero section */}
      <div className="w-full mt-auto pt-12">
        <ContactLine />
      </div>
    </section>
  );
}
