"use client";

import Link from "next/link";
import { Play, ArrowRight, PictureInPicture2, ExternalLink } from "lucide-react";
import { PHOTO_ALBUMS, VIDEOS } from "@/data/media";
import { SITE_INFO } from "@/data/site";
import { useVideoPip } from "@/components/VideoPipProvider";

export function MediaShowcase() {
  const { openVideo } = useVideoPip();
  const featuredVideo = VIDEOS[0];
  const secondaryVideos = VIDEOS.slice(1);
  const marqueeAlbums = PHOTO_ALBUMS.slice(0, 10);

  return (
    <section
      id="campus-film"
      className="py-16 sm:py-24 bg-cream border-t border-sand overflow-hidden"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="w-7 h-[2px] bg-gold shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                Campus Films
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy tracking-tight">
              Life at CBA
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={SITE_INFO.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold transition-colors"
            >
              <span>YouTube Channel</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <Link
              href="/gallery/videos"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold transition-colors"
            >
              <span>Open video gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Videos — Open in Picture-in-Picture Popup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-16">
          <div className="lg:col-span-8 rounded-lg overflow-hidden bg-navy-deep border border-sand">
            <div className="relative aspect-video w-full">
              <button
                type="button"
                onClick={() => openVideo(featuredVideo, false)}
                className="w-full h-full relative group text-left"
              >
                <img
                  src={featuredVideo.thumbnail}
                  alt={featuredVideo.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-navy-deep/45 group-hover:bg-navy-deep/35 transition-colors flex flex-col items-center justify-center p-6">
                  <span className="w-16 h-16 rounded-full bg-white text-navy flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </span>
                  <p className="mt-4 text-white font-serif text-xl sm:text-2xl font-semibold text-center">
                    {featuredVideo.title}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-gold-light">
                    <PictureInPicture2 className="w-3.5 h-3.5" />
                    <span>Plays in Picture-in-Picture</span>
                  </span>
                </div>
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {secondaryVideos.map((vid) => (
              <div
                key={vid.id}
                className="flex-1 rounded-lg overflow-hidden bg-navy-deep border border-sand relative min-h-[180px]"
              >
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
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/30 to-transparent p-4 flex flex-col justify-between items-start text-left">
                    <span className="w-11 h-11 rounded-full bg-white text-navy flex items-center justify-center shadow-md self-center my-auto">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-gold-light font-semibold">
                        {vid.subtitle}
                      </p>
                      <p className="font-serif text-base font-semibold text-white">
                        {vid.title}
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Photo Gallery Strip */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold mb-1.5">
              Gallery
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
              Photo Albums ({PHOTO_ALBUMS.length})
            </h3>
          </div>
          <Link
            href="/gallery/photos"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold transition-colors"
          >
            <span>Browse all albums</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-cream to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-cream to-transparent z-10" />
        <div className="animate-marquee gap-4 px-2 py-2">
          {[...marqueeAlbums, ...marqueeAlbums].map((album, idx) => (
            <Link
              key={`${album.id}-${idx}`}
              href="/gallery/photos"
              className="group card-lift w-64 shrink-0 rounded-lg overflow-hidden bg-white border border-sand hover:border-gold/50"
            >
              <div className="aspect-[4/3] overflow-hidden bg-cream">
                <img
                  src={album.cover}
                  alt={`Photo album: ${album.title}`}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="px-3.5 py-2.5">
                <p className="text-xs sm:text-sm font-medium text-navy truncate">
                  {album.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
