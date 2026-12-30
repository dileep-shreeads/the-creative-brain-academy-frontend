import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TEACHERS } from "@/data/liveContent";
import { SmartAvatar } from "@/components/SmartAvatar";

export function FacultyMarquee() {
  return (
    <section className="py-16 sm:py-24 bg-white overflow-hidden">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="w-7 h-[2px] bg-gold shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                Teaching Staff · {TEACHERS.length} Educators
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy tracking-tight">
              Our Faculty
            </h2>
          </div>
          <Link
            href="/about/faculty"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold transition-colors shrink-0"
          >
            <span>View full faculty directory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-white to-transparent z-10" />
        <div className="animate-marquee gap-5 px-2.5 py-2">
          {[...TEACHERS, ...TEACHERS].map((teacher, idx) => (
            <article
              key={`${teacher.name}-${idx}`}
              className="group card-lift w-56 sm:w-60 shrink-0 rounded-lg bg-white border border-sand hover:border-gold/50 p-5 text-center"
            >
              <div className="w-24 h-24 mx-auto rounded-full overflow-hidden bg-cream border-2 border-sand group-hover:border-gold/50 mb-3.5 flex items-center justify-center transition-colors">
                <SmartAvatar
                  src={teacher.image}
                  name={teacher.name}
                  alt={`Faculty portrait of ${teacher.name}`}
                  className="w-full h-full object-cover object-top"
                  fallbackClassName="w-full h-full text-lg font-serif font-semibold"
                />
              </div>
              <h3 className="font-serif text-[15px] font-semibold text-navy leading-snug">
                {teacher.name}
              </h3>
              {teacher.subjects && (
                <p className="text-xs text-gold font-medium mt-1 line-clamp-2">
                  {teacher.subjects}
                </p>
              )}
              {teacher.qualification && (
                <p className="text-[11px] text-muted mt-1.5 line-clamp-2">
                  {teacher.qualification}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
