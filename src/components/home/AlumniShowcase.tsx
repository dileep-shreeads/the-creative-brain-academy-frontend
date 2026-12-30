"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { ALUMNI, ALUMNI_CATEGORIES, type AlumniCategory } from "@/data/alumni";
import { SmartAvatar } from "@/components/SmartAvatar";

export function AlumniShowcase() {
  const [activeCategory, setActiveCategory] = useState<AlumniCategory>("All");

  const visibleAlumni = useMemo(() => {
    const filtered =
      activeCategory === "All"
        ? ALUMNI
        : ALUMNI.filter((a) => a.category === activeCategory);
    return filtered.slice(0, 8);
  }, [activeCategory]);

  return (
    <section className="py-16 sm:py-24 bg-navy-deep text-white">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="w-7 h-[2px] bg-gold-light shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
                Alumni · {ALUMNI.length} Featured Achievers
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white tracking-tight">
              Our Alumni
            </h2>
            <p className="mt-2.5 text-white/75 text-sm sm:text-base leading-relaxed">
              Graduates studying and working at AIIMS, IITs, IIMs, SRCC, Delhi University, NLU, PwC, KPMG, TCS, Infosys, and Accenture.
            </p>
          </div>
          <Link
            href="/about/alumni"
            className="inline-flex items-center gap-2 self-start lg:self-auto rounded-md bg-gold text-white px-5 py-2.5 text-sm font-semibold hover:bg-gold-dark transition-colors shrink-0"
          >
            <span>Explore all {ALUMNI.length} alumni</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Clean Filter Bar */}
        <div className="flex flex-wrap gap-2 mb-9 pb-5 border-b border-white/12">
          {ALUMNI_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                  active
                    ? "bg-white text-navy-deep font-semibold"
                    : "border border-white/15 text-white/80 hover:border-white/40 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Clean Alumni Grid (Full Names Visible) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleAlumni.map((member) => (
            <article
              key={`${member.name}-${member.institution}`}
              className="rounded-lg bg-white/[0.06] border border-white/12 hover:border-gold-light/50 hover:bg-white/[0.1] p-5 flex flex-col justify-between transition-all hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-start gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-gold-light/50 bg-navy-deep shrink-0">
                    <SmartAvatar
                      src={member.image}
                      name={member.name}
                      alt={`Portrait of ${member.name}`}
                      fallbackClassName="w-full h-full text-sm font-serif font-semibold"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif text-base font-semibold text-white leading-snug">
                      {member.name}
                    </h3>
                    {member.location && (
                      <p className="inline-flex items-center gap-1 text-xs text-white/75 mt-1">
                        <MapPin className="w-3 h-3 text-gold-light shrink-0" />
                        <span>{member.location}</span>
                      </p>
                    )}
                  </div>
                </div>

                <p className="text-xs font-semibold text-gold-light leading-snug pb-3 mb-3 border-b border-white/10">
                  {member.institution}
                </p>

                {member.quote ? (
                  <p className="text-xs sm:text-[13px] text-white/75 leading-relaxed line-clamp-4">
                    &ldquo;{member.quote}&rdquo;
                  </p>
                ) : (
                  <p className="text-xs italic text-white/70">CBA Alumnus</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
