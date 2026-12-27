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
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold mb-2">
              Academics at CBA
            </p>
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
              className="font-semibold text-navy underline underline-offset-4 decoration-sand hover:decoration-gold transition-colors"
            >
              All Courses
            </Link>
            <Link
              href="/academics/curriculum"
              className="font-semibold text-navy underline underline-offset-4 decoration-sand hover:decoration-gold transition-colors"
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {WINGS.map((wing) => {
              const Icon = wing.icon;
              return (
                <div
                  key={wing.title}
                  className="rounded-lg bg-cream border border-sand p-6 hover:border-gold/60 transition-colors"
                >
                  <Icon className="w-5 h-5 text-gold mb-3" />
                  <h4 className="text-base sm:text-lg font-semibold text-navy">
                    {wing.title}
                  </h4>
                  <p className="font-serif text-xl font-semibold text-navy mt-1">
                    {wing.range}
                  </p>
                  <p className="text-sm text-muted mt-1.5">{wing.tagline}</p>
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
                <div
                  key={stream.name}
                  className="rounded-lg bg-white border border-sand p-6 hover:border-gold/60 transition-colors flex items-center gap-3.5"
                >
                  <Icon className="w-5 h-5 text-gold shrink-0" />
                  <h4 className="font-serif text-lg font-semibold text-navy">
                    {stream.name}
                  </h4>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
