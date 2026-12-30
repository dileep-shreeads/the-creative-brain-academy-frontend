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

export function FacilitiesDirectoryClient() {
  const [selected, setSelected] = useState<FilterCategory>("All");

  const filtered =
    selected === "All"
      ? FACILITIES
      : FACILITIES.filter((f) => f.category === selected);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-x-6 gap-y-2 border-b border-sand">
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <Link
            key={item.slug}
            href={`/facilities/${item.slug}`}
            className="group rounded-lg overflow-hidden bg-white border border-sand hover:border-navy/40 transition-colors flex flex-col"
          >
            <div className="aspect-[16/10] overflow-hidden bg-cream">
              {item.heroImage ? (
                <img
                  src={item.heroImage}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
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
                <h2 className="font-serif text-xl font-semibold text-navy mt-1 group-hover:text-gold transition-colors">
                  {item.title}
                </h2>
                <p className="text-sm text-muted mt-1.5 leading-relaxed line-clamp-2">
                  {item.tagline}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-navy group-hover:text-gold transition-colors">
                <span>Explore facility</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
