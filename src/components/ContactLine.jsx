import { emailLink } from "../data/contact.js";

export default function ContactLine({ className = "" }) {
  const twitterUrl = "https://x.com/Muxfir";
  const linkedinUrl = "https://www.linkedin.com/in/musfir-thahir/";

  return (
    <div className={`w-full ${className}`}>
      <div className="border-t border-neutral-300/70 sm:border-neutral-300/80 sm:pt-5 sm:pb-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between font-sans">
          {/* Left: Contact label (Hidden in mobile mode, visible on sm: screens and above) */}
          <div className="hidden sm:block font-normal text-neutral-950 primary-copy tracking-tight">
            Contact
          </div>

          {/* Links: Stacked full-width rows with dividers on mobile, horizontal row on desktop */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-8 lg:gap-12 primary-copy w-full sm:w-auto">
            {/* Email */}
            <div className="border-b border-neutral-300/70 sm:border-b-0 py-3.5 sm:py-0 w-full sm:w-auto">
              <a
                href={emailLink}
                className="block font-normal hover:text-neutral-950 text-neutral-500 transition-colors duration-150"
              >
                Email
              </a>
            </div>

            {/* X / Twitter */}
            <div className="border-b border-neutral-300/70 sm:border-b-0 py-3.5 sm:py-0 w-full sm:w-auto">
              <a
                href={twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-neutral-500 hover:text-neutral-950 transition-colors duration-150 font-normal"
              >
                X/Twitter
              </a>
            </div>

            {/* LinkedIn */}
            <div className="border-b border-neutral-300/70 sm:border-b-0 py-3.5 sm:py-0 w-full sm:w-auto">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-neutral-500 hover:text-neutral-950 transition-colors duration-150 font-normal"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
