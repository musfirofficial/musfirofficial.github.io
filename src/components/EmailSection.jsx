import React, { useState } from "react";
import { emailAddress } from "../data/contact.js";

export default function EmailSection() {
  const [copyStatus, setCopyStatus] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="flex w-full scroll-mt-16 flex-col items-center py-10 text-center sm:py-16"
    >
      <h2 data-appear="text" id="contact-heading" className="text-[clamp(3.5rem,11vw,8.5rem)] leading-[0.95] tracking-[-0.035em]">
        Let’s bring your<br />idea to life.
      </h2>
      <button
        type="button"
        onClick={copyEmail}
        className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full border border-neutral-400 px-8 text-base font-medium text-neutral-900 transition-colors hover:border-neutral-800 focus-visible:border-neutral-800 sm:mt-12"
      >
        {copyStatus === "copied" ? "Email copied" : "Copy email"}
      </button>
      <p role="status" className={copyStatus === "failed" ? "mt-3 text-sm text-neutral-600" : "sr-only"}>
        {copyStatus === "copied" && "Email address copied to clipboard."}
        {copyStatus === "failed" && "Clipboard unavailable. Allow clipboard access and try again."}
      </p>
    </section>
  );
}
