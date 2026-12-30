import Link from "next/link";
import { Check, ArrowLeft, ArrowRight, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { EnquireDropdownButton } from "@/components/EnquireDropdownButton";
import { FACILITIES, type FacilityItem } from "@/data/facilities";
import { SITE_INFO } from "@/data/site";

export function FacilityDetailView({ facility }: { facility: FacilityItem }) {
  const others = FACILITIES.filter((f) => f.slug !== facility.slug).slice(0, 6);

  return (
    <>
      <PageHero
        eyebrow={facility.category}
        title={facility.title}
        description={facility.tagline}
        breadcrumbs={[
          { label: "Facilities", href: "/facilities" },
          { label: facility.shortTitle },
        ]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-8 space-y-7">
              {facility.heroImage && (
                <div className="rounded-lg overflow-hidden bg-cream border border-sand">
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <img
                      src={facility.heroImage}
                      alt={facility.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              )}

              {facility.paragraphs.length > 0 && (
                <div className="space-y-4">
                  {facility.paragraphs.map((p, i) => (
                    <p
                      key={i}
                      className={
                        i === 0
                          ? "font-serif text-xl sm:text-2xl leading-relaxed text-navy border-l-2 border-gold pl-5"
                          : "text-sm sm:text-base lg:text-[17px] leading-relaxed text-ink"
                      }
                    >
                      {p}
                    </p>
                  ))}
                </div>
              )}

              {facility.sections && facility.sections.length > 0 && (
                <div className="space-y-5">
                  {facility.sections.map((sec) => (
                    <div
                      key={sec.heading}
                      className="card-lift rounded-lg bg-white border border-sand border-t-[3px] border-t-navy p-6 sm:p-8"
                    >
                      <h2 className="font-serif text-2xl font-semibold text-navy mb-2.5">
                        {sec.heading}
                      </h2>
                      <p className="text-sm sm:text-base leading-relaxed text-ink">
                        {sec.body}
                      </p>
                      {sec.bullets && (
                        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {sec.bullets.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2 text-sm text-navy"
                            >
                              <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-32">
              {facility.highlights && facility.highlights.length > 0 && (
                <div className="rounded-lg bg-cream border border-sand border-t-[3px] border-t-navy p-6 shadow-[0_2px_12px_rgba(0,17,110,0.04)]">
                  <h2 className="font-serif text-lg font-semibold text-navy pb-3 mb-4 border-b border-sand">
                    Key Highlights
                  </h2>
                  <ul className="space-y-2.5">
                    {facility.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-ink leading-relaxed">
                        <Check className="w-4 h-4 text-gold shrink-0 mt-1" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-lg bg-navy-deep text-white p-6 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                  Admissions &amp; Visits
                </p>
                <p className="font-serif text-lg font-semibold">
                  Schedule a Campus Visit
                </p>
                <EnquireDropdownButton />
                <a
                  href={`tel:+91${SITE_INFO.primaryPhone}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-md border border-white/25 hover:bg-white/10 px-4 py-2.5 text-sm font-medium transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>+91 {SITE_INFO.primaryPhone}</span>
                </a>
              </div>

              <div className="rounded-lg bg-white border border-sand p-6">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">
                  Other Facilities
                </h3>
                <ul className="divide-y divide-sand/70">
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link
                        href={`/facilities/${o.slug}`}
                        className="flex items-center justify-between py-2.5 text-sm font-medium text-navy hover:text-gold transition-colors"
                      >
                        <span>{o.shortTitle}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-muted shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/facilities"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-gold transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>All facilities</span>
                </Link>
              </div>
            </aside>
          </div>

          {facility.images.length > 0 ? (
            <div className="pt-10 border-t border-sand">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-6">
                {facility.shortTitle} Photos
              </h2>
              <PhotoGrid
                columns={facility.images.length <= 2 ? 2 : 3}
                aspectClass="aspect-[4/3]"
                images={facility.images.map((src, i) => ({
                  src,
                  caption: `${facility.title} — Photo ${i + 1}`,
                }))}
              />
            </div>
          ) : (
            <div className="pt-10 border-t border-sand">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-4">
                {facility.shortTitle} Photos
              </h2>
              <div className="rounded-lg bg-cream border border-sand p-8 text-center">
                <p className="font-serif text-lg font-semibold text-navy">
                  Actual {facility.shortTitle.toLowerCase()} photos updating soon
                </p>
                <p className="text-sm text-muted mt-1">
                  Fresh photos of {facility.title} will be added here shortly.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
