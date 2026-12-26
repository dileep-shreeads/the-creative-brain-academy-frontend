"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { VIDEOS } from "@/data/media";

export default function VideoGalleryPage() {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Video Gallery"
        description="Watch official campus tours, sports celebrations, and cultural programs from The Creative Brain Academy."
        breadcrumbs={[{ label: "Gallery" }, { label: "Video Gallery" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {VIDEOS.map((vid) => (
            <div
              key={vid.id}
              className="rounded-lg overflow-hidden bg-white border border-sand flex flex-col"
            >
              <div className="relative aspect-video bg-navy-deep">
                {playing === vid.id ? (
                  <iframe
                    src={`${vid.embedUrl}?autoplay=1&rel=0`}
                    title={vid.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlaying(vid.id)}
                    className="w-full h-full relative group"
                  >
                    <img
                      src={vid.thumbnail}
                      alt={vid.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-navy-deep/40 group-hover:bg-navy-deep/30 transition-colors flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-white text-navy flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </div>
                  </button>
                )}
              </div>
              <div className="p-4 border-t border-sand/70">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                  {vid.subtitle}
                </p>
                <h2 className="font-serif text-lg font-semibold text-navy mt-0.5">
                  {vid.title}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
