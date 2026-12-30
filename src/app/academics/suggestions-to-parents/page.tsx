import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { ACADEMICS_CONTENT } from "@/data/site";

export const metadata: Metadata = {
  title: "Suggestions to Parents & Guardians",
  description:
    "Helpful guidance and key reminders for parents and guardians partnering with The Creative Brain Academy (CBSE), Rajsamand in their child's education.",
};

export default function SuggestionsToParentsPage() {
  const { title, suggestions, remember, closing, images } =
    ACADEMICS_CONTENT.suggestionsToParents;

  return (
    <>
      <PageHero
        eyebrow="Parent Partnership"
        title={title}
        description="Working together with families to nurture discipline, curiosity, and confidence in every child."
        breadcrumbs={[{ label: "Academic" }, { label: "Suggestions to Parents" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-lg bg-white border border-sand p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-navy pb-4 mb-5 border-b border-sand">
                Guidelines for Parents
              </h2>
              <ol className="space-y-3.5 list-decimal list-inside text-sm sm:text-base text-ink leading-relaxed marker:font-semibold marker:text-navy">
                {suggestions.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ol>
            </div>

            <div className="rounded-lg bg-cream border border-sand p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-navy pb-4 mb-5 border-b border-sand">
                Key Reminders
              </h2>
              <ol className="space-y-3.5 list-decimal list-inside text-sm sm:text-base text-ink leading-relaxed marker:font-semibold marker:text-gold">
                {remember.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ol>
            </div>
          </div>

          <div className="border-y border-sand py-6 text-center">
            <p className="font-serif text-lg sm:text-xl font-semibold text-navy tracking-wide">
              {closing}
            </p>
          </div>

          <PhotoGrid
            columns={2}
            images={images.map((src, i) => ({
              src,
              caption: `Parent-School Partnership ${i + 1}`,
            }))}
          />
        </div>
      </section>
    </>
  );
}
