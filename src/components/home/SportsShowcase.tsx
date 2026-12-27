import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PhotoGrid } from "@/components/PhotoGrid";
import { getFacilityBySlug } from "@/data/facilities";

export function SportsShowcase() {
  const sports = getFacilityBySlug("sports");
  const photos = (sports?.images || []).map((src, idx) => ({
    src,
    caption: `Sports & Games Facilities — Photo ${idx + 1}`,
  }));

  if (photos.length === 0) return null;

  return (
    <section className="py-14 sm:py-20 bg-white border-b border-sand">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold mb-2">
              Sports &amp; Games
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy tracking-tight">
              Sports Facilities
            </h2>
            <p className="text-sm sm:text-base text-muted mt-2">
              7 acres of dedicated playgrounds with trained coaches and Sports Gurukul, Mumbai tie-up.
            </p>
          </div>
          <Link
            href="/facilities/sports"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold transition-colors shrink-0"
          >
            <span>Explore sports facilities</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <PhotoGrid
          columns={3}
          aspectClass="aspect-square"
          imageFit="contain"
          images={photos}
        />
      </div>
    </section>
  );
}
