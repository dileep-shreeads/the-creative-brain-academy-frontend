import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ACADEMICS_CONTENT, SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Academic Courses",
};

export default function AcademicCoursesPage() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="Academic Courses"
        description="Subjects offered across Primary, Middle, Secondary, and Senior Secondary wings at The Creative Brain Academy."
        breadcrumbs={[{ label: "Academic" }, { label: "Academic Courses" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
          {ACADEMICS_CONTENT.courses.map((course) => (
            <div
              key={course.level}
              className="rounded-lg bg-white border border-sand p-6 sm:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                {course.label}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mt-1 mb-4">
                {course.level}
              </h2>

              {course.subjects && (
                <p className="text-base text-ink leading-relaxed mb-4">
                  {course.subjects}
                </p>
              )}

              {course.tags && (
                <div className="flex flex-wrap gap-2">
                  {course.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-md bg-cream border border-sand/80 text-xs sm:text-sm font-medium text-navy"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {course.streams && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-3">
                  {course.streams.map((stream) => (
                    <div
                      key={stream.name}
                      className="rounded-lg bg-cream border border-sand p-5"
                    >
                      <h3 className="font-serif text-lg font-semibold text-navy mb-2">
                        {stream.name}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {stream.subjects}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="rounded-lg bg-navy-deep text-white p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl font-semibold">
                Fee Structure &amp; Admissions
              </h3>
              <p className="text-sm text-white/75 mt-1">
                Download the latest fee structure PDF or submit an online admission enquiry.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={SITE_INFO.feeStructurePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-white/25 hover:bg-white/10 px-5 py-2.5 text-sm font-medium transition-colors"
              >
                <span>Fee Structure PDF</span>
              </a>
              <Link
                href="/admissions"
                className="inline-flex items-center gap-1.5 rounded-md bg-gold text-navy-deep hover:bg-gold-light px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
