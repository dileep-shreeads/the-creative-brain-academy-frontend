import type { Metadata } from "next";
import { FacilityDetailView } from "@/components/FacilityDetailView";
import { SportsGamesCatalog } from "@/components/SportsGamesCatalog";
import { getFacilityBySlug } from "@/data/facilities";

const facility = getFacilityBySlug("sports")!;

export const metadata: Metadata = {
  title: facility.title,
  description: facility.tagline,
};

export default function SportsPage() {
  return (
    <>
      <FacilityDetailView facility={facility} />
      <section className="py-12 sm:py-16 bg-cream border-t border-sand">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold mb-2">
              Sports &amp; Games
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy tracking-tight">
              Multiple Outdoor &amp; Indoor Games Facilities
            </h2>
          </div>
          <SportsGamesCatalog />
        </div>
      </section>
    </>
  );
}
