"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Expand, ArrowRight } from "lucide-react";
import { RESULTS, type ResultClass, type ResultRecord } from "@/data/results";
import { Lightbox } from "@/components/Lightbox";

const GROUPS: { key: ResultClass; heading: string; href: string }[] = [
  { key: "10th", heading: "10th Board", href: "/results?class=10th" },
  { key: "12th", heading: "12th Board", href: "/results?class=12th" },
];

export function EventsNewsSection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const orderedItems = useMemo(() => {
    const items: { record: ResultRecord; flatIndex: number }[] = [];
    let idx = 0;
    for (const group of GROUPS) {
      for (const rec of RESULTS) {
        if (rec.classLevel === group.key) {
          items.push({ record: rec, flatIndex: idx++ });
        }
      }
    }
    return items;
  }, []);

  const lightboxImages = useMemo(
    () =>
      orderedItems.map(({ record: r }) => ({
        src: r.image,
        caption: `${r.classLevel} Board · ${r.year} — ${r.title}`,
      })),
    [orderedItems]
  );

  return (
    <section className="py-16 sm:py-24 bg-cream border-t border-sand">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="w-7 h-[2px] bg-gold shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                Academic Track Record
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy tracking-tight">
              Board Results
            </h2>
          </div>

          <Link
            href="/results"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold transition-colors shrink-0"
          >
            <span>View all results</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Two Clear Headings: 10th Board & 12th Board */}
        <div className="space-y-12">
          {GROUPS.map((group) => {
            const groupItems = orderedItems.filter(
              (entry) => entry.record.classLevel === group.key
            );
            if (groupItems.length === 0) return null;

            return (
              <div key={group.key} className="space-y-5">
                <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-sand">
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                    {group.heading}
                  </h3>
                  <Link
                    href={group.href}
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-muted hover:text-navy transition-colors"
                  >
                    <span>{groupItems.length} results</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {groupItems.map(({ record: item, flatIndex }) => (
                    <button
                      key={`${item.classLevel}-${item.image}-${flatIndex}`}
                      type="button"
                      onClick={() => setLightboxIdx(flatIndex)}
                      className="group card-lift rounded-lg overflow-hidden bg-white border border-sand hover:border-gold/50 text-left flex flex-col"
                    >
                      <div className="aspect-square w-full bg-white p-2.5 overflow-hidden relative">
                        <img
                          src={item.image}
                          alt={`${item.classLevel} Board Result ${item.year}`}
                          className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
                          loading="lazy"
                        />
                        <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-md bg-white/95 border border-sand text-navy flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Expand className="w-3.5 h-3.5" />
                        </span>
                      </div>
                      <div className="px-3.5 py-2.5 bg-white border-t border-sand/70 flex items-center justify-between gap-3 w-full">
                        <p className="text-xs sm:text-sm font-medium text-navy truncate">
                          {item.title}
                        </p>
                        <span className="text-xs font-semibold text-muted shrink-0">
                          {item.year}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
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
