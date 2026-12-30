import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { ACADEMICS_CONTENT } from "@/data/site";

export const metadata: Metadata = {
  title: "Our CBSE Curriculum & Learning Philosophy",
  description:
    "Discover the CBSE-aligned, concept-based, experiential & digital curriculum at The Creative Brain Academy Senior Secondary School, Rajsamand.",
};

export default function CurriculumPage() {
  const { title, paragraphs, highlights, philosophyQuote, philosophyText, images } =
    ACADEMICS_CONTENT.curriculum;

  return (
    <>
      <PageHero
        eyebrow="Academic"
        title={title}
        description="CBSE curriculum designed for academic excellence, conceptual understanding, and holistic development."
        breadcrumbs={[{ label: "Academic" }, { label: "Our Curriculum" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Overview */}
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
          </div>

          {/* Key Highlights of Our Curriculum */}
          <div className="space-y-6">
            <div className="pb-3 border-b border-sand">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold mb-1">
                Framework
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                Key Highlights of Our Curriculum
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="card-lift rounded-lg bg-cream border border-sand border-t-[3px] border-t-navy p-6"
                >
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-gold shrink-0 mt-1" />
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-navy">
                        {item.title}
                      </h3>
                      <p className="text-sm text-ink/85 leading-relaxed mt-1.5">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Our Educational Philosophy */}
          <div className="rounded-lg bg-navy-deep text-white p-8 sm:p-10 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-light">
              Our Educational Philosophy
            </p>
            <blockquote className="font-serif text-2xl sm:text-3xl font-semibold leading-snug text-white max-w-4xl">
              &ldquo;{philosophyQuote}&rdquo;
            </blockquote>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-3xl">
              {philosophyText}
            </p>
            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 rounded-md bg-gold text-white px-6 py-2.5 text-sm font-semibold hover:bg-gold-dark transition-colors"
              >
                <span>Admissions Open</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 text-white px-6 py-2.5 text-sm font-medium hover:bg-white/10 transition-colors"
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
