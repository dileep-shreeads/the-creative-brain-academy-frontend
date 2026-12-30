import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ACADEMICS_CONTENT } from "@/data/site";

export const metadata: Metadata = {
  title: "Academic Programmes (Classes I–XII)",
  description:
    "Explore subjects and streams across Primary, Middle, Secondary (Maths & Science Standard/Advanced, Financial Literacy) & Senior Secondary wings at The Creative Brain Academy (CBSE).",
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
              className="card-lift rounded-lg bg-white border border-sand border-t-[3px] border-t-navy p-6 sm:p-8"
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
                      className="rounded-lg bg-cream border border-sand border-l-[3px] border-l-gold p-6"
                    >
                      <h3 className="font-serif text-lg font-semibold text-navy">
                        {stream.name}
                      </h3>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="rounded-lg bg-navy-deep text-white p-7 sm:p-8 flex items-center justify-center">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 rounded-md bg-gold text-white hover:bg-gold-dark px-7 py-3 text-sm font-semibold transition-colors"
            >
              <span>Enquire Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
