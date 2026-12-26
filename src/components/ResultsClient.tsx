"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Expand, RotateCcw } from "lucide-react";
import { RESULTS, RESULT_CLASSES, type ResultClass } from "@/data/results";
import { Lightbox } from "./Lightbox";

export function ResultsClient() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("class") as ResultClass | null;
  const validInitial: ResultClass | "all" =
    initialParam && ["5th", "8th", "10th", "12th"].includes(initialParam)
      ? initialParam
      : "all";

  const [selectedClass, setSelectedClass] = useState<ResultClass | "all">(validInitial);
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const availableYears = useMemo(() => {
    const base =
      selectedClass === "all"
        ? RESULTS
        : RESULTS.filter((r) => r.classLevel === selectedClass);
    return Array.from(new Set(base.map((r) => r.year)))
      .filter((y) => y !== "Archive")
      .sort()
      .reverse();
  }, [selectedClass]);

  const filtered = useMemo(() => {
    return RESULTS.filter((r) => {
      const classOk = selectedClass === "all" || r.classLevel === selectedClass;
      const yearOk = selectedYear === "all" || r.year === selectedYear;
      return classOk && yearOk;
    });
  }, [selectedClass, selectedYear]);

  const lightboxImages = useMemo(
    () =>
      filtered.map((r) => ({
        src: r.image,
        caption: `Class ${r.classLevel} · ${r.year} — ${r.title}`,
      })),
    [filtered]
  );

  return (
    <div className="space-y-8">
      <div className="space-y-4 pb-5 border-b border-sand">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedClass("all");
                setSelectedYear("all");
              }}
              className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                selectedClass === "all"
                  ? "bg-navy text-white font-semibold"
                  : "bg-cream border border-sand text-navy hover:border-navy/40"
              }`}
            >
              All Classes ({RESULTS.length})
            </button>
            {RESULT_CLASSES.map((rc) => {
              const count = RESULTS.filter((r) => r.classLevel === rc.key).length;
              return (
                <button
                  key={rc.key}
                  type="button"
                  onClick={() => {
                    setSelectedClass(rc.key);
                    setSelectedYear("all");
                  }}
                  className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                    selectedClass === rc.key
                      ? "bg-navy text-white font-semibold"
                      : "bg-cream border border-sand text-navy hover:border-navy/40"
                  }`}
                >
                  {rc.shortLabel} ({count})
                </button>
              );
            })}
          </div>

          {(selectedClass !== "all" || selectedYear !== "all") && (
            <button
              type="button"
              onClick={() => {
                setSelectedClass("all");
                setSelectedYear("all");
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-navy transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-muted mr-2">Session:</span>
          <button
            type="button"
            onClick={() => setSelectedYear("all")}
            className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
              selectedYear === "all"
                ? "bg-gold text-navy-deep font-semibold"
                : "border border-sand text-navy hover:border-navy/40"
            }`}
          >
            All Years
          </button>
          {availableYears.map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => setSelectedYear(yr)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                selectedYear === yr
                  ? "bg-gold text-navy-deep font-semibold"
                  : "border border-sand text-navy hover:border-navy/40"
              }`}
            >
              {yr}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-muted">
        Showing <span className="font-semibold text-navy">{filtered.length}</span> official result sheets. Click any sheet to enlarge.
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-lg bg-cream border border-sand p-12 text-center text-muted">
          No result sheets found for this filter combination.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item, idx) => (
            <button
              key={`${item.classLevel}-${item.image}-${idx}`}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group rounded-lg overflow-hidden bg-white border border-sand hover:border-navy/40 transition-colors text-left flex flex-col"
            >
              <div className="relative aspect-square w-full bg-white p-3 overflow-hidden">
                <img
                  src={item.image}
                  alt={`Class ${item.classLevel} Result ${item.year}`}
                  className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 right-3 w-8 h-8 rounded-md bg-white/95 border border-sand text-navy flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="px-4 py-3 bg-cream/60 border-t border-sand/70 flex items-center justify-between gap-3 w-full">
                <p className="text-sm font-medium text-navy truncate">{item.title}</p>
                <span className="text-xs font-semibold text-muted shrink-0">
                  {item.classLevel} · {item.year}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      <Lightbox
        images={lightboxImages}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={setLightboxIdx}
      />
    </div>
  );
}
