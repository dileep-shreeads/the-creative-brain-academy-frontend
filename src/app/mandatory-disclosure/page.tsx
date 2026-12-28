"use client";

import { useState, useMemo, useEffect } from "react";
import { FileText, Eye, Search, X, Loader2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { DISCLOSURE_DOCUMENTS, type DisclosureDocument } from "@/data/media";

function getEmbeddedViewerUrl(url: string) {
  return `https://docs.google.com/gview?url=${encodeURIComponent(url)}&embedded=true`;
}

export default function MandatoryDisclosurePage() {
  const [query, setQuery] = useState("");
  const [activeDoc, setActiveDoc] = useState<DisclosureDocument | null>(null);
  const [loading, setLoading] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DISCLOSURE_DOCUMENTS;
    return DISCLOSURE_DOCUMENTS.filter(
      (doc) =>
        doc.title.toLowerCase().includes(q) ||
        doc.description.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (!activeDoc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveDoc(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeDoc]);

  const openDocument = (doc: DisclosureDocument) => {
    setLoading(true);
    setActiveDoc(doc);
  };

  return (
    <>
      <PageHero
        eyebrow="CBSE Compliance"
        title="Mandatory Disclosure"
        description="Official certificates, annual reports, fee structure, academic calendar, SMC, PTA, and statutory compliance documents."
        breadcrumbs={[{ label: "Mandatory Disclosure" }]}
      />

      <section className="py-14 sm:py-20 bg-white pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Search Bar */}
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

          {/* Documents List — View Only */}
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
                <div className="col-span-2 text-right">View</div>
              </div>

              <div className="divide-y divide-sand/80">
                {filtered.map((doc, idx) => (
                  <div
                    key={`${doc.title}-${idx}`}
                    className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-5 py-4 items-center hover:bg-cream/40 transition-colors"
                  >
                    <div className="hidden md:block col-span-1 text-sm text-muted">
                      {idx + 1}
                    </div>
                    <div className="md:col-span-4 flex items-center gap-2.5 min-w-0">
                      <FileText className="w-4 h-4 text-gold shrink-0" />
                      <button
                        type="button"
                        onClick={() => openDocument(doc)}
                        className="font-semibold text-navy hover:text-gold text-sm text-left truncate transition-colors"
                      >
                        {doc.title}
                      </button>
                    </div>
                    <div className="md:col-span-5 text-xs sm:text-sm text-muted">
                      {doc.description}
                    </div>
                    <div className="md:col-span-2 md:text-right">
                      <button
                        type="button"
                        onClick={() => openDocument(doc)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-md bg-navy text-white hover:bg-navy-soft px-4 py-2 text-xs font-semibold transition-colors w-full md:w-auto"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Same-Window View-Only Modal (works on mobile & desktop, blocks pop-outs/new tabs) */}
      {activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeDoc.title}
          onContextMenu={(e) => e.preventDefault()}
          className="fixed inset-0 z-50 bg-navy-deep/85 flex items-center justify-center p-2 sm:p-6"
          onClick={() => setActiveDoc(null)}
        >
          <div
            className="w-full max-w-5xl h-[90svh] rounded-lg bg-white border border-sand shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 sm:px-5 py-3.5 bg-navy-deep text-white flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <h2 className="font-serif text-base sm:text-lg font-semibold truncate">
                  {activeDoc.title}
                </h2>
                <p className="text-[11px] text-white/70 truncate">
                  View only · Download disabled
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                aria-label="Close document viewer"
                className="w-9 h-9 rounded-md hover:bg-white/15 text-white flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 bg-cream overflow-hidden relative select-none">
              {loading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-cream z-10 text-navy">
                  <Loader2 className="w-6 h-6 animate-spin text-gold" />
                  <p className="text-xs font-medium text-muted">Loading document...</p>
                </div>
              )}
              <iframe
                key={activeDoc.url}
                src={getEmbeddedViewerUrl(activeDoc.url)}
                title={activeDoc.title}
                sandbox="allow-scripts allow-same-origin"
                onLoad={() => setLoading(false)}
                className="w-full h-full border-0 bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
