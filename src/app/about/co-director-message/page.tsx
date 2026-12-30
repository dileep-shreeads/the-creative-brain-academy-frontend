import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SmartAvatar } from "@/components/SmartAvatar";
import { LEADERSHIP, SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "From the Core of Co-Director Sir — Mr. Abhidev Sharma",
  description:
    "Read the message from Mr. Abhidev Sharma, Co-Director of The Creative Brain Academy (CBSE), Rajsamand on holistic growth, values & CBSE Senior Secondary affiliation.",
};

export default function CoDirectorMessagePage() {
  const { name, role, label, image, fullMessage, closingLine } = LEADERSHIP.coDirector;

  return (
    <>
      <PageHero
        eyebrow="Leadership"
        title="From the Core of Co-Director Sir"
        description={`${name} (${role})`}
        breadcrumbs={[
          { label: "About Us", href: "/about" },
          { label: "From the Core of Co-Director Sir" },
        ]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-32">
              <div className="card-lift rounded-lg overflow-hidden bg-white border border-sand border-t-[3px] border-t-navy">
                <div className="w-full aspect-[4/5] bg-navy overflow-hidden">
                  <SmartAvatar
                    src={image || undefined}
                    name={name}
                    className="w-full h-full object-cover object-[68%_28%]"
                    fallbackClassName="w-full h-full text-6xl font-serif font-semibold"
                  />
                </div>
                <div className="p-5 bg-cream/60 border-t border-sand/80">
                  <h2 className="font-serif text-xl font-semibold text-navy">{name}</h2>
                  <p className="text-xs uppercase tracking-wider text-gold font-semibold mt-1">
                    {label}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              {fullMessage.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? "font-serif text-xl sm:text-2xl leading-relaxed text-navy bg-cream/70 border border-sand border-l-[3px] border-l-gold rounded-r-lg p-5 sm:p-6"
                      : "text-base sm:text-[17px] leading-relaxed text-ink"
                  }
                >
                  {paragraph}
                </p>
              ))}

              <p className="text-base sm:text-lg font-semibold text-navy pt-2">
                {closingLine}
              </p>

              <div className="pt-6 mt-4 border-t border-sand">
                <p className="font-serif text-xl font-semibold text-navy">
                  {name}
                </p>
                <p className="text-sm font-medium text-muted">
                  {role}, {SITE_INFO.name}
                </p>
                <p className="text-xs italic text-muted mt-0.5">
                  A Brand Of Quality Education.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
