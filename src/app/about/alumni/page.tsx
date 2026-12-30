"use client";

import { useState, useMemo } from "react";
import { Search, MapPin } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SmartAvatar } from "@/components/SmartAvatar";
import {
  ALUMNI,
  ALUMNI_CATEGORIES,
  type AlumniCategory,
} from "@/data/alumni";

export default function AlumniPage() {
  const [category, setCategory] = useState<AlumniCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALUMNI.filter((m) => {
      const catMatch = category === "All" || m.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.institution.toLowerCase().includes(q) ||
        m.location.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <>
      <PageHero
        eyebrow="Alumni Directory"
        title="Our Alumni"
        description={`${ALUMNI.length} featured achievers excelling across AIIMS, IITs, IIMs, SRCC, Delhi University, NLU, and top global companies.`}
        breadcrumbs={[{ label: "About Us", href: "/about" }, { label: "Alumni" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-sand">
            <div className="flex flex-wrap gap-2">
              {ALUMNI_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                    category === cat
                      ? "bg-navy text-white font-semibold"
                      : "bg-cream border border-sand text-navy hover:border-navy/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, college, city..."
                aria-label="Search alumni"
                className="w-full rounded-md border border-sand bg-white pl-9 pr-4 py-2 text-sm focus:border-navy transition-colors"
              />
            </div>
          </div>

          <p className="text-sm text-muted">
            Showing <span className="font-semibold text-navy">{filtered.length}</span> of {ALUMNI.length} alumni
          </p>

          {filtered.length === 0 ? (
            <div className="rounded-lg bg-cream border border-sand p-12 text-center text-muted">
              No alumni match your current filter or search.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((member) => (
                <article
                  key={`${member.name}-${member.institution}`}
                  className="card-lift rounded-lg bg-white border border-sand border-t-[3px] border-t-navy hover:border-t-gold p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-14 h-14 rounded-full overflow-hidden border border-sand bg-cream shrink-0">
                        <SmartAvatar
                          src={member.image}
                          name={member.name}
                          fallbackClassName="w-full h-full text-base font-serif font-semibold"
                        />
                      </div>
                      <div className="min-w-0">
                        <h2 className="font-serif text-lg font-semibold text-navy leading-snug">
                          {member.name}
                        </h2>
                        {member.location && (
                          <p className="inline-flex items-center gap-1 text-xs text-muted mt-0.5">
                            <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                            <span>{member.location}</span>
                          </p>
                        )}
                        <p className="text-[11px] font-medium text-muted mt-1">
                          {member.category}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm font-semibold text-navy pb-3 mb-3 border-b border-sand/70">
                      {member.institution}
                    </p>
                    {member.quote && (
                      <p className="text-sm text-muted leading-relaxed">
                        &ldquo;{member.quote}&rdquo;
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
