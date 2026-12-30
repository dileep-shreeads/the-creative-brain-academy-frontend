"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FACILITIES, type FacilityItem } from "@/data/facilities";

type FilterCategory = "All" | FacilityItem["category"];

const CATEGORIES: FilterCategory[] = [
  "All",
  "Academics & Tech",
  "Campus & Safety",
  "Growth & Activities",
];

export function FacilitiesExplorer() {
  const [selected, setSelected] = useState<FilterCategory>("All");

  const filtered =
    selected === "All"
      ? FACILITIES
      : FACILITIES.filter((f) => f.category === selected);

  const visible = selected === "All" ? filtered.slice(0, 6) : filtered;
  const remaining = selected === "All" ? filtered.slice(6) : [];

  return (
    <section className="py-16 sm:py-24 bg-white border-t border-sand">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="w-7 h-[2px] bg-gold shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                Campus
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy tracking-tight">
              Facilities &amp; Infrastructure
            </h2>
          </div>
          <Link
            href="/facilities"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold transition-colors shrink-0"
          >
            <span>View all {FACILITIES.length} facilities</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Clean Underline Category Tabs */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 border-b border-sand mb-8">
          {CATEGORIES.map((cat) => {
            const active = selected === cat;
            const count =
              cat === "All"
                ? FACILITIES.length
                : FACILITIES.filter((f) => f.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
                  active
                    ? "border-navy text-navy font-semibold"
                    : "border-transparent text-muted hover:text-navy"
                }`}
              >
                {cat} <span className="text-muted font-normal">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((item) => (
            <Link
              key={item.slug}
              href={`/facilities/${item.slug}`}
              className="group card-lift rounded-lg overflow-hidden bg-white border border-sand hover:border-gold/50 flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-cream">
                {item.heroImage ? (
                  <img
                    src={item.heroImage}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center px-6 text-center bg-gradient-to-b from-cream to-white border-b border-sand">
                    <p className="font-serif text-lg font-semibold text-navy">
                      {item.shortTitle}
                    </p>
                    <p className="text-xs text-muted mt-1">Photos updating soon</p>
                  </div>
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gold">
                    {item.category}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-navy mt-1 group-hover:text-gold transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted mt-1.5 leading-relaxed line-clamp-2">
                    {item.tagline}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-navy group-hover:text-gold transition-colors">
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Remaining Facilities */}
        {remaining.length > 0 && (
          <div className="mt-8 pt-6 border-t border-sand flex flex-wrap items-center gap-x-5 gap-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">
              More facilities:
            </span>
            {remaining.map((item) => (
              <Link
                key={item.slug}
                href={`/facilities/${item.slug}`}
                className="text-sm font-medium text-navy underline underline-offset-4 decoration-sand hover:decoration-gold hover:text-gold transition-colors"
              >
                {item.shortTitle}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
