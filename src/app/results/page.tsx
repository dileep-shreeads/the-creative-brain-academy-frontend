import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ResultsClient } from "@/components/ResultsClient";

export const metadata: Metadata = {
  title: "10th & 12th Board Results",
  description:
    "Browse verified Class 10th Board and Class 12th Board examination result sheets and toppers of The Creative Brain Academy (CBSE), Rajsamand.",
};

export default function ResultsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academic Track Record"
        title="Our Remarkable Results"
        description="Explore verified board result sheets and analysis for Classes 10th and 12th."
        breadcrumbs={[{ label: "Result" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="rounded-lg bg-cream border border-sand p-12 text-center text-muted">
                Loading board results...
              </div>
            }
          >
            <ResultsClient />
          </Suspense>
        </div>
      </section>
    </>
  );
}
