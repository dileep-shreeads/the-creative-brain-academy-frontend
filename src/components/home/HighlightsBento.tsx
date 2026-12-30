import Link from "next/link";
import { ArrowRight } from "lucide-react";

const QUICK_LINKS = [
  { label: "From the Desk of Director Sir", href: "/about/director-message" },
  { label: "From the Core of Co-Director Sir", href: "/about/co-director-message" },
  { label: "From the Pen of Principal Ma'am", href: "/about/principal-message" },
  { label: "Academic Calendar 2025–26", href: "/academics/calendar" },
  { label: "Photo & Video Gallery", href: "/gallery/photos" },
  { label: "Faculty Directory", href: "/about/faculty" },
];

export function HighlightsBento() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Clean Editorial Photos */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-3.5">
            <div className="col-span-2 card-lift rounded-lg overflow-hidden border border-sand bg-cream">
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src="/images/gallery/70735596_-19_at_07.44.21.webp"
                  alt="Students participating in auditorium activity at CBA"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="rounded-lg overflow-hidden border border-sand bg-cream">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/gallery/92877792__8.56.17_AM__3_.webp"
                  alt="CBA students during campus celebration"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="rounded-lg overflow-hidden border border-sand bg-cream">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/gallery/84194249_Gujrat_Tour_6.webp"
                  alt="CBA educational tour in Gujarat"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Authentic Welcome Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="w-7 h-[2px] bg-gold shrink-0" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                  Welcome to CBA
                </p>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy leading-[1.16] tracking-tight">
                Focused on individual learning and all-round development
              </h2>
            </div>

            <p className="text-sm sm:text-base text-ink/85 leading-relaxed">
              Founded in 2007, The Creative Brain Academy provides a caring, disciplined, and learning-focused environment where every student is encouraged to think independently, ask questions, and build strong values alongside academic excellence.
            </p>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              With a modern eco-friendly campus in the lap of nature, multiple outdoor &amp; indoor games facilities, modern laboratories, smart classrooms, and dedicated educators, we serve families across Rajsamand and Nathdwara.
            </p>

            {/* Clean Ruled Navigation List */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 border-t border-sand">
              {QUICK_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between py-3 pr-4 border-b border-sand/80 text-sm font-medium text-navy hover:text-gold transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 text-muted group-hover:text-gold group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-md bg-navy text-white px-6 py-3 text-sm font-semibold hover:bg-navy-soft transition-colors"
              >
                <span>About the School</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
