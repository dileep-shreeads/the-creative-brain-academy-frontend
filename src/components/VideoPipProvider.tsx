"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import Link from "next/link";
import { X, Maximize2, Minimize2, ArrowRight } from "lucide-react";
import type { VideoItem } from "@/data/media";

interface VideoPipContextValue {
  activeVideo: VideoItem | null;
  openVideo: (video: VideoItem, expanded?: boolean) => void;
  closeVideo: () => void;
}

const VideoPipContext = createContext<VideoPipContextValue | null>(null);

export function useVideoPip() {
  const ctx = useContext(VideoPipContext);
  if (!ctx) {
    throw new Error("useVideoPip must be used within VideoPipProvider");
  }
  return ctx;
}

export function VideoPipProvider({ children }: { children: ReactNode }) {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const openVideo = useCallback((video: VideoItem, expanded = false) => {
    setActiveVideo(video);
    setIsExpanded(expanded);
  }, []);

  const closeVideo = useCallback(() => {
    setActiveVideo(null);
    setIsExpanded(false);
  }, []);

  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isExpanded) {
          setIsExpanded(false);
        } else {
          closeVideo();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeVideo, isExpanded, closeVideo]);

  useEffect(() => {
    if (isExpanded && activeVideo) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isExpanded, activeVideo]);

  return (
    <VideoPipContext.Provider value={{ activeVideo, openVideo, closeVideo }}>
      {children}

      {activeVideo && (
        <div
          className={
            isExpanded
              ? "fixed inset-0 z-50 bg-navy-deep/85 flex items-center justify-center p-4 sm:p-8"
              : "fixed bottom-32 sm:bottom-36 right-4 sm:right-5 z-40 w-[min(360px,calc(100vw-2rem))]"
          }
          onClick={isExpanded ? () => setIsExpanded(false) : undefined}
          role="dialog"
          aria-modal={isExpanded}
          aria-label={activeVideo.title}
        >
          <div
            className={`rounded-lg bg-navy-deep border border-white/15 shadow-2xl overflow-hidden flex flex-col ${
              isExpanded ? "w-full max-w-4xl" : "w-full"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Bar */}
            <div className="px-3.5 py-2.5 bg-navy-deep border-b border-white/10 flex items-center justify-between gap-2 text-white">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gold-light truncate">
                  {activeVideo.subtitle}
                </p>
                <p className="font-serif text-xs sm:text-sm font-semibold truncate">
                  {activeVideo.title}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsExpanded((v) => !v)}
                  aria-label={isExpanded ? "Minimize to Picture-in-Picture" : "Expand video"}
                  title={isExpanded ? "Picture-in-Picture" : "Expand"}
                  className="w-7 h-7 rounded hover:bg-white/15 text-white/85 hover:text-white flex items-center justify-center transition-colors"
                >
                  {isExpanded ? (
                    <Minimize2 className="w-3.5 h-3.5" />
                  ) : (
                    <Maximize2 className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={closeVideo}
                  aria-label="Close video player"
                  title="Close"
                  className="w-7 h-7 rounded hover:bg-white/15 text-white/85 hover:text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Video Frame */}
            <div className="relative aspect-video w-full bg-black">
              <iframe
                key={activeVideo.id}
                src={`${activeVideo.embedUrl}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            {/* Subtle Footer Link */}
            <div className="px-3.5 py-2 bg-navy border-t border-white/10 flex items-center justify-between text-[11px] text-white/75">
              <span>{isExpanded ? "Press Esc to minimize" : "Picture-in-Picture"}</span>
              <Link
                href="/gallery/videos"
                onClick={() => setIsExpanded(false)}
                className="inline-flex items-center gap-1 font-semibold text-gold-light hover:text-white transition-colors"
              >
                <span>All videos</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </VideoPipContext.Provider>
  );
}
