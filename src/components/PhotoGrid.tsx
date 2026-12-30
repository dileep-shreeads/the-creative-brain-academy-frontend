"use client";

import { useState } from "react";
import { Expand } from "lucide-react";
import { Lightbox } from "./Lightbox";

interface PhotoGridProps {
  images: { src: string; caption?: string }[];
  columns?: 2 | 3 | 4;
  aspectClass?: string;
  imageFit?: "cover" | "contain";
}

export function PhotoGrid({
  images,
  columns = 3,
  aspectClass = "aspect-[4/3]",
  imageFit = "cover",
}: PhotoGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const gridCols =
    columns === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : columns === 4
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <>
      <div className={`grid ${gridCols} gap-5`}>
        {images.map((img, idx) => (
          <button
            key={`${img.src}-${idx}`}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group card-lift relative rounded-lg overflow-hidden bg-white border border-sand hover:border-gold/50 text-left flex flex-col"
          >
            <div
              className={`${aspectClass} w-full overflow-hidden relative ${
                imageFit === "contain" ? "bg-white p-2.5" : "bg-cream"
              }`}
            >
              <img
                src={img.src}
                alt={img.caption || `Gallery photo ${idx + 1}`}
                className={`w-full h-full transition-transform duration-500 ${
                  imageFit === "contain"
                    ? "object-contain group-hover:scale-[1.02]"
                    : "object-cover group-hover:scale-105"
                }`}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-3 right-3 w-8 h-8 rounded-md bg-white/95 border border-sand text-navy group-hover:text-gold flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-sm">
                <Expand className="w-3.5 h-3.5" />
              </span>
            </div>
            {img.caption && (
              <div className="px-3.5 py-2.5 bg-white border-t border-sand/70 w-full">
                <p className="text-xs sm:text-sm font-medium text-navy truncate">
                  {img.caption}
                </p>
              </div>
            )}
          </button>
        ))}
      </div>

      <Lightbox
        images={images}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </>
  );
}
