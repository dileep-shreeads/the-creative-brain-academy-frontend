import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PhotoGrid } from "@/components/PhotoGrid";
import { RESULTS } from "@/data/results";

export const metadata: Metadata = {
  title: "Academic Results (10th, 12th & Olympiad)",
  description:
    "View verified Class 10th Board, Class 12th Board, and SOF Olympiad results of The Creative Brain Academy (CBSE), Rajsamand.",
};

const OLYMPIAD_RESULTS = [
  {
    src: "/images/gallery/52707617_-19_07-56-16-564.webp",
    caption: "SOF NSO Olympiad — 99 Gold Medal Winners",
  },
];

export default function AcademicResultsPage() {
  const results10th = RESULTS.filter((r) => r.classLevel === "10th");
  const results12th = RESULTS.filter((r) => r.classLevel === "12th");

  return (
    <>
      <PageHero
        eyebrow="Academic"
        title="Academic Results"
        description="Explore 10th Board, 12th Board, and Olympiad results of The Creative Brain Academy."
        breadcrumbs={[
          { label: "Academic" },
          { label: "Academic Results" },
        ]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-14">
          {/* 10th Board Results */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-3 border-b border-sand">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                10th Board Results
              </h2>
              <Link
                href="/results"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold transition-colors"
              >
                <span>All results</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <PhotoGrid
              columns={3}
              aspectClass="aspect-square"
              imageFit="contain"
              images={results10th.map((r) => ({
                src: r.image,
                caption: `10th Board · ${r.year} — ${r.title}`,
              }))}
            />
          </div>

          {/* 12th Board Results */}
          <div className="space-y-6">
            <div className="pb-3 border-b border-sand">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                12th Board Results
              </h2>
            </div>
            <PhotoGrid
              columns={3}
              aspectClass="aspect-square"
              imageFit="contain"
              images={results12th.map((r) => ({
                src: r.image,
                caption: `12th Board · ${r.year} — ${r.title}`,
              }))}
            />
          </div>

          {/* Olympiad Results */}
          <div className="space-y-6">
            <div className="pb-3 border-b border-sand">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                Olympiad Results
              </h2>
            </div>
            <PhotoGrid
              columns={3}
              aspectClass="aspect-square"
              imageFit="contain"
              images={OLYMPIAD_RESULTS}
            />
          </div>
        </div>
      </section>
    </>
  );
}
