import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, FileCheck2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PdfTrigger } from "@/components/PdfViewerProvider";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Assessment & Examination Framework",
  description:
    "Learn about continuous concept-based assessment, periodic tests, practical evaluation & CBSE exam guidelines at The Creative Brain Academy, Rajsamand.",
};

const PILLARS = [
  {
    title: "Continuous & Concept-Based Assessment",
    body: "Students are evaluated regularly through classroom participation, interactive assignments, projects, and subject-specific activities to build lasting conceptual understanding rather than rote memorization.",
  },
  {
    title: "Periodic & Term Examinations",
    body: "Structured periodic tests and term-end examinations are scheduled in alignment with the annual Academic Calendar and CBSE guidelines for Classes I through XII.",
  },
  {
    title: "Practical & Co-Scholastic Evaluation",
    body: "Laboratory practicals, computer skills, communication, discipline, sports, and creative corner participation are assessed alongside written papers for holistic student growth.",
  },
  {
    title: "Parent Updates & Progress Review",
    body: "Date sheets, syllabus, assignments, and academic progress updates are shared transparently through PTMs and the My Academic Partner (MAP) smart school portal.",
  },
];

export default function AssessmentExaminationPage() {
  return (
    <>
      <PageHero
        eyebrow="Academic"
        title="Assessment & Examination"
        description="A transparent, process-driven evaluation framework designed to support consistent progress and board readiness."
        breadcrumbs={[
          { label: "Academic" },
          { label: "Assessment & Examination" },
        ]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl border-l-2 border-gold pl-5">
            <p className="font-serif text-xl sm:text-2xl leading-relaxed text-navy">
              At The Creative Brain Academy, assessment emphasizes the learning process and steady growth — helping every student build confidence for academic milestones and board examinations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PILLARS.map((item) => (
              <div
                key={item.title}
                className="card-lift rounded-lg bg-cream border border-sand border-t-[3px] border-t-navy p-6 sm:p-8"
              >
                <span className="w-10 h-10 rounded-md bg-white border border-sand text-gold flex items-center justify-center mb-4">
                  <FileCheck2 className="w-5 h-5" />
                </span>
                <h2 className="font-serif text-xl font-semibold text-navy mb-2">
                  {item.title}
                </h2>
                <p className="text-sm sm:text-base text-ink/85 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-lg bg-white border border-sand p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-start gap-3.5">
              <Calendar className="w-5 h-5 text-gold shrink-0 mt-1" />
              <div>
                <h3 className="font-serif text-xl font-semibold text-navy">
                  Academic Calendar &amp; Board Results
                </h3>
                <p className="text-sm text-muted mt-1">
                  View the annual session calendar or review 10th &amp; 12th Board results.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <PdfTrigger
                title="Academic Calendar"
                url={SITE_INFO.academicCalendarPdf}
                className="inline-flex items-center gap-1.5 rounded-md border border-sand bg-cream hover:border-navy text-navy px-4 py-2.5 text-sm font-medium transition-colors"
              >
                <span>Calendar PDF</span>
              </PdfTrigger>
              <Link
                href="/results"
                className="inline-flex items-center gap-1.5 rounded-md bg-navy text-white hover:bg-navy-soft px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                <span>View Results</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
