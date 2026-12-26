import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { EVENTS_AND_NEWS, SLIDER_NOTICES } from "@/data/liveContent";

export const metadata: Metadata = {
  title: "Events and News",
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
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy pb-4 mb-6 border-b border-sand">
              Latest Updates ({EVENTS_AND_NEWS.length})
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 divide-y divide-sand border-b border-sand">
              {EVENTS_AND_NEWS.map((item, idx) => (
                <article key={idx} className="py-5">
                  <p className="text-sm sm:text-[15px] text-ink leading-relaxed whitespace-pre-line">
                    {item}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div>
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
