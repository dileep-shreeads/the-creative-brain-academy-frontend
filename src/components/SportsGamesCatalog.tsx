"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { INDOOR_GAMES, OUTDOOR_SPORTS, type SportGameItem } from "@/data/facilities";

function SportGameCard({
  game,
  index,
  onOpenLightbox,
}: {
  game: SportGameItem;
  index: number;
  onOpenLightbox: (src: string, caption: string) => void;
}) {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const images = game.images;
  const count = images.length;

  useEffect(() => {
    if (count <= 1 || paused) return;
    const id = window.setInterval(() => {
      setSlide((prev) => (prev + 1) % count);
    }, 3200 + (index % 3) * 400);
    return () => window.clearInterval(id);
  }, [count, paused, index]);

  const activeSlide = count > 0 ? slide % count : 0;

  return (
    <article
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="group card-lift rounded-lg bg-white border border-sand overflow-hidden flex flex-col hover:border-gold"
    >
      <div className="relative aspect-square bg-cream overflow-hidden border-b border-sand">
        {count > 0 ? (
          <>
            <div
              className="flex h-full transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {images.map((src, i) => (
                <button
                  key={`${game.slug}-${i}`}
                  type="button"
                  onClick={() => onOpenLightbox(src, `${game.name} — Photo ${i + 1}`)}
                  className="w-full h-full shrink-0 bg-cream cursor-zoom-in"
                  aria-label={`View ${game.name} photo ${i + 1}`}
                >
                  <img
                    src={src}
                    alt={`${game.name} — Photo ${i + 1}`}
                    className="w-full h-full object-contain"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setSlide((prev) => (prev - 1 + count) % count)}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-navy/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity hover:bg-navy"
                  aria-label={`Previous ${game.name} photo`}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlide((prev) => (prev + 1) % count)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-navy/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity hover:bg-navy"
                  aria-label={`Next ${game.name} photo`}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <div className="absolute bottom-2 inset-x-0 flex items-center justify-center gap-0.5">
                  {images.map((_, i) => (
                    <button
                      key={`${game.slug}-dot-${i}`}
                      type="button"
                      onClick={() => setSlide(i)}
                      className="p-2 flex items-center justify-center"
                      aria-label={`Go to ${game.name} photo ${i + 1}`}
                    >
                      <span
                        className={`block w-2 h-2 rounded-full transition-opacity ${
                          i === activeSlide ? "bg-gold opacity-100 scale-125" : "bg-navy/50 opacity-60 hover:opacity-100"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center px-4 text-center bg-gradient-to-b from-cream to-white">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-gold/40 bg-gold-pale text-xs font-bold text-gold tabular-nums mb-2.5">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="font-serif text-base font-semibold text-navy leading-snug">
              {game.name}
            </p>
            <p className="text-[11px] text-muted mt-1">Photos updating soon</p>
          </div>
        )}
      </div>

      <div className="px-3.5 py-3 flex items-center justify-between gap-2 bg-white">
        <div className="min-w-0">
          <h3 className="font-serif text-[15px] font-semibold text-navy truncate">
            {game.name}
          </h3>
        </div>
        {count > 1 && (
          <span className="text-[11px] font-medium text-muted tabular-nums shrink-0">
            {activeSlide + 1}/{count}
          </span>
        )}
      </div>
    </article>
  );
}

function IndoorGamesBox({
  onOpenLightbox,
}: {
  onOpenLightbox: (src: string, caption: string) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = INDOOR_GAMES.length;
  const activeGame = INDOOR_GAMES[activeIndex];
  const photoCount = activeGame.images.length;

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      if (photoCount > 1 && photoIndex < photoCount - 1) {
        setPhotoIndex((prev) => prev + 1);
      } else {
        setPhotoIndex(0);
        setActiveIndex((prev) => (prev + 1) % count);
      }
    }, 3500);
    return () => window.clearInterval(id);
  }, [paused, count, photoCount, photoIndex]);

  const selectGame = (idx: number) => {
    setActiveIndex(idx);
    setPhotoIndex(0);
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="rounded-lg bg-white border border-sand border-t-2 border-t-gold overflow-hidden"
    >
      <div className="px-5 py-4 bg-cream border-b border-sand flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
            Indoor Sports Arena
          </p>
          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-navy leading-tight mt-0.5">
            Indoor Games
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {INDOOR_GAMES.map((game, idx) => (
            <button
              key={game.slug}
              type="button"
              onClick={() => selectGame(idx)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                idx === activeIndex
                  ? "bg-navy text-white border-navy"
                  : "bg-white text-ink border-sand hover:border-gold hover:text-navy"
              }`}
            >
              {game.name}
            </button>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {INDOOR_GAMES.map((game, idx) => {
            const gImages = game.images;
            const currentPhoto =
              idx === activeIndex && gImages.length > 0 ? photoIndex % gImages.length : 0;

            return (
              <div
                key={game.slug}
                className="w-full shrink-0 grid grid-cols-1 md:grid-cols-12 items-center bg-white"
              >
                <div className="md:col-span-5 lg:col-span-4 aspect-[16/10] md:aspect-[4/3] bg-cream border-b md:border-b-0 md:border-r border-sand overflow-hidden">
                  {gImages.length > 0 ? (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenLightbox(
                          gImages[currentPhoto],
                          `${game.name} — Photo ${currentPhoto + 1}`,
                        )
                      }
                      className="w-full h-full cursor-zoom-in"
                      aria-label={`View ${game.name} photo ${currentPhoto + 1}`}
                    >
                      <img
                        src={gImages[currentPhoto]}
                        alt={`${game.name} — Photo ${currentPhoto + 1}`}
                        className="w-full h-full object-contain"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center px-6 text-center bg-gradient-to-br from-cream to-white">
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-gold/40 bg-gold-pale text-xs font-bold text-gold tabular-nums mb-2.5">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <p className="font-serif text-lg font-semibold text-navy">
                        {game.name}
                      </p>
                      <p className="text-xs text-muted mt-1">Photos updating soon</p>
                    </div>
                  )}
                </div>

                <div className="md:col-span-7 lg:col-span-8 p-6 sm:p-8 flex flex-col justify-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold mb-1.5">
                    Indoor Game {String(idx + 1).padStart(2, "0")} of {String(count).padStart(2, "0")}
                  </p>
                  <h4 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                    {game.name}
                  </h4>
                  <p className="text-sm sm:text-base text-muted mt-2 max-w-xl leading-relaxed">
                    Supervised indoor {game.name.toLowerCase()} practice space focused on concentration, strategy, and healthy sportsmanship for students across classes.
                  </p>

                  {gImages.length > 1 && (
                    <div className="mt-4 flex items-center gap-0.5">
                      {gImages.map((_, pIdx) => (
                        <button
                          key={`${game.slug}-photo-${pIdx}`}
                          type="button"
                          onClick={() => setPhotoIndex(pIdx)}
                          className="p-2 flex items-center justify-center"
                          aria-label={`View ${game.name} photo ${pIdx + 1}`}
                        >
                          <span
                            className={`block w-2 h-2 rounded-full transition-opacity ${
                              pIdx === currentPhoto
                                ? "bg-gold opacity-100 scale-125"
                                : "bg-navy/40 opacity-60 hover:opacity-100"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => selectGame((activeIndex - 1 + count) % count)}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 border border-sand text-navy flex items-center justify-center hover:border-gold hover:text-gold transition-colors shadow-sm"
          aria-label="Previous indoor game"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => selectGame((activeIndex + 1) % count)}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 border border-sand text-navy flex items-center justify-center hover:border-gold hover:text-gold transition-colors shadow-sm"
          aria-label="Next indoor game"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function SportsGamesCatalog() {
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {OUTDOOR_SPORTS.map((game, idx) => (
          <SportGameCard
            key={game.slug}
            game={game}
            index={idx}
            onOpenLightbox={(src, caption) => setLightbox({ src, caption })}
          />
        ))}
      </div>

      <IndoorGamesBox onOpenLightbox={(src, caption) => setLightbox({ src, caption })} />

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
