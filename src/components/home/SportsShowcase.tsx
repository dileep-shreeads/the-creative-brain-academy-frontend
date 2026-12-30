import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SportsGamesCatalog } from "@/components/SportsGamesCatalog";

export function SportsShowcase() {
  return (
    <section className="py-14 sm:py-20 bg-white border-b border-sand">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="w-7 h-[2px] bg-gold shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                Sports &amp; Games
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy tracking-tight">
              Sports Facilities
            </h2>
            <p className="text-sm sm:text-base text-muted mt-2">
              Multiple Outdoor &amp; Indoor Games Facilities with trained coaches.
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

        <SportsGamesCatalog />
      </div>
    </section>
  );
}
