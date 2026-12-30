import Link from "next/link";
import {
  Shapes,
  BookOpen,
  GraduationCap,
  Award,
  FlaskConical,
  Calculator,
  Palette,
} from "lucide-react";

const WINGS = [
  {
    icon: Shapes,
    title: "Primary Wing",
    range: "I – V",
    tagline: "Building strong foundations",
  },
  {
    icon: BookOpen,
    title: "Middle Wing",
    range: "VI – VIII",
    tagline: "Exploring new possibilities",
  },
  {
    icon: GraduationCap,
    title: "Secondary Wing",
    range: "IX – X",
    tagline: "Strengthening academic excellence",
  },
  {
    icon: Award,
    title: "Senior Secondary",
    range: "XI – XII",
    tagline: "Preparing for future careers",
  },
];

const STREAMS = [
  {
    icon: FlaskConical,
    name: "Science",
  },
  {
    icon: Calculator,
    name: "Commerce",
  },
  {
    icon: Palette,
    name: "Humanities",
  },
];

export function AcademicsBand() {
  return (
    <section className="py-16 sm:py-24 bg-white border-t border-sand">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="w-7 h-[2px] bg-gold shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                Academics at CBA
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy tracking-tight">
              Academic Wings &amp; Curriculum
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-muted">
              Building knowledge, nurturing skills and shaping future-ready learners.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-md bg-cream border border-sand text-xs font-semibold text-navy">
                CBSE Affiliated
              </span>
              <span className="px-3 py-1 rounded-md bg-gold-pale border border-gold/30 text-xs font-semibold text-gold-dark">
                Classes I–XII
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-sm shrink-0">
            <Link
              href="/academics/courses"
              className="font-semibold text-navy underline underline-offset-4 decoration-sand hover:decoration-gold hover:text-gold transition-colors"
            >
              All Courses
            </Link>
            <Link
              href="/academics/curriculum"
              className="font-semibold text-navy underline underline-offset-4 decoration-sand hover:decoration-gold hover:text-gold transition-colors"
            >
              Curriculum
            </Link>
          </div>
        </div>

        {/* 2x2 Academic Wings Grid */}
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-navy mb-5">
            Explore Our Academic Wings
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {WINGS.map((wing, idx) => {
              const Icon = wing.icon;
              return (
                <div
                  key={wing.title}
                  className="group card-lift rounded-lg bg-cream border border-sand border-t-[3px] border-t-navy hover:border-t-gold p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-10 h-10 rounded-md bg-white border border-sand text-navy group-hover:bg-gold-pale group-hover:border-gold/35 group-hover:text-gold flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </span>
                    <span className="text-xs font-bold text-muted/60 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h4 className="text-base font-semibold text-navy">
                    {wing.title}
                  </h4>
                  <p className="font-serif text-2xl font-semibold text-gold mt-1">
                    {wing.range}
                  </p>
                  <p className="text-sm text-muted mt-1.5 leading-snug">{wing.tagline}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Senior Secondary Streams (No subject names) */}
        <div className="pt-2">
          <h3 className="text-base sm:text-lg font-semibold text-navy mb-5">
            Senior Secondary – Choose Your Stream
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {STREAMS.map((stream) => {
              const Icon = stream.icon;
              return (
                <Link
                  key={stream.name}
                  href="/academics/courses"
                  className="group card-lift rounded-lg bg-white border border-sand border-l-[3px] border-l-gold p-6 hover:border-navy/30 flex items-center gap-4"
                >
                  <span className="w-11 h-11 rounded-md bg-gold-pale border border-gold/25 text-gold group-hover:bg-navy group-hover:border-navy group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </span>
                  <h4 className="font-serif text-xl font-semibold text-navy group-hover:text-gold transition-colors">
                    {stream.name}
                  </h4>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
