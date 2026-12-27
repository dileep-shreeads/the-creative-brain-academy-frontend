import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { RESULTS } from "@/data/results";

export const metadata: Metadata = {
  title: "Academic Achievements",
};

const HIGHLIGHTS = [
  { value: "54 / 112", label: "Students scored 90% and above (Rajsamand record highlight)" },
  { value: "98.50%", label: "District Topper highlight — Bhavya Kabra" },
  { value: "7 CAs", label: "Chartered Accountants & 50+ CA Foundation selections" },
  { value: "61+", label: "Featured alumni across IITs, AIIMS, IIMs, SRCC & NLU" },
];

export default function AcademicAchievementsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academic"
        title="Academic Achievements"
        description="Celebrating consistent board results, Olympiad honors, competitive exam selections, and alumni milestones at The Creative Brain Academy."
        breadcrumbs={[
          { label: "Academic" },
          { label: "Academic Achievements" },
        ]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-sand rounded-lg bg-cream divide-y sm:divide-y-0 sm:divide-x divide-sand">
            {HIGHLIGHTS.map((item) => (
              <div key={item.value} className="p-6">
                <p className="font-serif text-3xl font-semibold text-navy">{item.value}</p>
                <p className="text-sm text-muted mt-2 leading-relaxed">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-3 border-b border-sand">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                Board Result Highlights
              </h2>
              <Link
                href="/results"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold transition-colors"
              >
                <span>View all results</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <PhotoGrid
              columns={3}
              aspectClass="aspect-square"
              imageFit="contain"
              images={RESULTS.slice(0, 6).map((r) => ({
                src: r.image,
                caption: `${r.classLevel} Board · ${r.year} — ${r.title}`,
              }))}
            />
          </div>

          <div className="rounded-lg bg-cream border border-sand p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-navy">
                Explore Our Alumni Network
              </h3>
              <p className="text-sm text-muted mt-1">
                See where CBA graduates are studying and leading across India and abroad.
              </p>
            </div>
            <Link
              href="/about/alumni"
              className="inline-flex items-center gap-2 rounded-md bg-navy text-white hover:bg-navy-soft px-6 py-2.5 text-sm font-semibold transition-colors shrink-0"
            >
              <span>View Alumni</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
