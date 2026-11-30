"use client";

import { useEffect, useState } from "react";

const LINKS = [
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["toolkit", "Toolkit"],
  ["credentials", "Credentials"],
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);

      const y = window.scrollY + 140;
      let current = "";
      LINKS.forEach(([id]) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top + window.scrollY <= y)
          current = id;
      });
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-2xl border px-3 transition-all duration-300 sm:px-4 ${
          scrolled
            ? "border-[#E5E7EB] bg-white/80 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        {/* Monogram + availability */}
        <div className="flex items-center gap-3">
          <a
            href="#top"
            className="font-display inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F172A] text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            MYK
          </a>
          <div className="hidden items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#475569] sm:inline-flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#059669] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#059669]" />
            </span>
            Open to full-time roles
          </div>
        </div>

        {/* Desktop links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 text-sm font-medium md:flex"
        >
          {LINKS.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={`rounded-lg px-3 py-1.5 transition-colors ${
                active === id
                  ? "bg-[#EFF6FF] text-[#1D4ED8]"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href="/Minhajul_Yusri_Khairi-CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#CBD5E1] sm:inline-flex"
          >
            View CV
          </a>
          <a
            href="#contact"
            className="rounded-xl bg-[#1D4ED8] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF] sm:text-sm"
          >
            Get in touch
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation"
            aria-expanded={open}
            className="rounded-xl border border-[#E5E7EB] bg-white p-2 text-[#0F172A] md:hidden"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {open ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-[#E5E7EB] bg-white/95 p-3 shadow-lg backdrop-blur-xl md:hidden">
          <div className="grid grid-cols-2 gap-2">
            {LINKS.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 py-2.5 text-sm font-medium text-[#0F172A]"
              >
                {label}
              </a>
            ))}
            <a
              href="/Minhajul_Yusri_Khairi-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="col-span-2 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 py-2.5 text-center text-sm font-medium text-[#0F172A]"
            >
              View CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
