"use client";

import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

interface LightboxProps {
  images: { src: string; caption?: string }[];
  index: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((index + 1) % images.length);
      if (e.key === "ArrowLeft") onNavigate((index - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, images.length, onClose, onNavigate]);

  if (index === null || !images[index]) return null;
  const current = images[index];

  return (
    <div
      className="fixed inset-0 z-50 bg-navy-deep/95 flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={current.caption || "Image preview"}
    >
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-2 z-20">
        <a
          href={current.src}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          aria-label="Open full image in new tab"
          title="Open original"
          className="w-10 h-10 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
        </a>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="w-10 h-10 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((index - 1 + images.length) % images.length);
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((index + 1) % images.length);
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      <div
        className="max-w-5xl w-full flex flex-col items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={current.src}
          alt={current.caption || "Preview"}
          className="max-h-[78vh] w-auto max-w-full rounded-md object-contain shadow-2xl"
        />
        <div className="text-center text-white/90 px-4">
          {current.caption && <p className="font-medium text-sm sm:text-base">{current.caption}</p>}
          <p className="text-xs text-white/55 mt-1">
            {index + 1} of {images.length}
          </p>
        </div>
      </div>
    </div>
  );
}
