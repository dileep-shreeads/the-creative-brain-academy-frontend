import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { EVENTS_AND_NEWS, SLIDER_NOTICES } from "@/data/liveContent";

export const metadata: Metadata = {
  title: "Events, News & Latest School Updates",
  description:
    "Stay updated with the latest announcements, celebrations, festival wishes, competitions & notices from The Creative Brain Academy (CBSE), Rajsamand.",
};

export default function EventsNewsPage() {
  return (
    <>
      <PageHero
        eyebrow="School Bulletin"
        title="Events and News"
        description="Latest announcements, festival wishes, academic achievements, board results, and campus highlights from The Creative Brain Academy."
        breadcrumbs={[{ label: "Events & News" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-7 h-[2px] bg-gold shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                Announcements
              </p>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy pb-4 mb-6 border-b border-sand">
              Latest Updates ({EVENTS_AND_NEWS.length})
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {EVENTS_AND_NEWS.map((item, idx) => (
                <article
                  key={idx}
                  className="card-lift rounded-lg bg-cream/70 border border-sand border-l-[3px] border-l-gold p-5 flex items-start gap-3.5"
                >
                  <span className="w-7 h-7 rounded-md bg-white border border-sand text-[11px] font-bold text-gold flex items-center justify-center tabular-nums shrink-0 mt-0.5">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm sm:text-[15px] text-ink leading-relaxed whitespace-pre-line">
                    {item}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-7 h-[2px] bg-gold shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                Posters &amp; Highlights
              </p>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-2">
              Notices &amp; Result Highlights ({SLIDER_NOTICES.length})
            </h2>
            <p className="text-sm text-muted mb-7">
              Click any poster to enlarge.
            </p>
            <PhotoGrid
              columns={3}
              aspectClass="aspect-square"
              imageFit="contain"
              images={SLIDER_NOTICES.map((s) => ({
                src: s.image,
                caption: s.title,
              }))}
            />
          </div>
        </div>
      </section>
    </>
  );
}
