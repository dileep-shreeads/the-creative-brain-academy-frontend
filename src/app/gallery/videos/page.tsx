"use client";

import { Play, PictureInPicture2, ExternalLink } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { VIDEOS } from "@/data/media";
import { SITE_INFO } from "@/data/site";
import { useVideoPip } from "@/components/VideoPipProvider";

export default function VideoGalleryPage() {
  const { openVideo } = useVideoPip();

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Video Gallery"
        description="Watch official campus tours, sports celebrations, and cultural programs in Picture-in-Picture mode while exploring the site."
        breadcrumbs={[{ label: "Gallery" }, { label: "Video Gallery" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-sand">
            <p className="text-sm text-muted">
              Click any video to watch in Picture-in-Picture mode, or explore all videos on our official YouTube channel.
            </p>
            <a
              href={SITE_INFO.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-navy text-white hover:bg-navy-soft px-5 py-2.5 text-sm font-semibold transition-colors shrink-0"
            >
              <span>Visit YouTube Channel</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {VIDEOS.map((vid) => (
            <div
              key={vid.id}
              className="card-lift rounded-lg overflow-hidden bg-white border border-sand hover:border-gold/50 flex flex-col"
            >
              <div className="relative aspect-video bg-navy-deep">
                <button
                  type="button"
                  onClick={() => openVideo(vid, false)}
                  className="w-full h-full relative group"
                >
                  <img
                    src={vid.thumbnail}
                    alt={vid.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-navy-deep/40 group-hover:bg-navy-deep/30 transition-colors flex flex-col items-center justify-center gap-2">
                    <span className="w-14 h-14 rounded-full bg-white text-navy flex items-center justify-center shadow-lg">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-gold-light">
                      <PictureInPicture2 className="w-3 h-3" />
                      <span>Play in PiP</span>
                    </span>
                  </div>
                </button>
              </div>
              <div className="p-4 border-t border-sand/70 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                    {vid.subtitle}
                  </p>
                  <h2 className="font-serif text-lg font-semibold text-navy mt-0.5">
                    {vid.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => openVideo(vid, true)}
                  className="text-xs font-semibold text-navy hover:text-gold transition-colors shrink-0 mt-1"
                >
                  Expand
                </button>
              </div>
            </div>
          ))}
          </div>
        </div>
      </section>
    </>
  );
}
