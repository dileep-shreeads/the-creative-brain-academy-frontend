import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { ABOUT_CONTENT } from "@/data/site";

export const metadata: Metadata = {
  title: "Our History & Educational Philosophy",
  description:
    "Discover the journey of The Creative Brain Academy (CBSE), Rajsamand since 2007 — innovation, academic excellence, sports & holistic education in Rajsamand district.",
};

export default function HistoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Since 2007"
        title="Our History & Philosophy"
        description={ABOUT_CONTENT.history.title}
        breadcrumbs={[{ label: "About Us", href: "/about" }, { label: "Our History" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 rounded-lg bg-navy-deep text-white p-8">
              <p className="font-serif text-5xl font-semibold text-gold-light leading-none">
                2007
              </p>
              <p className="text-xs uppercase tracking-[0.16em] text-white/70 font-semibold mt-3">
                Founded in Rajsamand
              </p>
              <p className="text-sm text-white/80 mt-4 leading-relaxed">
                Leading pathways of academic excellence and holistic development across Rajsamand and Nathdwara.
              </p>
            </div>
            <div className="lg:col-span-8 space-y-5">
              {ABOUT_CONTENT.history.paragraphs.map((p, idx) => (
                <p key={idx} className="text-base sm:text-[17px] leading-relaxed text-ink">
                  {p}
                </p>
              ))}
            </div>
          </div>

          <PhotoGrid
            columns={2}
            images={ABOUT_CONTENT.history.images.map((src, i) => ({
              src,
              caption: `CBA Heritage Gallery ${i + 1}`,
            }))}
          />
        </div>
      </section>
    </>
  );
}
