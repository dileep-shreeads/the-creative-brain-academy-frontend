"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export function EnquireDropdownButton({
  className = "w-full inline-flex items-center justify-center gap-1.5 rounded-md bg-gold text-white hover:bg-gold-dark px-4 py-2.5 text-sm font-semibold transition-colors",
}: {
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={className}
      >
        <span>Enquire Now</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute left-0 right-0 top-full mt-1.5 z-30 rounded-lg bg-white border border-sand shadow-xl p-1.5 flex flex-col text-left"
        >
          <Link
            href="/contact"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="rounded-md px-3 py-2.5 hover:bg-cream transition-colors"
          >
            <span className="block text-[13.5px] font-semibold text-navy">
              For Job Opportunity
            </span>
            <span className="block text-xs text-muted mt-0.5">
              Teaching &amp; staff careers
            </span>
          </Link>
          <Link
            href="/admissions"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="rounded-md px-3 py-2.5 hover:bg-cream transition-colors"
          >
            <span className="block text-[13.5px] font-semibold text-navy">
              For Student Admission
            </span>
            <span className="block text-xs text-muted mt-0.5">
              Nursery to Class XII
            </span>
          </Link>
        </div>
      )}
    </div>
  );
}
