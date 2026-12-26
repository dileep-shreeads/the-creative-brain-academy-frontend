"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, FileText, Calendar } from "lucide-react";
import { ACADEMICS_CONTENT, SITE_INFO } from "@/data/site";

export function AcademicsBand() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeCourse = ACADEMICS_CONTENT.courses[activeIdx];

  return (
    <section className="py-16 sm:py-24 bg-white border-t border-sand">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold mb-2">
              Academics
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy tracking-tight">
              Academic Wings &amp; Curriculum
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link
              href="/academics/courses"
              className="font-semibold text-navy underline underline-offset-4 decoration-sand hover:decoration-gold transition-colors"
            >
              All Courses
            </Link>
            <Link
              href="/academics/curriculum"
              className="font-semibold text-navy underline underline-offset-4 decoration-sand hover:decoration-gold transition-colors"
            >
              Curriculum
            </Link>
          </div>
        </div>

        {/* Clean Underline Tabs */}
        <div className="flex overflow-x-auto no-scrollbar border-b border-sand gap-6 sm:gap-8 mb-8">
          {ACADEMICS_CONTENT.courses.map((course, idx) => {
            const active = activeIdx === idx;
            return (
              <button
                key={course.level}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`pb-3.5 text-left shrink-0 border-b-2 transition-colors ${
                  active
                    ? "border-navy text-navy"
                    : "border-transparent text-muted hover:text-navy"
                }`}
              >
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-gold">
                  {course.label}
                </span>
                <span className="block font-serif text-lg sm:text-xl font-semibold mt-0.5">
                  {course.level}
                </span>
              </button>
            );
          })}
        </div>

        {/* Clean Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8 space-y-5">
            {activeCourse.subjects && (
              <p className="text-base sm:text-lg text-ink leading-relaxed">
                {activeCourse.subjects}
              </p>
            )}

            {activeCourse.tags && (
              <div className="flex flex-wrap gap-2 pt-1">
                {activeCourse.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 rounded-md bg-cream border border-sand/80 text-xs sm:text-sm font-medium text-navy"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {activeCourse.streams && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-1">
                {activeCourse.streams.map((stream) => (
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

          <aside className="lg:col-span-4 rounded-lg bg-cream border border-sand p-6 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">
              Official Downloads
            </h3>
            <a
              href={SITE_INFO.feeStructurePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-2.5 border-b border-sand text-sm font-medium text-navy hover:text-gold transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-gold shrink-0" />
                <span>Fee Structure PDF</span>
              </span>
              <ArrowRight className="w-4 h-4 text-muted" />
            </a>
            <a
              href={SITE_INFO.academicCalendarPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-2.5 border-b border-sand text-sm font-medium text-navy hover:text-gold transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-gold shrink-0" />
                <span>Academic Calendar 2025–26</span>
              </span>
              <ArrowRight className="w-4 h-4 text-muted" />
            </a>
            <Link
              href="/academics/suggestions-to-parents"
              className="flex items-center justify-between py-2.5 text-sm font-medium text-navy hover:text-gold transition-colors"
            >
              <span>Suggestions to Parents</span>
              <ArrowRight className="w-4 h-4 text-muted" />
            </Link>
            <Link
              href="/admissions"
              className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-navy text-white hover:bg-navy-soft px-5 py-2.5 text-sm font-semibold transition-colors mt-2"
            >
              <span>Apply for Admission</span>
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
