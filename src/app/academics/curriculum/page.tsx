import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { ACADEMICS_CONTENT } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Curriculum",
};

export default function CurriculumPage() {
  const { title, paragraphs, images } = ACADEMICS_CONTENT.curriculum;

  return (
    <>
      <PageHero
        eyebrow="Academics"
        title={title}
        description="A balanced curriculum delivered through concepts, practical learning, and individual mentoring."
        breadcrumbs={[{ label: "Academic" }, { label: "Our Curriculum" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-4xl space-y-5">
            {paragraphs.map((p, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? "font-serif text-xl sm:text-2xl leading-relaxed text-navy border-l-2 border-gold pl-5"
                    : "text-base sm:text-[17px] leading-relaxed text-ink"
                }
              >
                {p}
              </p>
            ))}

            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 rounded-md bg-navy text-white px-6 py-2.5 text-sm font-semibold hover:bg-navy-soft transition-colors"
              >
                <span>Admissions Open</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-sand bg-cream text-navy px-6 py-2.5 text-sm font-medium hover:border-navy/40 transition-colors"
              >
                <span>Enquire Now</span>
              </Link>
            </div>
          </div>

          <PhotoGrid
            columns={3}
            images={images.map((src, i) => ({
              src,
              caption: `Curriculum & Learning ${i + 1}`,
            }))}
          />
        </div>
      </section>
    </>
  );
}
