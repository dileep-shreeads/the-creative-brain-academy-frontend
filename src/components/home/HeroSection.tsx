import Link from "next/link";
import { ArrowRight, Play, MapPin } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { EVENTS_AND_NEWS } from "@/data/liveContent";

const STATS = [
  { value: "2007", label: "Year Established" },
  { value: "10 Acres", label: "Campus & Playgrounds" },
  { value: "61+", label: "Notable Alumni" },
  { value: "Nursery – XII", label: "Science, Commerce & Humanities" },
];

const TOP_UPDATES = EVENTS_AND_NEWS.slice(0, 5).map((item, idx) => {
  const cleaned = item.replace(/\s+/g, " ").trim();
  return {
    id: idx + 1,
    text: cleaned.length > 135 ? `${cleaned.slice(0, 132)}...` : cleaned,
  };
});

export function HeroSection() {
  return (
    <section className="relative bg-navy-deep text-white overflow-hidden lg:min-h-[calc(100svh-112px)] lg:max-h-[780px] flex flex-col justify-between">
      {/* Full-Bleed Campus Aerial Photo */}
      <div className="absolute inset-0">
        <img
          src={SITE_INFO.campusPoster}
          alt={`Aerial view of ${SITE_INFO.name} campus in Rajsamand`}
          className="w-full h-full object-cover object-[55%_45%]"
          referrerPolicy="no-referrer"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(14,31,53,0.96) 0%, rgba(14,31,53,0.88) 44%, rgba(14,31,53,0.56) 72%, rgba(14,31,53,0.34) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-navy-deep/50 sm:bg-navy-deep/15 lg:bg-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-navy-deep/30" />
      </div>

      {/* Hero Split Content */}
      <div className="relative flex-1 flex items-center mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-10 sm:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start lg:items-center w-full">
          {/* Left: Title & Actions */}
          <div className="lg:col-span-7 xl:col-span-8 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-light mb-4">
              {SITE_INFO.subtitle} · ISO 9001:2015 Certified
            </p>

            <h1 className="font-serif text-[2.45rem] sm:text-5xl lg:text-[4rem] font-semibold tracking-tight leading-[1.07] text-white">
              The Creative Brain Academy
            </h1>

            <p className="mt-5 text-[15px] sm:text-lg text-white/85 leading-relaxed max-w-xl">
              A CBSE-affiliated senior secondary school in Rajsamand focused on strong academics, individual attention, sports, and character building since {SITE_INFO.founded}.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 rounded-md bg-gold text-navy-deep px-6 py-3 text-sm font-semibold hover:bg-gold-light transition-colors"
              >
                <span>Apply for Admission</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#campus-film"
                className="inline-flex items-center gap-2 rounded-md border border-white/35 bg-navy-deep/40 text-white px-6 py-3 text-sm font-medium hover:bg-white hover:text-navy-deep transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                <span>Watch Campus Film</span>
              </a>
            </div>

            <p className="mt-7 inline-flex items-center gap-1.5 text-xs text-white/75">
              <MapPin className="w-3.5 h-3.5 text-gold-light shrink-0" />
              <span>Maja, Rajsamand · 10 min from Nathdwara · CBSE Affil. {SITE_INFO.cbseAffiliation}</span>
            </p>
          </div>

          {/* Right: Minimalist Scrolling Top 5 Latest Updates */}
          <aside
            aria-label="Latest school updates"
            className="lg:col-span-5 xl:col-span-4 w-full lg:self-start rounded-lg bg-white border border-sand border-t-2 border-t-gold shadow-xl overflow-hidden text-ink"
          >
            <div className="px-4 py-3 bg-cream border-b border-sand flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gold shrink-0" aria-hidden="true" />
                <h2 className="font-serif text-[15px] font-semibold text-navy">
                  Latest Updates
                </h2>
                <span className="text-[11px] font-medium text-muted">Top 5</span>
              </div>
              <Link
                href="/events-news"
                className="inline-flex items-center gap-1 text-xs font-semibold text-navy hover:text-gold transition-colors shrink-0"
              >
                <span>View all</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="relative h-[248px] overflow-hidden bg-white">
              <div className="animate-marquee-vertical">
                {[...TOP_UPDATES, ...TOP_UPDATES].map((item, idx) => (
                  <Link
                    key={`${item.id}-${idx}`}
                    href="/events-news"
                    className="block px-4 py-3 border-b border-sand/70 hover:bg-gold-pale/55 transition-colors border-l-2 border-l-gold"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="text-[10.5px] font-bold text-gold tabular-nums mt-0.5 shrink-0">
                        0{item.id}
                      </span>
                      <p className="text-xs leading-relaxed text-ink/90 line-clamp-3">
                        {item.text}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
              {/* Subtle top/bottom fade masks for smooth vertical scrolling */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-white to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-white to-transparent" />
            </div>
          </aside>
        </div>
      </div>

      {/* Bottom Institutional Stats Row */}
      <div className="relative w-full border-t border-white/15 bg-navy-deep/85">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x divide-white/12">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-4 sm:py-5 ${
                  idx % 2 === 0 ? "pr-4" : "pl-4"
                } ${idx > 0 ? "lg:px-7" : "lg:pr-7 lg:pl-0"} ${
                  idx >= 2 ? "border-t border-white/10 lg:border-t-0" : ""
                }`}
              >
                <p className="font-serif text-xl sm:text-2xl font-semibold text-white leading-none">
                  {stat.value}
                </p>
                <p className="text-xs text-white/65 mt-1.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
