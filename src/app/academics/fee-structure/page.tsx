import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Eye, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PdfTrigger } from "@/components/PdfViewerProvider";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Fee Structure — CBSE Disclosure Documents",
  description:
    "View the official updated Fee Structure documents published under CBSE Mandatory Public Disclosure by The Creative Brain Academy, Rajsamand.",
};

export default function FeeStructurePage() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="Fee Structure"
        description="View the official fee structure PDF documents for The Creative Brain Academy."
        breadcrumbs={[{ label: "Academic" }, { label: "Fee Structure" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="card-lift rounded-lg bg-white border border-sand border-t-[3px] border-t-navy p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <FileText className="w-6 h-6 text-gold shrink-0 mt-1" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                  Latest Disclosure Document
                </p>
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-navy mt-0.5">
                  Updated Fee Structure PDF
                </h2>
                <p className="text-sm text-muted mt-1">
                  Published under CBSE Mandatory Public Disclosure.
                </p>
              </div>
            </div>
            <PdfTrigger
              title="Updated Fee Structure PDF"
              url={SITE_INFO.feeStructurePdf}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-navy text-white hover:bg-navy-soft px-5 py-2.5 text-sm font-semibold transition-colors shrink-0"
            >
              <Eye className="w-4 h-4" />
              <span>View PDF</span>
            </PdfTrigger>
          </div>

          <div className="card-lift rounded-lg bg-white border border-sand border-t-[3px] border-t-navy p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <FileText className="w-6 h-6 text-muted shrink-0 mt-1" />
              <div>
                <h2 className="font-serif text-xl font-semibold text-navy">
                  Website Reference Fee Structure
                </h2>
                <p className="text-sm text-muted mt-1">
                  Direct link to the school&apos;s fees_structure.pdf document.
                </p>
              </div>
            </div>
            <PdfTrigger
              title="Website Reference Fee Structure"
              url={SITE_INFO.legacyFeeStructurePdf}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-sand bg-cream hover:border-navy text-navy px-5 py-2.5 text-sm font-medium transition-colors shrink-0"
            >
              <Eye className="w-4 h-4" />
              <span>View PDF</span>
            </PdfTrigger>
          </div>

          <div className="rounded-lg bg-cream border border-sand p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-ink">
              For admission queries or fee assistance, please contact the school office or apply online.
            </p>
            <Link
              href="/admissions"
              className="inline-flex items-center gap-1.5 rounded-md bg-navy text-white hover:bg-navy-soft px-5 py-2.5 text-sm font-semibold transition-colors shrink-0"
            >
              <span>Online Admission</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
