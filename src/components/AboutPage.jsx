import React, { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import portrait from "../assets/musfir-portrait.webp";
import { emailLink } from "../data/contact.js";
import ContactLine from "./ContactLine.jsx";
import Footer from "./Footer.jsx";

export default function AboutPage({ onBack }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="min-h-screen bg-[#faf9f8] text-[#161616] flex flex-col font-sans selection:bg-neutral-900 selection:text-white animate-fadeIn">
      <main className="w-full mx-auto px-5 sm:px-8 md:px-12 lg:px-16 flex-1 flex flex-col pt-8 sm:pt-12">
        <div className="flex items-center justify-between pb-8 sm:pb-12 font-sans">
          <button
            onClick={onBack}
            className="group inline-flex items-center gap-2 font-normal text-neutral-950 text-lg sm:text-3xl tracking-tight hover:text-neutral-500 transition-colors cursor-pointer"
          >
            <span className="transform group-hover:-translate-x-1.5 transition-transform inline-block font-normal">
              ←
            </span>
            <span>Back to Works</span>
          </button>

          <span className="font-normal text-neutral-950 text-lg sm:text-3xl tracking-tight">
            Musfir Thahir
          </span>
        </div>

        <div className="pt-4 sm:pt-6">
          <span className="text-xl sm:text-3xl font-sans font-normal text-neutral-950 tracking-tight">
            About Me
          </span>
          <div className="w-full border-t border-neutral-300/80 mt-3 sm:mt-5" />
        </div>

        <div className="my-8 sm:my-14 w-full">
          <h1 className="page-heading">
            I’m Musfir. I got my start fixing computers in Batticaloa, Sri Lanka.
            Today I split my time between studying, working with clients, and teaching ICT.
          </h1>
        </div>

        <div className="w-full space-y-5 primary-copy leading-relaxed text-neutral-700 sm:space-y-7">
          <p>
            In 2022, I completed FIT at the{" "}
            <a
              href="https://ucsc.cmb.ac.lk/"
              className="text-neutral-600 no-underline transition-colors hover:text-neutral-900"
            >
              University of Colombo School of Computing (UCSC)
            </a>
            . That same year, I worked as a computer technician in my local area.
            Before I could fix a problem, I had to listen to someone describe
            what had gone wrong, often in their own words. That habit has stayed with me.
          </p>
          <p>
            I started my Bachelor of Information Technology (BIT) in 2023.
            Alongside my studies, I’ve spent the past two years building student
            management systems, point-of-sale (POS) software, mobile apps,
            websites, and Internet of Things (IoT) systems for clients. Some of
            my work has focused on UI/UX and graphic design. Across those
            projects, I’ve learned to ask clients how people will use what we’re
            making and keep them involved as the work takes shape.
          </p>
          <p>
            For the past two years, I’ve also taught GCE O/L ICT, both locally
            and online. Teaching has made me more patient. When an explanation
            doesn’t land, I try a different example and give the student time to
            work through it. I bring that same care to conversations with clients.
          </p>
        </div>

        <div className="mt-10 sm:mt-14 mb-14 sm:mb-20">
          <a
            href={emailLink}
            className="contact-action"
          >
            <span>Email me</span>
            <ArrowUpRight className="w-5 h-5 stroke-[2]" />
          </a>
        </div>

        <div className="w-full aspect-[16/9] sm:aspect-[21/9] bg-[#f0ede6] rounded-2xl md:rounded-3xl border border-neutral-300/80 overflow-hidden shadow-sm relative group mb-14 sm:mb-20">
          <img
            src={portrait}
            alt="Portrait of Musfir Thahir"
            className="w-full h-full object-cover object-[center_30%]"
          />
        </div>

        <Footer />
        <ContactLine className="mb-8 sm:mb-12" />
      </main>
    </div>
  );
}
