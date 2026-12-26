"use client";

import { useState, useMemo } from "react";
import { FileText, Download, Search } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { DISCLOSURE_DOCUMENTS } from "@/data/media";

export default function MandatoryDisclosurePage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DISCLOSURE_DOCUMENTS;
    return DISCLOSURE_DOCUMENTS.filter(
      (doc) =>
        doc.title.toLowerCase().includes(q) ||
        doc.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <PageHero
        eyebrow="CBSE Compliance"
        title="Mandatory Disclosure"
        description="Official certificates, annual reports, fee structure, academic calendar, SMC, PTA, and statutory compliance documents."
        breadcrumbs={[{ label: "Mandatory Disclosure" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-sand">
            <p className="text-sm text-muted">
              Showing <span className="font-semibold text-navy">{filtered.length}</span> of{" "}
              {DISCLOSURE_DOCUMENTS.length} official documents
            </p>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search document..."
                aria-label="Search disclosure documents"
                className="w-full rounded-md border border-sand bg-white pl-9 pr-4 py-2 text-sm focus:border-navy transition-colors"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-lg bg-cream border border-sand p-12 text-center text-muted">
              No compliance documents match &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <div className="rounded-lg bg-white border border-sand overflow-hidden">
              <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3.5 bg-cream border-b border-sand text-xs font-semibold uppercase tracking-wider text-navy">
                <div className="col-span-1">#</div>
                <div className="col-span-4">Document</div>
                <div className="col-span-5">Description</div>
                <div className="col-span-2 text-right">File</div>
              </div>

              <div className="divide-y divide-sand/80">
                {filtered.map((doc, idx) => (
                  <div
                    key={`${doc.title}-${idx}`}
                    className="grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-4 px-5 py-4 items-center hover:bg-cream/40 transition-colors"
                  >
                    <div className="hidden md:block col-span-1 text-sm text-muted">
                      {idx + 1}
                    </div>
                    <div className="md:col-span-4 flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-gold shrink-0" />
                      <span className="font-semibold text-navy text-sm">
                        {doc.title}
                      </span>
                    </div>
                    <div className="md:col-span-5 text-xs sm:text-sm text-muted">
                      {doc.description}
                    </div>
                    <div className="md:col-span-2 md:text-right">
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-md border border-sand bg-white hover:bg-navy hover:text-white hover:border-navy text-navy px-3.5 py-1.5 text-xs font-semibold transition-colors w-full sm:w-auto"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
