"use client";

import { useState } from "react";
import Link from "next/link";
import { Expand, ArrowRight } from "lucide-react";
import { EVENTS_AND_NEWS, SLIDER_NOTICES } from "@/data/liveContent";
import { Lightbox } from "@/components/Lightbox";

const RESULT_CLASSES = [
  { label: "Class 5th", href: "/results?class=5th" },
  { label: "Class 8th", href: "/results?class=8th" },
  { label: "Class 10th", href: "/results?class=10th" },
  { label: "Class 12th", href: "/results?class=12th" },
];

export function EventsNewsSection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [expandedAll, setExpandedAll] = useState(false);

  const visibleNews = expandedAll ? EVENTS_AND_NEWS : EVENTS_AND_NEWS.slice(0, 6);
  const highlightPosters = SLIDER_NOTICES.slice(0, 6);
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
              Results &amp; Announcements
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy tracking-tight">
              Board Results &amp; Notice Board
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {RESULT_CLASSES.map((rc) => (
              <Link
                key={rc.label}
                href={rc.href}
                className="rounded-md bg-white border border-sand hover:border-navy text-navy px-4 py-2 text-xs sm:text-sm font-medium transition-colors"
              >
                {rc.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Uncropped Result Posters */}
          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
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
                  <div className="px-3 py-2.5 bg-white border-t border-sand/70 w-full">
                    <p className="text-xs font-medium text-navy truncate">{item.title}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-muted">Click any result sheet to enlarge.</p>
              <Link
                href="/results"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold transition-colors"
              >
                <span>View all board results</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right: Clean School Notice Board */}
          <div className="lg:col-span-5 rounded-lg bg-white border border-sand p-6 sm:p-7">
            <div className="flex items-center justify-between pb-4 border-b border-sand">
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-navy">
                Events &amp; News
              </h3>
              <span className="text-xs text-muted font-medium">
                {EVENTS_AND_NEWS.length} notices
              </span>
            </div>

            <div className="divide-y divide-sand/80 max-h-[500px] overflow-y-auto pr-1 slim-scrollbar">
              {visibleNews.map((item, idx) => (
                <article key={idx} className="py-4">
                  <p className="text-sm text-ink/90 leading-relaxed whitespace-pre-line">
                    {item}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-sand flex flex-wrap gap-3">
              {EVENTS_AND_NEWS.length > 6 && (
                <button
                  type="button"
                  onClick={() => setExpandedAll(!expandedAll)}
                  className="flex-1 rounded-md border border-sand bg-cream hover:border-navy py-2.5 px-4 text-xs sm:text-sm font-semibold text-navy transition-colors"
                >
                  {expandedAll ? "Show fewer" : `Show all (${EVENTS_AND_NEWS.length})`}
                </button>
              )}
              <Link
                href="/events-news"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-navy text-white hover:bg-navy-soft py-2.5 px-4 text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Open Bulletin</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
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
