import type { Metadata } from "next";
import { Calendar, Download } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "School Calendar",
};

export default function SchoolCalendarPage() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="School Calendar"
        description="Access the official Academic Calendar for The Creative Brain Academy."
        breadcrumbs={[{ label: "Academic" }, { label: "School Calendar" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg bg-cream border border-sand p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <Calendar className="w-8 h-8 text-gold shrink-0 mt-1" />
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                  Academic Calendar 2025–26
                </h2>
                <p className="text-sm text-muted mt-2 max-w-lg leading-relaxed">
                  View or download the official annual calendar covering examination schedules, holidays, and school events.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 shrink-0">
              <a
                href={SITE_INFO.academicCalendarPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-navy text-white px-6 py-2.5 text-sm font-semibold hover:bg-navy-soft transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>
              <a
                href={SITE_INFO.feeStructurePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md border border-sand bg-white text-navy px-6 py-2.5 text-sm font-medium hover:border-navy/40 transition-colors"
              >
                View Fee Structure
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
