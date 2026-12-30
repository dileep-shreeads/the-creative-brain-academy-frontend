"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { SmartAvatar } from "@/components/SmartAvatar";
import { TEACHERS } from "@/data/liveContent";

export function FacultyDirectoryClient() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TEACHERS;
    return TEACHERS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.subjects.toLowerCase().includes(q) ||
        t.qualification.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-sand">
        <p className="text-sm text-muted">
          Showing <span className="font-semibold text-navy">{filtered.length}</span> of{" "}
          {TEACHERS.length} educators
        </p>
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, subject, degree..."
            aria-label="Search faculty"
            className="w-full rounded-md border border-sand bg-white pl-9 pr-4 py-2 text-sm focus:border-navy transition-colors"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg bg-cream border border-sand p-12 text-center text-muted">
          No faculty members match &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((teacher, idx) => (
            <article
              key={`${teacher.name}-${idx}`}
              className="group card-lift rounded-lg bg-white border border-sand border-t-[3px] border-t-navy hover:border-t-gold p-6 text-center flex flex-col items-center"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden bg-cream border-2 border-sand group-hover:border-gold/50 mb-4 shrink-0 transition-colors">
                <SmartAvatar
                  src={teacher.image}
                  name={teacher.name}
                  fallbackClassName="w-full h-full text-xl font-serif font-semibold"
                />
              </div>
              <h2 className="font-serif text-base font-semibold text-navy leading-snug">
                {teacher.name}
              </h2>
              {teacher.subjects && (
                <p className="text-xs font-medium text-gold mt-1.5 leading-relaxed">
                  {teacher.subjects}
                </p>
              )}
              {teacher.qualification && (
                <p className="text-xs text-muted mt-2">{teacher.qualification}</p>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
