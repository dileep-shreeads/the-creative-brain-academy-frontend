import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SmartAvatar } from "@/components/SmartAvatar";
import { LEADERSHIP } from "@/data/site";

export const metadata: Metadata = {
  title: "From the Pen of Principal Ma'am — Mrs. Sheetal Gurjar",
  description:
    "Read the message from Mrs. Sheetal Gurjar, Principal of The Creative Brain Academy (CBSE), Rajsamand on stress-free learning, discipline, creativity & student care.",
};

export default function PrincipalMessagePage() {
  const { name, role, image, fullMessage } = LEADERSHIP.principal;

  return (
    <>
      <PageHero
        eyebrow="Leadership"
        title="From the Pen of Principal Ma'am"
        description={`${name} (${role})`}
        breadcrumbs={[{ label: "About Us", href: "/about" }, { label: "From the Pen of Principal Ma'am" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-32">
              <div className="card-lift rounded-lg overflow-hidden bg-white border border-sand border-t-[3px] border-t-navy">
                <div className="w-full aspect-[4/5] bg-navy overflow-hidden">
                  <SmartAvatar
                    src={image}
                    name={name}
                    fallbackClassName="w-full h-full text-6xl font-serif font-semibold"
                  />
                </div>
                <div className="p-5 bg-cream/60 border-t border-sand/80">
                  <h2 className="font-serif text-xl font-semibold text-navy">{name}</h2>
                  <p className="text-xs uppercase tracking-wider text-gold font-semibold mt-1">
                    {role}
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
              <div className="pt-6 mt-4 border-t border-sand">
                <p className="font-serif text-xl font-semibold text-navy">{name}</p>
                <p className="text-sm text-muted">Principal, The Creative Brain Academy</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
