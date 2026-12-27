"use client";

import { useState } from "react";
import Link from "next/link";
import { Expand, ArrowRight } from "lucide-react";
import { SLIDER_NOTICES } from "@/data/liveContent";
import { Lightbox } from "@/components/Lightbox";

const RESULT_CLASSES = [
  { label: "10th Board", href: "/results?class=10th" },
  { label: "12th Board", href: "/results?class=12th" },
];

export function EventsNewsSection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const highlightPosters = SLIDER_NOTICES.slice(0, 8);
  const lightboxImages = SLIDER_NOTICES.map((s) => ({
    src: s.image,
    caption: s.title,
  }));

  return (
    <section className="py-16 sm:py-24 bg-cream border-t border-sand">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold mb-2">
              Academic Track Record
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy tracking-tight">
              Board Results
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {RESULT_CLASSES.map((rc) => (
              <Link
                key={rc.label}
                href={rc.href}
                className="rounded-md bg-white border border-sand hover:border-navy text-navy px-4 py-2 text-xs sm:text-sm font-medium transition-colors"
              >
                {rc.label}
              </Link>
            ))}
            <Link
              href="/results"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold transition-colors ml-2"
            >
              <span>View all</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Full-Width Uncropped Result Posters */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {highlightPosters.map((item, idx) => (
            <button
              key={`${item.title}-${idx}`}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group rounded-lg overflow-hidden bg-white border border-sand hover:border-navy/40 transition-colors text-left flex flex-col"
            >
              <div className="aspect-square w-full bg-white p-2.5 overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
                  loading="lazy"
                />
                <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-md bg-white/95 border border-sand text-navy flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="px-3.5 py-2.5 bg-white border-t border-sand/70 w-full">
                <p className="text-xs sm:text-sm font-medium text-navy truncate">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>

        <p className="text-xs text-muted">Click any result sheet to enlarge.</p>
      </div>

      <Lightbox
        images={lightboxImages}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </section>
  );
}
