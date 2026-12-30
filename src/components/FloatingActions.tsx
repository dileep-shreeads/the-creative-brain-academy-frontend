"use client";

import { useEffect, useState } from "react";
import { Phone, MessageCircle, ArrowUp } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-[68px] right-4 sm:bottom-[72px] sm:right-5 z-30 flex flex-col items-end gap-2">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          title="Back to top"
          className="w-10 h-10 rounded-full bg-white border border-sand text-navy shadow-md flex items-center justify-center hover:border-navy transition-colors"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
      <a
        href={SITE_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="WhatsApp us"
        className="w-11 h-11 rounded-full bg-gold text-white shadow-md flex items-center justify-center hover:bg-gold-dark transition-colors"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
      <a
        href={`tel:+91${SITE_INFO.primaryPhone}`}
        aria-label={`Call ${SITE_INFO.primaryPhone}`}
        title={`Call ${SITE_INFO.primaryPhone}`}
        className="w-11 h-11 rounded-full bg-navy text-white shadow-md flex items-center justify-center hover:bg-navy-soft transition-colors"
      >
        <Phone className="w-4 h-4" />
      </a>
    </div>
  );
}
