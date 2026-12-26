"use client";

import { useState, useMemo } from "react";
import { Search, Expand } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Lightbox } from "@/components/Lightbox";
import { PHOTO_ALBUMS } from "@/data/media";

export default function PhotoGalleryPage() {
  const [query, setQuery] = useState("");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PHOTO_ALBUMS;
    return PHOTO_ALBUMS.filter((a) => a.title.toLowerCase().includes(q));
  }, [query]);

  const lightboxImages = useMemo(
    () => filtered.map((a) => ({ src: a.cover, caption: a.title })),
    [filtered]
  );

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Photo Gallery"
        description={`Browse all ${PHOTO_ALBUMS.length} official event, celebration, tour, sports, and campus infrastructure albums.`}
        breadcrumbs={[{ label: "Gallery" }, { label: "Photo Gallery" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-sand">
            <p className="text-sm text-muted">
              Showing <span className="font-semibold text-navy">{filtered.length}</span> of{" "}
              {PHOTO_ALBUMS.length} photo albums
            </p>
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search albums (Sports, Annual, Navratri)..."
                aria-label="Search photo albums"
                className="w-full rounded-md border border-sand bg-white pl-9 pr-4 py-2 text-sm focus:border-navy transition-colors"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-lg bg-cream border border-sand p-12 text-center text-muted">
              No albums match &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((album, idx) => (
                <button
                  key={album.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group rounded-lg overflow-hidden bg-white border border-sand hover:border-navy/40 transition-colors flex flex-col text-left"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
                    <img
                      src={album.cover}
                      alt={album.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-md bg-white/95 text-navy flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className="px-4 py-3 border-t border-sand/70 w-full flex items-center justify-between gap-2">
                    <h2 className="font-serif text-base font-semibold text-navy truncate">
                      {album.title}
                    </h2>
                    <span className="text-xs font-medium text-muted shrink-0">View</span>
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
      </section>
    </>
  );
}
