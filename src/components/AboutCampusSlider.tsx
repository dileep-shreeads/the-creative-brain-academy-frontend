"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface SliderPhoto {
  src: string;
  caption: string;
  category?: string;
}

export function AboutCampusSlider({ images }: { images: SliderPhoto[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightbox, setLightbox] = useState<SliderPhoto | null>(null);
  const count = images.length;

  useEffect(() => {
    if (count <= 1 || paused || lightbox) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, 3800);
    return () => window.clearInterval(id);
  }, [count, paused, lightbox]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  if (count === 0) return null;

  const first = images[index % count];
  const second = images[(index + 1) % count];
  const goPrev = () => setIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setIndex((prev) => (prev + 1) % count);

  return (
    <div
      className="space-y-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {[first, second].map((photo, slot) => (
            <button
              key={`${photo.src}-${slot}`}
              type="button"
              onClick={() => setLightbox(photo)}
              className={`group relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-cream border border-sand hover:border-gold transition-colors text-left cursor-zoom-in ${
                slot === 1 ? "hidden md:block" : "block"
              }`}
              aria-label={`View ${photo.caption}`}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/45 to-transparent px-4 pt-10 pb-3.5">
                {photo.category && (
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold-light">
                    {photo.category}
                  </p>
                )}
                <p className="font-serif text-base sm:text-lg font-semibold text-white leading-snug">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={goPrev}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 border border-sand text-navy flex items-center justify-center shadow-md hover:border-gold hover:text-gold transition-colors"
          aria-label="Previous campus photo"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={goNext}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 border border-sand text-navy flex items-center justify-center shadow-md hover:border-gold hover:text-gold transition-colors"
          aria-label="Next campus photo"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-0.5">
          {images.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setIndex(i)}
              className="p-2 flex items-center justify-center"
              aria-label={`Show slide ${i + 1}: ${photo.caption}`}
            >
              <span
                className={`block w-2 h-2 rounded-full transition-opacity ${
                  i === index ? "bg-gold opacity-100 scale-125" : "bg-navy/40 opacity-60 hover:opacity-100"
                }`}
              />
            </button>
          ))}
        </div>
        <p className="text-xs font-medium text-muted tabular-nums">
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </p>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-navy-deep/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 bg-navy text-white flex items-center justify-between gap-3">
              <p className="text-sm font-medium truncate">{lightbox.caption}</p>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="w-8 h-8 rounded-md hover:bg-white/15 flex items-center justify-center transition-colors shrink-0"
                aria-label="Close photo preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-cream flex items-center justify-center max-h-[80vh]">
              <img
                src={lightbox.src}
                alt={lightbox.caption}
                className="max-h-[80vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
