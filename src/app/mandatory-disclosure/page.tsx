"use client";

import { useState, useMemo, useEffect, type FormEvent } from "react";
import { FileText, Eye, Search, Upload, X } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { DISCLOSURE_DOCUMENTS, type DisclosureDocument } from "@/data/media";

interface ViewerDoc extends DisclosureDocument {
  mimeType?: string;
  isUploaded?: boolean;
}

export default function MandatoryDisclosurePage() {
  const [query, setQuery] = useState("");
  const [documents, setDocuments] = useState<ViewerDoc[]>(DISCLOSURE_DOCUMENTS);
  const [activeDoc, setActiveDoc] = useState<ViewerDoc | null>(null);
  const [showUpload, setShowUpload] = useState(false);

  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadDesc, setUploadDesc] = useState("");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [replaceIndex, setReplaceIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return documents;
    return documents.filter(
      (doc) =>
        doc.title.toLowerCase().includes(q) ||
        doc.description.toLowerCase().includes(q)
    );
  }, [query, documents]);

  useEffect(() => {
    if (!activeDoc && !showUpload) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDoc(null);
        setShowUpload(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeDoc, showUpload]);

  const handleUploadSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!uploadFile || !uploadTitle.trim()) return;

    const blobUrl = URL.createObjectURL(uploadFile);
    const newDoc: ViewerDoc = {
      title: uploadTitle.trim(),
      description: uploadDesc.trim() || uploadTitle.trim(),
      url: blobUrl,
      mimeType: uploadFile.type,
      isUploaded: true,
    };

    if (replaceIndex !== null) {
      setDocuments((prev) =>
        prev.map((d, i) => (i === replaceIndex ? { ...d, ...newDoc } : d))
      );
    } else {
      setDocuments((prev) => [newDoc, ...prev]);
    }

    setUploadTitle("");
    setUploadDesc("");
    setUploadFile(null);
    setReplaceIndex(null);
    setShowUpload(false);
  };

  const openReplace = (doc: ViewerDoc, idx: number) => {
    setReplaceIndex(idx);
    setUploadTitle(doc.title);
    setUploadDesc(doc.description);
    setUploadFile(null);
    setShowUpload(true);
  };

  const isImageDoc = (doc: ViewerDoc) => {
    if (doc.mimeType) return doc.mimeType.startsWith("image/");
    return /\.(png|jpe?g|webp|gif)$/i.test(doc.url);
  };

  const getViewerUrl = (url: string) => {
    if (url.startsWith("blob:")) return `${url}#toolbar=0&navpanes=0&view=FitH`;
    return `${url}${url.includes("#") ? "&" : "#"}toolbar=0&navpanes=0&view=FitH`;
  };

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
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-sand">
            <p className="text-sm text-muted">
              Showing <span className="font-semibold text-navy">{filtered.length}</span> of{" "}
              {documents.length} official documents
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative w-full sm:w-64">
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
              <button
                type="button"
                onClick={() => {
                  setReplaceIndex(null);
                  setUploadTitle("");
                  setUploadDesc("");
                  setUploadFile(null);
                  setShowUpload(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-md bg-navy text-white hover:bg-navy-soft px-4 py-2 text-sm font-semibold transition-colors shrink-0"
              >
                <Upload className="w-4 h-4" />
                <span>Upload Document</span>
              </button>
            </div>
          </div>

          {/* Documents List */}
          {filtered.length === 0 ? (
            <div className="rounded-lg bg-cream border border-sand p-12 text-center text-muted">
              No compliance documents match &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <div className="rounded-lg bg-white border border-sand overflow-hidden">
              <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3.5 bg-cream border-b border-sand text-xs font-semibold uppercase tracking-wider text-navy">
                <div className="col-span-1">#</div>
                <div className="col-span-4">Document</div>
                <div className="col-span-4">Description</div>
                <div className="col-span-3 text-right">Action</div>
              </div>

              <div className="divide-y divide-sand/80">
                {filtered.map((doc, idx) => {
                  const originalIndex = documents.indexOf(doc);
                  return (
                    <div
                      key={`${doc.title}-${idx}`}
                      className="grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-4 px-5 py-4 items-center hover:bg-cream/40 transition-colors"
                    >
                      <div className="hidden md:block col-span-1 text-sm text-muted">
                        {idx + 1}
                      </div>
                      <div className="md:col-span-4 flex items-center gap-2.5 min-w-0">
                        <FileText className="w-4 h-4 text-gold shrink-0" />
                        <button
                          type="button"
                          onClick={() => setActiveDoc(doc)}
                          className="font-semibold text-navy hover:text-gold text-sm text-left truncate transition-colors"
                        >
                          {doc.title}
                        </button>
                        {doc.isUploaded && (
                          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-gold-pale text-gold-dark shrink-0">
                            New
                          </span>
                        )}
                      </div>
                      <div className="md:col-span-4 text-xs sm:text-sm text-muted">
                        {doc.description}
                      </div>
                      <div className="md:col-span-3 flex items-center md:justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveDoc(doc)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-md bg-navy text-white hover:bg-navy-soft px-3.5 py-1.5 text-xs font-semibold transition-colors flex-1 sm:flex-none"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => openReplace(doc, originalIndex)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-md border border-sand bg-white hover:border-navy text-navy px-3 py-1.5 text-xs font-medium transition-colors"
                          title="Replace document file"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>Replace</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* In-Window View-Only Document Modal */}
      {activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeDoc.title}
          onContextMenu={(e) => e.preventDefault()}
          className="fixed inset-0 z-50 bg-navy-deep/85 flex items-center justify-center p-3 sm:p-6"
          onClick={() => setActiveDoc(null)}
        >
          <div
            className="w-full max-w-5xl h-[88vh] rounded-lg bg-white border border-sand shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-navy-deep text-white flex items-center justify-between gap-4 shrink-0">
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
              {isImageDoc(activeDoc) ? (
                <div className="w-full h-full flex items-center justify-center p-4 overflow-auto">
                  <img
                    src={activeDoc.url}
                    alt={activeDoc.title}
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                    className="max-w-full max-h-full object-contain rounded border border-sand bg-white"
                  />
                </div>
              ) : (
                <iframe
                  src={getViewerUrl(activeDoc.url)}
                  title={activeDoc.title}
                  className="w-full h-full border-0 bg-white"
                />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Upload / Replace Document Modal */}
      {showUpload && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Upload Disclosure Document"
          className="fixed inset-0 z-50 bg-navy-deep/75 flex items-center justify-center p-4"
          onClick={() => setShowUpload(false)}
        >
          <div
            className="w-full max-w-lg rounded-lg bg-white border border-sand shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-cream border-b border-sand flex items-center justify-between gap-3">
              <h2 className="font-serif text-xl font-semibold text-navy">
                {replaceIndex !== null ? "Replace Document" : "Upload Document"}
              </h2>
              <button
                type="button"
                onClick={() => setShowUpload(false)}
                aria-label="Close upload dialog"
                className="w-8 h-8 rounded-md hover:bg-white text-navy flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="p-5 sm:p-6 space-y-4">
              <div>
                <label htmlFor="doc-title" className="block text-xs font-semibold text-navy mb-1.5">
                  Document Title *
                </label>
                <input
                  id="doc-title"
                  type="text"
                  required
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  placeholder="e.g. Annual Report 2026-27"
                  className="w-full rounded-md border border-sand bg-white px-3.5 py-2.5 text-sm focus:border-navy transition-colors"
                />
              </div>

              <div>
                <label htmlFor="doc-desc" className="block text-xs font-semibold text-navy mb-1.5">
                  Description
                </label>
                <input
                  id="doc-desc"
                  type="text"
                  value={uploadDesc}
                  onChange={(e) => setUploadDesc(e.target.value)}
                  placeholder="Short description of this document"
                  className="w-full rounded-md border border-sand bg-white px-3.5 py-2.5 text-sm focus:border-navy transition-colors"
                />
              </div>

              <div>
                <label htmlFor="doc-file" className="block text-xs font-semibold text-navy mb-1.5">
                  Select PDF or Image File *
                </label>
                <input
                  id="doc-file"
                  type="file"
                  required
                  accept="application/pdf,image/*"
                  onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                  className="w-full rounded-md border border-sand bg-cream/40 px-3 py-2 text-sm file:mr-3 file:rounded file:border-0 file:bg-navy file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-navy-soft"
                />
              </div>

              <p className="text-xs text-muted bg-cream border border-sand rounded-md p-3 leading-relaxed">
                Note: This frontend preview saves uploaded files in the current browser session only. To store uploads permanently for all visitors, connect a backend/cloud storage service (e.g. Supabase Storage, S3, or Vercel Blob).
              </p>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowUpload(false)}
                  className="rounded-md border border-sand bg-white text-navy px-4 py-2 text-sm font-medium hover:border-navy/40 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-navy text-white hover:bg-navy-soft px-5 py-2 text-sm font-semibold transition-colors"
                >
                  {replaceIndex !== null ? "Replace File" : "Add Document"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
