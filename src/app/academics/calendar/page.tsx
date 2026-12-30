import type { Metadata } from "next";
import { Calendar, Eye } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PdfTrigger } from "@/components/PdfViewerProvider";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Academic Calendar 2025–26",
  description:
    "View the official annual Academic Calendar 2025–26 covering exam schedules, holidays & school events at The Creative Brain Academy (CBSE), Rajsamand.",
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
          <div className="card-lift rounded-lg bg-cream border border-sand border-t-[3px] border-t-navy p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <Calendar className="w-8 h-8 text-gold shrink-0 mt-1" />
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
                  Academic Calendar 2025–26
                </h2>
                <p className="text-sm text-muted mt-2 max-w-lg leading-relaxed">
                  View the official annual calendar covering examination schedules, holidays, and school events.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 shrink-0">
              <PdfTrigger
                title="Academic Calendar 2025–26"
                url={SITE_INFO.academicCalendarPdf}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-navy text-white px-6 py-2.5 text-sm font-semibold hover:bg-navy-soft transition-colors"
              >
                <Eye className="w-4 h-4" />
                <span>View PDF</span>
              </PdfTrigger>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
