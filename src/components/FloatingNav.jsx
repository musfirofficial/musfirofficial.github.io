import React, { useState, useEffect, useRef } from "react";
import { ArrowDown, X } from "lucide-react";
import { emailAddress } from "../data/contact.js";
import { projects } from "../data/projects.js";

export default function FloatingNav() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const [atBottom, setAtBottom] = useState(false);
  const arrowLabel = atBottom ? "Back to top" : "Jump to next section";
  const menuRef = useRef(null);
  const exitAnimation = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      // Visible only if scrolled more than 150vh (1.5 * viewport height)
      const threshold = window.innerHeight * 1.5;
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setAtBottom(bottom);
      setIsVisible(window.scrollY > threshold || (bottom && window.scrollY > 0));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const menu = menuRef.current;
    const previousOverflow = document.body.style.overflow;
    menu.showModal();
    document.body.style.overflow = "hidden";

    const entrance = !window.matchMedia("(prefers-reduced-motion: reduce)").matches && menu.animate(
      [{ transform: "translateY(105%)" }, { transform: "translateY(0)" }],
      { duration: 380, easing: "cubic-bezier(.16,1,.3,1)" }
    );

    return () => {
      if (entrance) entrance.cancel();
      exitAnimation.current?.cancel();
      exitAnimation.current = null;
      menu.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  const closeMenu = (destination) => {
    if (exitAnimation.current) return;
    const finish = () => {
      setIsMenuOpen(false);
      if (destination) window.location.hash = destination;
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    const menu = menuRef.current;
    const animation = menu.animate(
      [{ transform: getComputedStyle(menu).transform }, { transform: "translateY(105%)" }],
      { duration: 240, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" }
    );
    exitAnimation.current = animation;
    animation.onfinish = finish;
  };

  const followMenuLink = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    closeMenu(event.currentTarget.hash);
  };

  // Jump to the next component below current scroll position
  const jumpToNext = () => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    if (atBottom) {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const targets = [
      document.getElementById("skills"),
      document.getElementById("works"),
      ...projects.map((p) => document.getElementById(`project-${p.id}`)),
      document.getElementById("blog"),
      document.getElementById("contact"),
      document.querySelector("footer"),
    ].filter(Boolean);

    // Find the next element whose top is below the viewport header (rect.top > 80px)
    const nextTarget = targets.find((el) => {
      const rect = el.getBoundingClientRect();
      return rect.top > 80;
    });

    if (nextTarget) {
      nextTarget.scrollIntoView({ behavior });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior });
    }
  };

  const copyContact = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopyStatus("Email copied.");
    } catch {
      setCopyStatus(`Copy manually: ${emailAddress}`);
    }
  };

  return (
    <>
      {/* Floating 2-button dock enclosed in a pill badge at the bottom-right */}
      <div
        inert={!isVisible}
        className={`fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40 transition-all duration-300 motion-reduce:transition-none ${
          isVisible && !isMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-8 pointer-events-none"
        }`}
      >
        {/* Black Pill Badge Housing Both Buttons */}
        <div className="flex items-center gap-2 p-1.5 rounded-full bg-neutral-950/95 backdrop-blur-md border border-neutral-800 shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
          {/* Button 1: Menu button with '=' icon like in reference image */}
          <button
            onClick={() => {
              setCopyStatus("");
              setIsMenuOpen(true);
            }}
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-neutral-900 bg-[#c3c7cc] hover:bg-[#b0b5bc] flex items-center justify-center shadow-sm active:scale-95 transition-all cursor-pointer"
            title="Open navigation menu"
            aria-label="Open navigation menu"
            aria-haspopup="dialog"
          >
            <div className="flex flex-col gap-1 items-center justify-center">
              <span className="w-4 h-[2px] bg-neutral-950 rounded-full block"></span>
              <span className="w-4 h-[2px] bg-neutral-950 rounded-full block"></span>
            </div>
          </button>

          {/* Button 2: Arrow pointing to bottom (smoothly jumps to next section/project) */}
          <button
            onClick={jumpToNext}
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-neutral-900 bg-white hover:bg-neutral-100 text-neutral-950 flex items-center justify-center shadow-sm active:scale-95 transition-all cursor-pointer"
            title={arrowLabel}
            aria-label={arrowLabel}
          >
            <ArrowDown aria-hidden="true" className={`size-5 stroke-[2.2] ${atBottom ? "rotate-180" : ""}`} />
          </button>
        </div>
      </div>

      <dialog
        ref={menuRef}
        aria-label="Navigation menu"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto open:flex flex-col bg-[#f4f2ee] px-5 pt-7 pb-[max(1rem,env(safe-area-inset-bottom))] text-neutral-950 backdrop:bg-black/25 sm:px-10 sm:pt-10"
      >
        <nav aria-label="Portfolio" className="my-auto grid w-full grid-cols-[0.85fr_1.15fr] gap-x-3 pb-7 text-left font-sans text-[clamp(1.45rem,6.6vw,4rem)] font-bold leading-[1.1] tracking-tight sm:gap-x-10 sm:pb-12">
          <div className="flex min-w-0 flex-col items-start">
            <a onClick={followMenuLink} href="#about" className="inline-flex min-h-11 items-center py-2 hover:text-neutral-600">About me</a>
            <span className="inline-flex min-h-11 items-center py-2 text-neutral-600">Blogs</span>
            <button type="button" onClick={copyContact} aria-label="Contact — copy email address" className="min-h-11 cursor-pointer py-2 text-left hover:text-neutral-600">
              Contact
            </button>
            <span role="status" className="max-w-full select-text text-sm font-normal tracking-normal text-neutral-700 [overflow-wrap:anywhere]">{copyStatus}</span>
          </div>
          <div aria-label="Selected work" role="group" className="flex min-w-0 flex-col items-start">
            {projects.map((project) => (
              <a onClick={followMenuLink} key={project.id} href={`#project-${project.id}`} className="inline-flex min-h-11 items-center py-2 hover:text-neutral-600">
                {project.title}
              </a>
            ))}
          </div>
        </nav>

        {/* Bottom Close Button (circular black close button like in reference image) */}
        <div className="flex justify-end border-t border-neutral-300 pt-3">
          <button
            onClick={() => closeMenu()}
            className="w-11 h-11 rounded-full bg-neutral-950 text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all cursor-pointer"
            title="Close menu"
            aria-label="Close menu"
          >
            <X className="w-4.5 h-4.5 stroke-[2.5]" />
          </button>
        </div>
      </dialog>
    </>
  );
}
