"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Loader2, X } from "lucide-react";

interface ActivePdf {
  title: string;
  url: string;
}

interface PdfViewerContextValue {
  openPdf: (title: string, url: string) => void;
  closePdf: () => void;
}

const PdfViewerContext = createContext<PdfViewerContextValue | null>(null);

function getEmbeddedViewerUrl(url: string) {
  return `https://docs.google.com/gview?url=${encodeURIComponent(url)}&embedded=true`;
}

export function PdfViewerProvider({ children }: { children: ReactNode }) {
  const [activePdf, setActivePdf] = useState<ActivePdf | null>(null);
  const [loading, setLoading] = useState(false);

  const openPdf = useCallback((title: string, url: string) => {
    setLoading(true);
    setActivePdf({ title, url });
  }, []);

  const closePdf = useCallback(() => {
    setActivePdf(null);
  }, []);

  useEffect(() => {
    if (!activePdf) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePdf(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activePdf]);

  return (
    <PdfViewerContext.Provider value={{ openPdf, closePdf }}>
      {children}

      {activePdf && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePdf.title}
          onContextMenu={(e) => e.preventDefault()}
          className="fixed inset-0 z-[70] bg-navy-deep/85 flex items-center justify-center p-2 sm:p-6"
          onClick={closePdf}
        >
          <div
            className="w-full max-w-5xl h-[90svh] rounded-lg bg-white border border-sand shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 sm:px-5 py-3.5 bg-navy-deep text-white flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <h2 className="font-serif text-base sm:text-lg font-semibold truncate">
                  {activePdf.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closePdf}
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
                key={activePdf.url}
                src={getEmbeddedViewerUrl(activePdf.url)}
                title={activePdf.title}
                sandbox="allow-scripts allow-same-origin"
                onLoad={() => setLoading(false)}
                className="w-full h-full border-0 bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </PdfViewerContext.Provider>
  );
}

export function usePdfViewer() {
  const ctx = useContext(PdfViewerContext);
  if (!ctx) {
    throw new Error("usePdfViewer must be used within PdfViewerProvider");
  }
  return ctx;
}

export function PdfTrigger({
  title,
  url,
  className,
  children,
}: {
  title: string;
  url: string;
  className?: string;
  children: ReactNode;
}) {
  const { openPdf } = usePdfViewer();
  return (
    <button
      type="button"
      onClick={() => openPdf(title, url)}
      className={className}
    >
      {children}
    </button>
  );
}
